'use client';

import React, { useEffect, useRef } from 'react';

export interface MiValleDishVideoProps {
  videoFile?: string;
  posterFile: string;
  alt: string;
  isActive: boolean;
  isPaused: boolean;
  preload?: 'auto' | 'metadata' | 'none';
  className?: string;
}

/**
 * Silky muted mobile-first HTML5 video player for Mi Valle AI dish clips.
 * Zero artificial CSS zoom — relies strictly on real culinary action in the MP4,
 * shows the crisp static photo instantly as poster while buffering, and syncs
 * play/pause/restart cleanly with active story transitions.
 */
export function MiValleDishVideo({
  videoFile,
  posterFile,
  alt,
  isActive,
  isPaused,
  preload = 'metadata',
  className = 'w-full h-full object-cover object-center',
}: MiValleDishVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const wasActiveRef = useRef<boolean>(false);

  const shouldPlay = isActive && !isPaused;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoFile) return;

    if (isActive && !wasActiveRef.current) {
      try {
        el.currentTime = 0;
      } catch {
        // Ignore if metadata not loaded yet
      }
    }
    wasActiveRef.current = isActive;

    if (shouldPlay) {
      const promise = el.play();
      if (promise !== undefined) {
        promise.catch(() => {
          // Safari/headless autoplay fallback: poster stays crisp
        });
      }
    } else {
      el.pause();
    }
  }, [isActive, shouldPlay, videoFile]);

  if (!videoFile) {
    return (
      <img
        src={`/images/mi-valle/${posterFile}`}
        alt={alt}
        loading="eager"
        className={className}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={`/videos/mi-valle/${videoFile}`}
      poster={`/images/mi-valle/${posterFile}`}
      aria-label={alt}
      muted
      playsInline
      loop
      preload={preload}
      disablePictureInPicture
      onLoadedData={(e) => {
        if (shouldPlay) {
          e.currentTarget.play().catch(() => {});
        }
      }}
      className={className}
    />
  );
}
