'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Info,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  MI_VALLE_BRAND,
  formatMiVallePrice,
  type MiValleDish,
} from '@/data/mi-valle-demo';
import { DishInfoSheet } from './DishInfoSheet';
import { MiValleDishVideo } from './MiValleDishVideo';

const FALLBACK_SLIDE_MS = 5000;
const STALL_SAFETY_MS = 6800;

export interface MiValleReelModalProps {
  dishes: MiValleDish[];
  initialIndex: number;
  categoryLabel: string;
  onClose: () => void;
}

/**
 * Zero-jump, full-clarity vertical dish viewer for Carta QR (/demo/mi-valle).
 *
 * Key visual & motion invariants:
 * - Zero CSS transform/scale/perspective on any container holding HTML text so
 *   typography renders pixel-crisp at native Retina/HiDPI resolution.
 * - Fixed-height editorial panel below the video guarantees 0.00px vertical height
 *   change on the video stage between featured/non-featured or 1-line/2-line dishes.
 * - All dishes in the category (max 3) stay mounted as <MiValleDishVideo> with exact
 *   9:16 frame-0 posters so outgoing slides never unmount/snap mid-transition.
 * - Advances cleanly on <video onEnded> (no 5.0s loop snap before 5.5s advance) with
 *   a 60fps rAF progress bar locked directly to video.currentTime / video.duration.
 */
export function MiValleReelModal({
  dishes,
  initialIndex,
  categoryLabel,
  onClose,
}: MiValleReelModalProps) {
  const safeInitial = Math.max(
    0,
    Math.min(initialIndex, Math.max(0, dishes.length - 1))
  );
  const [currentIndex, setCurrentIndex] = useState<number>(safeInitial);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const videoElementsRef = useRef<Array<HTMLVideoElement | null>>([]);
  const progressBarFillRef = useRef<HTMLSpanElement | null>(null);
  const autoplayBlockedRef = useRef<boolean>(false);
  const fallbackElapsedMsRef = useRef<number>(0);
  const fallbackLastTickRef = useRef<number | null>(null);
  const advancedForIndexRef = useRef<number>(-1);

  const total = dishes.length;
  const currentDish = dishes[currentIndex] ?? dishes[0];
  const prevDish = currentIndex > 0 ? dishes[currentIndex - 1] : null;
  const nextDish = currentIndex < total - 1 ? dishes[currentIndex + 1] : null;
  const timerPaused = isPaused || isInfoOpen;

  const resetProgressTracking = useCallback(() => {
    autoplayBlockedRef.current = false;
    fallbackElapsedMsRef.current = 0;
    fallbackLastTickRef.current = null;
    advancedForIndexRef.current = -1;
    if (progressBarFillRef.current) {
      progressBarFillRef.current.style.transform = 'scaleX(0)';
    }
  }, []);

  const jumpToIndex = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(idx, total - 1));
      setIsInfoOpen(false);
      resetProgressTracking();
      setCurrentIndex(clamped);
    },
    [total, resetProgressTracking]
  );

  const goPrev = useCallback(() => {
    setIsInfoOpen(false);
    if (currentIndex > 0) {
      resetProgressTracking();
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex, resetProgressTracking]);

  // Reaching the end of the category closes cleanly back to the category grid
  const goNext = useCallback(() => {
    setIsInfoOpen(false);
    if (currentIndex >= total - 1) {
      onClose();
      return;
    }
    resetProgressTracking();
    setCurrentIndex(currentIndex + 1);
  }, [currentIndex, total, onClose, resetProgressTracking]);

  const handleVideoEnded = useCallback(
    (idx: number) => {
      if (idx !== currentIndex) return;
      if (advancedForIndexRef.current === idx) return;
      advancedForIndexRef.current = idx;
      if (progressBarFillRef.current) {
        progressBarFillRef.current.style.transform = 'scaleX(1)';
      }
      goNext();
    },
    [currentIndex, goNext]
  );

  const handleAutoplayBlocked = useCallback((idx: number) => {
    if (idx === currentIndex) {
      autoplayBlockedRef.current = true;
    }
  }, [currentIndex]);

  // 60fps progress bar locked directly to active <video> playback + stall/autoplay fallback
  useEffect(() => {
    if (timerPaused) {
      fallbackLastTickRef.current = null;
      return;
    }

    let rafId = 0;
    let stallTimerId: number | null = null;
    let lastObservedVideoTime = -1;
    let lastVideoAdvanceAt = performance.now();

    const startFallbackClock = () => {
      autoplayBlockedRef.current = true;
      if (fallbackLastTickRef.current === null) {
        fallbackLastTickRef.current = performance.now();
      }
    };

    const tick = (now: number) => {
      const el = videoElementsRef.current[currentIndex];
      const bar = progressBarFillRef.current;

      if (
        el &&
        !autoplayBlockedRef.current &&
        el.readyState >= 2 &&
        Number.isFinite(el.duration) &&
        el.duration > 0
      ) {
        if (el.currentTime !== lastObservedVideoTime) {
          lastObservedVideoTime = el.currentTime;
          lastVideoAdvanceAt = now;
        } else if (now - lastVideoAdvanceAt > 1800 && el.paused) {
          // Video stayed paused >1.8s despite unpaused state -> switch to fallback clock
          startFallbackClock();
        }

        const pct = Math.max(0, Math.min(1, el.currentTime / el.duration));
        if (bar) {
          bar.style.transform = `scaleX(${pct})`;
        }
      } else if (autoplayBlockedRef.current) {
        if (fallbackLastTickRef.current === null) {
          fallbackLastTickRef.current = now;
        }
        fallbackElapsedMsRef.current += Math.max(
          0,
          now - fallbackLastTickRef.current
        );
        fallbackLastTickRef.current = now;

        const pct = Math.max(
          0,
          Math.min(1, fallbackElapsedMsRef.current / FALLBACK_SLIDE_MS)
        );
        if (bar) {
          bar.style.transform = `scaleX(${pct})`;
        }
        if (fallbackElapsedMsRef.current >= FALLBACK_SLIDE_MS) {
          handleVideoEnded(currentIndex);
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    // Hard safety ceiling in case mobile network stalls indefinitely before metadata loads
    const remainingSafetyMs = Math.max(
      1200,
      STALL_SAFETY_MS - fallbackElapsedMsRef.current
    );
    stallTimerId = window.setTimeout(() => {
      handleVideoEnded(currentIndex);
    }, remainingSafetyMs);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (stallTimerId !== null) {
        window.clearTimeout(stallTimerId);
      }
    };
  }, [timerPaused, currentIndex, handleVideoEnded]);

  // Lock background page scroll while dish viewer is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isInfoOpen) {
          setIsInfoOpen(false);
        } else {
          onClose();
        }
      } else if (event.key === 'ArrowRight') {
        goNext();
      } else if (event.key === 'ArrowLeft') {
        goPrev();
      } else if (event.key === ' ') {
        event.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, isInfoOpen, onClose]);

  // Native horizontal swipe support for mobile touchscreens
  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (isInfoOpen) return;
      const touch = e.touches[0];
      if (!touch) return;
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    },
    [isInfoOpen]
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (isInfoOpen || !touchStartRef.current) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - touchStartRef.current.x;
      const dy = touch.clientY - touchStartRef.current.y;
      touchStartRef.current = null;

      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    },
    [isInfoOpen, goNext, goPrev]
  );

  if (!currentDish) return null;

  const formattedPrice = formatMiVallePrice(
    currentDish.price,
    currentDish.pricePrefix
  );
  const prevPrice = prevDish
    ? formatMiVallePrice(prevDish.price, prevDish.pricePrefix)
    : null;
  const nextPrice = nextDish
    ? formatMiVallePrice(nextDish.price, nextDish.pricePrefix)
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Platos de ${categoryLabel}: ${currentDish.name}`}
      data-testid="reel-modal"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-[#0B0B0D]/95 text-[#FAF7F2] select-none flex items-center justify-center gap-6 md:px-6 antialiased"
    >
      {/* DESKTOP LEFT PEEK CARD */}
      <div className="hidden md:flex w-[210px] shrink-0 justify-end">
        {prevDish && (
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Ver anterior: ${prevDish.name}`}
            className="relative w-[210px] h-[370px] rounded-[24px] overflow-hidden border border-white/15 bg-[#141418] opacity-60 hover:opacity-95 transition-opacity duration-300 cursor-pointer text-left focus:outline-none shadow-2xl"
          >
            <img
              src={prevDish.media.videoPosterUrl}
              alt={prevDish.name}
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(11,11,13,0.45) 0%, rgba(11,11,13,0.10) 42%, rgba(11,11,13,0.92) 100%)',
              }}
            />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-[10px] font-extrabold uppercase tracking-wider text-white/90">
              ← Anterior
            </span>
            <div className="absolute inset-x-3.5 bottom-3.5">
              <p className="text-sm font-black text-white leading-tight line-clamp-2">
                {prevDish.name}
              </p>
              {prevPrice !== null && (
                <p className="text-xs font-extrabold text-[#FFD200] tabular-nums mt-1">
                  {prevPrice}
                  {prevDish.unitLabel ? ` ${prevDish.unitLabel}` : ''}
                </p>
              )}
            </div>
          </button>
        )}
      </div>

      {/* CENTER ACTIVE VIEWER: Zero transform/scale so ALL HTML text renders razor-sharp! */}
      <div className="relative h-full w-full max-w-[430px] md:h-[min(calc(100dvh-2.5rem),820px)] md:rounded-[30px] md:border md:border-white/15 md:shadow-[0_28px_90px_rgba(0,0,0,0.85)] bg-[#111114] overflow-hidden flex flex-col shrink-0">
        {/* 1. CRISP TOP HEADER BAR */}
        <header
          className="shrink-0 z-20 px-4 pb-3 bg-[#111114] border-b border-white/10"
          style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}
        >
          {/* Segmented Progress Bar synced 1:1 to active video playback */}
          <div className="flex items-center gap-1.5 mb-2.5">
            {dishes.map((segDish, segIdx) => {
              const isPast = segIdx < currentIndex;
              const isSegActive = segIdx === currentIndex;
              return (
                <button
                  key={segDish.id}
                  type="button"
                  onClick={() => jumpToIndex(segIdx)}
                  aria-label={`Ir a ${segDish.name}`}
                  className="flex-1 h-[3.5px] rounded-full overflow-hidden bg-white/20 cursor-pointer focus:outline-none"
                >
                  {isPast ? (
                    <span className="block w-full h-full bg-[#FFD200] rounded-full" />
                  ) : isSegActive ? (
                    <span
                      ref={progressBarFillRef}
                      key={`progress-seg-${currentIndex}`}
                      className="block w-full h-full bg-[#FFD200] rounded-full origin-left will-change-transform"
                      style={{ transform: 'scaleX(0)' }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Brand & Category Header Row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full p-[2px] mv-story-ring shrink-0">
                <div className="w-full h-full rounded-full bg-[#0B0B0D] flex items-center justify-center p-1">
                  <img
                    src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                    alt={MI_VALLE_BRAND.name}
                    loading="eager"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-[14px] font-extrabold text-white truncate leading-tight">
                    {categoryLabel}
                  </p>
                  <span className="text-[11px] font-bold text-white/60 tabular-nums shrink-0">
                    {currentIndex + 1}/{total}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#E5B53B] font-semibold leading-tight mt-0.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-[#E5B53B] ${
                      timerPaused ? 'opacity-40' : 'mv-live-dot'
                    }`}
                  />
                  <span>
                    {isInfoOpen
                      ? 'Leyendo ficha del plato'
                      : isPaused
                        ? 'En pausa'
                        : MI_VALLE_BRAND.shortName}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Reanudar vídeo' : 'Pausar vídeo'}
                className="w-8 h-8 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-white/20 active:scale-95 transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />
                ) : (
                  <Pause className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                data-testid="reel-close"
                aria-label="Cerrar vista de platos"
                className="w-8 h-8 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-white/20 active:scale-95 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* 2. PURE VIDEO STAGE (Invariant height, persistent mounted videos, zero mid-slide unmount) */}
        <div
          data-testid="reel-video-stage"
          className="relative flex-1 min-h-0 overflow-hidden bg-[#0B0B0D]"
        >
          <div
            className="flex h-full w-full transition-transform ease-out will-change-transform"
            style={{
              transform: `translate3d(-${currentIndex * 100}%, 0, 0)`,
              transitionDuration: '420ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {dishes.map((dish, idx) => {
              const isActive = idx === currentIndex;
              const isNext = idx === currentIndex + 1;
              return (
                <div
                  key={dish.id}
                  data-pos={
                    isActive
                      ? 'active'
                      : idx === currentIndex - 1
                        ? 'prev'
                        : isNext
                          ? 'next'
                          : 'hidden'
                  }
                  className="relative w-full h-full shrink-0 overflow-hidden bg-[#0B0B0D]"
                >
                  <MiValleDishVideo
                    videoUrl={dish.media.videoUrl}
                    videoPosterUrl={dish.media.videoPosterUrl}
                    posterFile={dish.imageFile}
                    alt={dish.name}
                    isActive={isActive}
                    isPaused={isActive ? timerPaused : true}
                    preload={isActive || isNext ? 'auto' : 'metadata'}
                    loop={false}
                    onEnded={() => handleVideoEnded(idx)}
                    onAutoplayBlocked={() => handleAutoplayBlocked(idx)}
                    onVideoElement={(el) => {
                      videoElementsRef.current[idx] = el;
                    }}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              );
            })}
          </div>

          {/* Tap Navigation Zones strictly inside the video region */}
          {!isInfoOpen && (
            <div className="absolute inset-0 z-10 grid grid-cols-12">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Plato anterior"
                className="col-span-4 h-full cursor-pointer bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Reanudar vídeo' : 'Pausar vídeo'}
                className="col-span-4 h-full cursor-pointer bg-transparent focus:outline-none flex items-center justify-center"
              >
                {isPaused && (
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-black/70 border border-white/25 text-white shadow-xl">
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={
                  nextDish ? 'Plato siguiente' : 'Finalizar categoría'
                }
                className="col-span-4 h-full cursor-pointer bg-transparent focus:outline-none"
              />
            </div>
          )}

          {/* Subtle Prev / Next Chevrons on Video Edges */}
          {!isInfoOpen && (
            <div className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between">
              <button
                type="button"
                onClick={goPrev}
                data-testid="reel-prev"
                aria-label="Plato anterior"
                className={`pointer-events-auto w-9 h-9 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-black/75 active:scale-90 transition-colors cursor-pointer ${
                  prevDish ? 'opacity-100' : 'opacity-35'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={goNext}
                data-testid="reel-next"
                aria-label={
                  nextDish ? 'Plato siguiente' : 'Volver a categorías'
                }
                className="pointer-events-auto w-9 h-9 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-black/75 active:scale-90 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* 3. FIXED-HEIGHT SOLID EDITORIAL PANEL (0.00px vertical resize delta across all dishes!) */}
        <div
          data-testid="reel-editorial-panel"
          className="shrink-0 z-20 px-5 pt-3.5 bg-[#111114] border-t border-white/10"
          style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
        >
          {/* Fixed 22px Badge / Category Kicker Row */}
          <div className="h-[22px] mb-1.5 flex items-center">
            {currentDish.isFeatured ? (
              <span
                data-testid="reel-featured-badge"
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider bg-[#FFD200] text-[#0B0B0D] leading-none"
              >
                ★ Recomendado
              </span>
            ) : (
              <span className="inline-flex items-center text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#E5B53B]/90 leading-none">
                {categoryLabel}
              </span>
            )}
          </div>

          {/* Fixed 48px Title + Price Row (supports 1 or 2 lines with zero height shift) */}
          <div className="h-[48px] mb-1 flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-black tracking-tight text-white leading-[1.12] line-clamp-2">
              {currentDish.name}
            </h2>

            {formattedPrice !== null && (
              <div
                data-testid="reel-dish-price"
                className="text-right shrink-0"
              >
                <div className="flex items-baseline justify-end gap-1">
                  <span className="text-[21px] font-black text-[#FFD200] tabular-nums tracking-tight leading-none">
                    {formattedPrice}
                  </span>
                  {currentDish.unitLabel && (
                    <span className="text-xs font-bold text-[#E5B53B]">
                      {currentDish.unitLabel}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Fixed 36px Two-Line Description Row */}
          <div className="h-[36px] mb-3 overflow-hidden">
            <p className="text-[13px] text-white/80 leading-[1.35] line-clamp-2">
              {currentDish.shortDescription}
            </p>
          </div>

          {/* Fixed 46px Info CTA Button */}
          <button
            type="button"
            onClick={() => setIsInfoOpen(true)}
            data-testid="story-info-trigger"
            className="w-full h-[46px] inline-flex items-center justify-center gap-2 px-4 rounded-2xl bg-white text-[#141210] font-extrabold text-[13.5px] shadow-md hover:bg-stone-100 active:scale-[0.985] transition-colors cursor-pointer"
          >
            <Info className="w-4 h-4 text-[#B47B09] shrink-0" />
            <span>Ver info y opiniones</span>
            <ChevronUp className="w-4 h-4 text-stone-500 shrink-0" />
          </button>
        </div>

        {/* Compact 56dvh Bottom Sheet keeping live video paused cleanly above */}
        {isInfoOpen && (
          <DishInfoSheet
            dish={currentDish}
            categoryLabel={categoryLabel}
            onClose={() => setIsInfoOpen(false)}
          />
        )}
      </div>

      {/* DESKTOP RIGHT PEEK CARD */}
      <div className="hidden md:flex w-[210px] shrink-0 justify-start">
        {nextDish && (
          <button
            type="button"
            onClick={goNext}
            aria-label={`Ver siguiente: ${nextDish.name}`}
            className="relative w-[210px] h-[370px] rounded-[24px] overflow-hidden border border-[#FFD200]/40 bg-[#141418] opacity-80 hover:opacity-100 transition-opacity duration-300 cursor-pointer text-left focus:outline-none shadow-2xl"
          >
            <img
              src={nextDish.media.videoPosterUrl}
              alt={nextDish.name}
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(11,11,13,0.45) 0%, rgba(11,11,13,0.10) 42%, rgba(11,11,13,0.92) 100%)',
              }}
            />
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#FFD200] text-[10px] font-black uppercase tracking-wider text-[#0B0B0D]">
              Siguiente →
            </span>
            <div className="absolute inset-x-3.5 bottom-3.5">
              <p className="text-sm font-black text-white leading-tight line-clamp-2">
                {nextDish.name}
              </p>
              {nextPrice !== null && (
                <p className="text-xs font-extrabold text-[#FFD200] tabular-nums mt-1">
                  {nextPrice}
                  {nextDish.unitLabel ? ` ${nextDish.unitLabel}` : ''}
                </p>
              )}
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
