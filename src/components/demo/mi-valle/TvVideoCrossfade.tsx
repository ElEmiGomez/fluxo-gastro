'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { MiValleDish } from '@/data/mi-valle-demo';

const MIN_DISPLAY_MS = 7000;
const MAX_SAFETY_MS = 12000;
const CROSSFADE_MS = 600;
const PRELOAD_SWAP_DELAY_MS = CROSSFADE_MS + 80;

export interface TvVideoCrossfadeProps {
  activeDish: MiValleDish;
  nextDish: MiValleDish;
  isPaused: boolean;
  onDishComplete: () => void;
  /** When true, assumes parent container already matches the clip's exact 9:16 aspect ratio (zero pillarbox bars, zero crop). */
  fillFrame?: boolean;
}

function getAspectContainerClass(
  aspectRatio: MiValleDish['media']['aspectRatio']
): string {
  switch (aspectRatio) {
    case '16/9':
      return 'w-full aspect-video max-h-full';
    case '4/5':
      return 'h-full aspect-[4/5] max-w-full';
    case '1/1':
      return 'h-full aspect-square max-w-full';
    case '9/16':
    default:
      return 'h-full aspect-[9/16] max-w-full';
  }
}

/**
 * Broadcast-grade A/B double-buffered HTML5 video crossfade engine for TV mode.
 *
 * - Maintains two persistent <video> slots (0 and 1) with 600ms GPU opacity crossfade.
 * - Active slot plays activeDish.media.videoUrl centered at native 9:16 aspect ratio
 *   over a subtle dark blurred poster ambient backdrop (zero crop, zero artificial zoom).
 * - Inactive slot silently preloads nextDish.media.videoUrl (preload="auto") once the
 *   outgoing fade finishes so transitions start instantaneously at frame 0.
 * - Advances via <video onEnded> once unpaused elapsed time >= 7000ms (cleanly replaying
 *   short ~5s clips once from 0) with a hard 12000ms safety ceiling so autoplay blocks
 *   or slow buffering never stall the broadcast.
 */
export function TvVideoCrossfade({
  activeDish,
  nextDish,
  isPaused,
  onDishComplete,
  fillFrame = false,
}: TvVideoCrossfadeProps) {
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [slots, setSlots] = useState<[MiValleDish, MiValleDish]>([
    activeDish,
    nextDish,
  ]);

  const activeSlotRef = useRef<0 | 1>(0);
  const slotsRef = useRef<[MiValleDish, MiValleDish]>([activeDish, nextDish]);
  const videoRefs = useRef<[HTMLVideoElement | null, HTMLVideoElement | null]>([
    null,
    null,
  ]);

  const isPausedRef = useRef<boolean>(isPaused);
  const onDishCompleteRef = useRef(onDishComplete);
  const accumulatedPlayMsRef = useRef<number>(0);
  const resumeTimestampRef = useRef<number | null>(null);
  const completedForDishRef = useRef<boolean>(false);
  const lastDishKeyRef = useRef<string>('');
  const safetyTimerRef = useRef<number | null>(null);
  const preloadSwapTimerRef = useRef<number | null>(null);

  isPausedRef.current = isPaused;
  onDishCompleteRef.current = onDishComplete;

  const clearSafetyTimer = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const clearPreloadTimer = useCallback(() => {
    if (preloadSwapTimerRef.current !== null) {
      window.clearTimeout(preloadSwapTimerRef.current);
      preloadSwapTimerRef.current = null;
    }
  }, []);

  // Route activeDish into A/B double-buffer slots and schedule delayed preload of nextDish
  useEffect(() => {
    const curSlot = activeSlotRef.current;
    const otherSlot: 0 | 1 = curSlot === 0 ? 1 : 0;
    const curSlots = slotsRef.current;

    if (curSlots[curSlot].id === activeDish.id) {
      // Active dish already occupies the active slot; keep standby slot synced when idle
      if (
        preloadSwapTimerRef.current === null &&
        curSlots[otherSlot].id !== nextDish.id
      ) {
        const updated: [MiValleDish, MiValleDish] = [curSlots[0], curSlots[1]];
        updated[otherSlot] = nextDish;
        slotsRef.current = updated;
        setSlots(updated);
      }
      return;
    }

    clearPreloadTimer();

    // Pause outgoing slot right away while it fades out gracefully over 600ms
    videoRefs.current[curSlot]?.pause();

    if (curSlots[otherSlot].id !== activeDish.id) {
      // Non-sequential jump (e.g. ArrowLeft or query param): load target into standby slot first
      const updated: [MiValleDish, MiValleDish] = [curSlots[0], curSlots[1]];
      updated[otherSlot] = activeDish;
      slotsRef.current = updated;
      setSlots(updated);
    }

    // Flip active slot to trigger GPU 600ms opacity crossfade
    activeSlotRef.current = otherSlot;
    setActiveSlot(otherSlot);

    // Wait until outgoing slot finishes fading to opacity 0 before swapping its src to nextDish
    const outgoingSlot = curSlot;
    const upcomingDish = nextDish;
    preloadSwapTimerRef.current = window.setTimeout(() => {
      preloadSwapTimerRef.current = null;
      if (activeSlotRef.current === outgoingSlot) return;
      const latest = slotsRef.current;
      if (latest[outgoingSlot].id === upcomingDish.id) return;
      const swapped: [MiValleDish, MiValleDish] = [latest[0], latest[1]];
      swapped[outgoingSlot] = upcomingDish;
      slotsRef.current = swapped;
      setSlots(swapped);
    }, PRELOAD_SWAP_DELAY_MS);
  }, [activeDish, nextDish, clearPreloadTimer]);

  // Cleanup pending timers on unmount
  useEffect(() => {
    return () => {
      clearSafetyTimer();
      clearPreloadTimer();
    };
  }, [clearSafetyTimer, clearPreloadTimer]);

  // Synchronize playback, pause/resume elapsed tracking, and 12s hard safety ceiling
  useEffect(() => {
    // Wait until activeSlot has switched to the slot holding activeDish (avoids touching outgoing slot mid-fade)
    if (slots[activeSlot]?.id !== activeDish.id) {
      return;
    }

    const activeEl = videoRefs.current[activeSlot];
    const inactiveEl = videoRefs.current[activeSlot === 0 ? 1 : 0];
    const dishKey = `${activeSlot}:${activeDish.id}`;

    inactiveEl?.pause();

    const isNewDish = lastDishKeyRef.current !== dishKey;
    if (isNewDish) {
      lastDishKeyRef.current = dishKey;
      accumulatedPlayMsRef.current = 0;
      resumeTimestampRef.current = null;
      completedForDishRef.current = false;
      if (activeEl) {
        try {
          activeEl.currentTime = 0;
        } catch {
          // Ignore if metadata is not ready yet
        }
      }
    }

    clearSafetyTimer();

    if (isPaused) {
      activeEl?.pause();
      return;
    }

    resumeTimestampRef.current = Date.now();
    if (activeEl) {
      const playPromise = activeEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked fallback: safety timer ceiling keeps broadcast moving
        });
      }
    }

    const remainingSafetyMs = Math.max(
      250,
      MAX_SAFETY_MS - accumulatedPlayMsRef.current
    );
    safetyTimerRef.current = window.setTimeout(() => {
      safetyTimerRef.current = null;
      if (!completedForDishRef.current) {
        completedForDishRef.current = true;
        onDishCompleteRef.current();
      }
    }, remainingSafetyMs);

    return () => {
      clearSafetyTimer();
      if (resumeTimestampRef.current !== null) {
        accumulatedPlayMsRef.current += Math.max(
          0,
          Date.now() - resumeTimestampRef.current
        );
        resumeTimestampRef.current = null;
      }
    };
  }, [activeSlot, slots, activeDish.id, isPaused, clearSafetyTimer]);

  const handleMediaReady = useCallback(
    (slotIdx: 0 | 1, el: HTMLVideoElement) => {
      if (slotIdx === activeSlotRef.current) {
        if (
          !isPausedRef.current &&
          el.paused &&
          !completedForDishRef.current
        ) {
          el.play().catch(() => {});
        }
      } else {
        // Standby slot: hold primed silently at frame 0
        el.pause();
        try {
          if (el.currentTime !== 0) {
            el.currentTime = 0;
          }
        } catch {
          // Ignore seek errors before metadata is seekable
        }
      }
    },
    []
  );

  const handleEnded = useCallback(
    (slotIdx: 0 | 1, el: HTMLVideoElement) => {
      if (slotIdx !== activeSlotRef.current) return;
      if (isPausedRef.current || completedForDishRef.current) return;

      const activeDelta =
        resumeTimestampRef.current !== null
          ? Math.max(0, Date.now() - resumeTimestampRef.current)
          : 0;
      const elapsedMs = accumulatedPlayMsRef.current + activeDelta;

      if (elapsedMs >= MIN_DISPLAY_MS) {
        completedForDishRef.current = true;
        clearSafetyTimer();
        onDishCompleteRef.current();
      } else {
        // Clips are ~5.02s: replay cleanly once from 0 so dish holds >= 7s (~10s total)
        try {
          el.currentTime = 0;
        } catch {
          // Ignore seek errors
        }
        const playPromise = el.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Hard safety timeout guarantees progression
          });
        }
      }
    },
    [clearSafetyTimer]
  );

  return (
    <div
      data-testid="tv-video-stage"
      className="relative w-full h-full overflow-hidden bg-[#0B0B0D]"
    >
      {([0, 1] as const).map((slotIdx) => {
        const slotDish = slots[slotIdx];
        const isSlotActive = slotIdx === activeSlot;

        return (
          <div
            key={slotIdx}
            data-slot={slotIdx}
            data-active={isSlotActive ? 'true' : 'false'}
            data-dish-id={slotDish.id}
            className={`absolute inset-0 flex items-center justify-center overflow-hidden bg-[#0B0B0D] transition-opacity ease-in-out will-change-[opacity] ${
              isSlotActive
                ? 'opacity-100 z-20'
                : 'opacity-0 z-10 pointer-events-none'
            }`}
            style={{ transitionDuration: '600ms' }}
          >
            {!fillFrame && (
              <>
                {/* Subtle dark blurred ambient backdrop behind the sharp uncropped 9:16 video */}
                <img
                  src={slotDish.media.posterUrl}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center blur-2xl scale-125 brightness-[0.38] saturate-[1.15]"
                />

                {/* Soft dark theater vignette around the ambient flanks */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(58% 92% at 50% 50%, rgba(11,11,13,0.08) 0%, rgba(11,11,13,0.62) 100%)',
                  }}
                />
              </>
            )}

            {/* Native 9:16 dish video (edge-to-edge when fillFrame matches 9:16; centered otherwise) */}
            <div
              className={
                fillFrame
                  ? 'relative z-10 w-full h-full overflow-hidden bg-[#0B0B0D]'
                  : `relative z-10 ${getAspectContainerClass(
                      slotDish.media.aspectRatio
                    )} overflow-hidden bg-[#0B0B0D] shadow-[0_0_88px_rgba(0,0,0,0.78)]`
              }
            >
              <video
                ref={(node) => {
                  videoRefs.current[slotIdx] = node;
                }}
                data-testid={
                  isSlotActive ? 'tv-active-video' : 'tv-standby-video'
                }
                data-active={isSlotActive ? 'true' : 'false'}
                src={slotDish.media.videoUrl}
                poster={slotDish.media.videoPosterUrl}
                aria-label={slotDish.name}
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                onEnded={(e) => handleEnded(slotIdx, e.currentTarget)}
                onLoadedData={(e) => handleMediaReady(slotIdx, e.currentTarget)}
                onCanPlay={(e) => handleMediaReady(slotIdx, e.currentTarget)}
                className="w-full h-full object-cover object-center"
                style={
                  slotDish.media.focalPoint
                    ? { objectPosition: slotDish.media.focalPoint }
                    : undefined
                }
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
