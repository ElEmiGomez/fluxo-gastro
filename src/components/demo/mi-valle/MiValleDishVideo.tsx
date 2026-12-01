'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface MiValleDishVideoProps {
  /** Direct URL to the 9:16 MP4 clip (preferred) */
  videoUrl?: string;
  /** Legacy filename inside /videos/mi-valle/ */
  videoFile?: string;
  /** Exact 720x1280 (9:16) frame-0 JPEG matching videoUrl pixel-for-pixel */
  videoPosterUrl?: string;
  /** Legacy filename inside /images/mi-valle/ */
  posterFile: string;
  alt: string;
  isActive: boolean;
  isPaused: boolean;
  preload?: 'auto' | 'metadata' | 'none';
  loop?: boolean;
  className?: string;
  onEnded?: () => void;
  onAutoplayBlocked?: () => void;
  onVideoElement?: (el: HTMLVideoElement | null) => void;
}

const SLIDE_EXIT_RESET_DELAY_MS = 520;

/**
 * Zero-jump, double-layer muted HTML5 video player for Mi Valle AI dish clips.
 *
 * Anti-jump guarantees:
 * 1. Bottom <img> renders the exact 720x1280 (9:16) frame-0 poster extracted from
 *    the MP4 itself so poster -> video handoff has 0.0px scale/crop shift.
 * 2. <video> stays opacity-0 until readyState >= 2 (decoded GPU texture ready),
 *    eliminating black/blank frames on mobile networks or hardware layer switches.
 * 3. Outgoing slides pause immediately on their exact final visible frame and only
 *    rewind to currentTime = 0 AFTER the 420ms slide-out finishes off-screen.
 * 4. Never calls redundant currentTime = 0 seeks when already primed at 0.
 */
export function MiValleDishVideo({
  videoUrl,
  videoFile,
  videoPosterUrl,
  posterFile,
  alt,
  isActive,
  isPaused,
  preload = 'metadata',
  loop = false,
  className = 'w-full h-full object-cover object-center',
  onEnded,
  onAutoplayBlocked,
  onVideoElement,
}: MiValleDishVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isActiveRef = useRef<boolean>(isActive);
  const isPausedRef = useRef<boolean>(isPaused);
  const onEndedRef = useRef(onEnded);
  const onAutoplayBlockedRef = useRef(onAutoplayBlocked);
  const onVideoElementRef = useRef(onVideoElement);
  const offscreenResetTimerRef = useRef<number | null>(null);

  const [isFrameReady, setIsFrameReady] = useState<boolean>(false);

  isActiveRef.current = isActive;
  isPausedRef.current = isPaused;
  onEndedRef.current = onEnded;
  onAutoplayBlockedRef.current = onAutoplayBlocked;
  onVideoElementRef.current = onVideoElement;

  const resolvedVideoSrc =
    videoUrl ?? (videoFile ? `/videos/mi-valle/${videoFile}` : undefined);
  const resolvedPosterSrc = videoPosterUrl ?? `/images/mi-valle/${posterFile}`;

  const shouldPlay = isActive && !isPaused;

  const clearOffscreenReset = useCallback(() => {
    if (offscreenResetTimerRef.current !== null) {
      window.clearTimeout(offscreenResetTimerRef.current);
      offscreenResetTimerRef.current = null;
    }
  }, []);

  const setVideoNode = useCallback((node: HTMLVideoElement | null) => {
    videoRef.current = node;
    onVideoElementRef.current?.(node);
    if (node && node.readyState >= 2) {
      setIsFrameReady(true);
    }
  }, []);

  // Reset frame-ready flag only if the underlying video source URL changes
  useEffect(() => {
    const el = videoRef.current;
    if (el && el.readyState >= 2) {
      setIsFrameReady(true);
    } else {
      setIsFrameReady(false);
    }
  }, [resolvedVideoSrc]);

  // Cleanup any pending off-screen rewind timer on unmount
  useEffect(() => {
    return () => {
      clearOffscreenReset();
    };
  }, [clearOffscreenReset]);

  // Synchronize play / pause / off-screen rewind cleanly without mid-slide snaps
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !resolvedVideoSrc) return;

    if (isActive) {
      clearOffscreenReset();

      // Rewind only if previously finished (avoid redundant seeks when already at 0)
      const nearEnd =
        el.ended ||
        (Number.isFinite(el.duration) &&
          el.duration > 0 &&
          el.currentTime >= el.duration - 0.12);
      if (nearEnd) {
        try {
          el.currentTime = 0;
        } catch {
          // Ignore if metadata is not seekable yet
        }
      }

      if (shouldPlay) {
        const promise = el.play();
        if (promise !== undefined) {
          promise.catch(() => {
            onAutoplayBlockedRef.current?.();
          });
        }
      } else {
        el.pause();
      }
      return;
    }

    // Outgoing or standby slide: freeze immediately on current visible frame
    el.pause();

    // Quietly rewind to 0 ONLY AFTER slide-out animation completes off-screen
    clearOffscreenReset();
    if (el.currentTime > 0.08) {
      offscreenResetTimerRef.current = window.setTimeout(() => {
        offscreenResetTimerRef.current = null;
        if (isActiveRef.current) return;
        const target = videoRef.current;
        if (target && target.currentTime > 0.08) {
          try {
            target.currentTime = 0;
          } catch {
            // Ignore seek errors
          }
        }
      }, SLIDE_EXIT_RESET_DELAY_MS);
    }
  }, [isActive, shouldPlay, resolvedVideoSrc, clearOffscreenReset]);

  const handleVideoReady = useCallback((el: HTMLVideoElement) => {
    if (el.readyState >= 2) {
      setIsFrameReady(true);
    }
    if (isActiveRef.current && !isPausedRef.current && el.paused && !el.ended) {
      const promise = el.play();
      if (promise !== undefined) {
        promise.catch(() => {
          onAutoplayBlockedRef.current?.();
        });
      }
    }
  }, []);

  if (!resolvedVideoSrc) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#0B0B0D]">
        <img
          src={resolvedPosterSrc}
          alt={alt}
          loading="eager"
          decoding="sync"
          className={className}
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0B0B0D]">
      {/* Exact 9:16 frame-0 poster sits permanently behind video: 0.0px crop shift, 0 black flashes */}
      <img
        src={resolvedPosterSrc}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        className={`pointer-events-none select-none absolute inset-0 ${className}`}
      />

      <video
        ref={setVideoNode}
        src={resolvedVideoSrc}
        aria-label={alt}
        muted
        playsInline
        loop={loop}
        preload={preload}
        disablePictureInPicture
        onLoadedData={(e) => handleVideoReady(e.currentTarget)}
        onCanPlay={(e) => handleVideoReady(e.currentTarget)}
        onEnded={() => {
          if (isActiveRef.current && !isPausedRef.current) {
            onEndedRef.current?.();
          }
        }}
        className={`relative z-10 ${className} ${
          isFrameReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
