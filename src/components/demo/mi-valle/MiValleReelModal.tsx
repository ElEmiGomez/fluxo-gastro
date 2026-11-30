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

const SLIDE_DURATION_MS = 5500;

export interface MiValleReelModalProps {
  dishes: MiValleDish[];
  initialIndex: number;
  categoryLabel: string;
  onClose: () => void;
}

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
  const [cycleKey, setCycleKey] = useState<number>(0);

  const remainingMsRef = useRef<number>(SLIDE_DURATION_MS);
  const startedAtRef = useRef<number>(Date.now());
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = dishes.length;
  const currentDish = dishes[currentIndex] ?? dishes[0];
  const timerPaused = isPaused || isInfoOpen;

  // Reset cleanly when opened with a new category
  useEffect(() => {
    setCurrentIndex(safeInitial);
    setIsInfoOpen(false);
    setIsPaused(false);
    remainingMsRef.current = SLIDE_DURATION_MS;
    startedAtRef.current = Date.now();
    setCycleKey((k) => k + 1);
  }, [dishes, safeInitial, categoryLabel]);

  const jumpToIndex = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(idx, total - 1));
      setIsInfoOpen(false);
      remainingMsRef.current = SLIDE_DURATION_MS;
      startedAtRef.current = Date.now();
      setCycleKey((k) => k + 1);
      setCurrentIndex(clamped);
    },
    [total]
  );

  const goPrev = useCallback(() => {
    setIsInfoOpen(false);
    remainingMsRef.current = SLIDE_DURATION_MS;
    startedAtRef.current = Date.now();
    setCycleKey((k) => k + 1);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex]);

  // Reaching the end of the category closes cleanly back to category grid
  const goNext = useCallback(() => {
    setIsInfoOpen(false);
    if (currentIndex >= total - 1) {
      onClose();
      return;
    }
    remainingMsRef.current = SLIDE_DURATION_MS;
    startedAtRef.current = Date.now();
    setCycleKey((k) => k + 1);
    setCurrentIndex(currentIndex + 1);
  }, [currentIndex, total, onClose]);

  // Auto-advance timer: pauses when user pauses or reads DishInfoSheet
  useEffect(() => {
    if (timerPaused) {
      const elapsed = Date.now() - startedAtRef.current;
      remainingMsRef.current = Math.max(400, remainingMsRef.current - elapsed);
      return;
    }

    startedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      remainingMsRef.current = SLIDE_DURATION_MS;
      if (currentIndex >= total - 1) {
        onClose();
      } else {
        setCurrentIndex((prev) => prev + 1);
        setCycleKey((k) => k + 1);
      }
    }, remainingMsRef.current);

    return () => window.clearTimeout(timer);
  }, [timerPaused, currentIndex, total, onClose, cycleKey]);

  // Lock background page scroll while vertical dish viewer is open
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Platos de ${categoryLabel}: ${currentDish.name}`}
      data-testid="reel-modal"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="mv-story-modal-in mv-ig-carousel-stage fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-[#0B0B0D]/95 text-[#FAF7F2] select-none"
    >
      {/* Persistent Carousel Track: smooth horizontal glide between dishes */}
      {dishes.map((dish, idx) => {
        const offset = idx - currentIndex;
        const isActive = offset === 0;
        const isPrev = offset === -1;
        const isNext = offset === 1;
        const pos: 'active' | 'prev' | 'next' | 'hidden' = isActive
          ? 'active'
          : isPrev
            ? 'prev'
            : isNext
              ? 'next'
              : 'hidden';

        const hasPrev = idx > 0;
        const hasNext = idx < total - 1;
        const formattedPrice = formatMiVallePrice(dish.price, dish.pricePrefix);

        return (
          <div
            key={dish.id}
            data-pos={pos}
            onClick={
              !isActive && (isPrev || isNext)
                ? () => jumpToIndex(idx)
                : undefined
            }
            style={
              {
                '--story-offset': offset,
              } as React.CSSProperties
            }
            className={`mv-ig-story-card overflow-hidden bg-[#0B0B0D] ${
              isActive
                ? 'md:border md:border-white/15 md:shadow-[0_28px_90px_rgba(0,0,0,0.85)]'
                : isNext
                  ? 'md:border md:border-[#FFD200]/45 md:shadow-2xl'
                  : 'md:border md:border-white/15 md:shadow-2xl'
            }`}
          >
            {/* Native 9:16 Video: 1 active playing + preload strictly next dish only */}
            <div className="absolute inset-0 overflow-hidden bg-[#0B0B0D]">
              {isActive || isNext ? (
                <MiValleDishVideo
                  videoFile={dish.videoFile}
                  posterFile={dish.imageFile}
                  alt={dish.name}
                  isActive={isActive}
                  isPaused={isActive ? isPaused : true}
                  preload="auto"
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <img
                  src={dish.media.posterUrl}
                  alt={dish.name}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              )}

              {/* Top & Bottom Editorial Readability Scrims */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,11,13,0.72) 0%, rgba(11,11,13,0.06) 22%, rgba(11,11,13,0) 56%, rgba(11,11,13,0.76) 78%, rgba(11,11,13,0.96) 100%)',
                }}
              />
            </div>

            {/* DESKTOP PEEK OVERLAY */}
            <div
              className={`hidden md:flex flex-col justify-between absolute inset-0 z-30 p-6 transition-opacity duration-300 ${
                isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <div
                className={`flex ${isNext ? 'justify-end' : 'justify-start'}`}
              >
                {isPrev && (
                  <span className="px-4 py-1.5 rounded-full bg-black/70 border border-white/15 text-[17px] font-extrabold uppercase tracking-wider text-white/90 shadow-lg">
                    ← Anterior
                  </span>
                )}
                {isNext && (
                  <span className="px-4 py-1.5 rounded-full bg-[#FFD200] text-[17px] font-black uppercase tracking-wider text-[#0B0B0D] shadow-lg">
                    Siguiente →
                  </span>
                )}
              </div>

              <div>
                <p className="text-[28px] font-black text-white leading-tight line-clamp-2 drop-shadow-md">
                  {dish.name}
                </p>
                {formattedPrice !== null && (
                  <p className="text-[24px] font-extrabold text-[#FFD200] tabular-nums mt-1.5 drop-shadow-md">
                    {formattedPrice}
                    {dish.unitLabel ? ` ${dish.unitLabel}` : ''}
                  </p>
                )}
              </div>
            </div>

            {/* ACTIVE DISH INTERFACE */}
            <div
              className={`absolute inset-0 z-20 flex flex-col justify-between transition-opacity duration-300 ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              {/* Tap Navigation Zones (Left = Prev, Center = Pause, Right = Next/Close) */}
              {isActive && !isInfoOpen && (
                <div className="absolute inset-x-0 top-24 bottom-52 z-10 grid grid-cols-12">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Plato anterior"
                    className="col-span-4 h-full cursor-pointer bg-transparent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={
                      isPaused ? 'Reanudar vídeo' : 'Pausar vídeo'
                    }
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
                      hasNext ? 'Plato siguiente' : 'Finalizar categoría'
                    }
                    className="col-span-4 h-full cursor-pointer bg-transparent focus:outline-none"
                  />
                </div>
              )}

              {/* Top Chrome: Segmented Progress Bars + Category Header */}
              <div
                className="relative z-20 px-4"
                style={{ paddingTop: 'max(14px, env(safe-area-inset-top))' }}
              >
                <div className="flex items-center gap-1.5 mb-3">
                  {dishes.map((segDish, segIdx) => {
                    const isPast = segIdx < idx;
                    const isSegActive = isActive && segIdx === idx;
                    return (
                      <button
                        key={segDish.id}
                        type="button"
                        onClick={() => jumpToIndex(segIdx)}
                        aria-label={`Ir a ${segDish.name}`}
                        className="flex-1 h-[3.5px] rounded-full overflow-hidden bg-white/25 cursor-pointer focus:outline-none"
                      >
                        {isPast ? (
                          <span className="block w-full h-full bg-[#FFD200] rounded-full" />
                        ) : isSegActive ? (
                          <span
                            key={`progress-bar-${currentIndex}-${cycleKey}`}
                            className={`block w-full h-full bg-[#FFD200] rounded-full mv-story-progress-fill ${
                              timerPaused ? 'mv-paused' : ''
                            }`}
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                {/* Category Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-full p-[2px] mv-story-ring shrink-0">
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
                        <p className="text-sm font-extrabold text-[#FAF7F2] truncate leading-tight">
                          {categoryLabel}
                        </p>
                        <span className="text-[11px] font-semibold text-white/60 tabular-nums shrink-0">
                          {idx + 1}/{total}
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

                  {isActive && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setIsPaused((prev) => !prev)}
                        aria-label={
                          isPaused ? 'Reanudar vídeo' : 'Pausar vídeo'
                        }
                        className="w-9 h-9 rounded-full bg-black/55 border border-white/20 text-white flex items-center justify-center hover:bg-black/80 active:scale-95 transition-all duration-200 cursor-pointer"
                      >
                        {isPaused ? (
                          <Play className="w-4 h-4 fill-current translate-x-0.5" />
                        ) : (
                          <Pause className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        data-testid="reel-close"
                        aria-label="Cerrar vista de platos"
                        className="w-9 h-9 rounded-full bg-black/55 border border-white/20 text-white flex items-center justify-center hover:bg-black/80 active:scale-95 transition-all duration-200 cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Prev / Next Chevrons */}
              {isActive && !isInfoOpen && (
                <div className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={goPrev}
                    data-testid="reel-prev"
                    aria-label="Plato anterior"
                    className={`pointer-events-auto w-10 h-10 rounded-full bg-black/45 border border-white/20 text-white flex items-center justify-center hover:bg-black/75 active:scale-90 transition-all duration-200 cursor-pointer ${
                      hasPrev ? 'opacity-100' : 'opacity-40'
                    }`}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    data-testid="reel-next"
                    aria-label={
                      hasNext
                        ? 'Plato siguiente'
                        : 'Volver a categorías'
                    }
                    className="pointer-events-auto w-10 h-10 rounded-full bg-black/45 border border-white/20 text-white flex items-center justify-center hover:bg-black/75 active:scale-90 transition-all duration-200 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}

              {/* Bottom Dish Info Overlay */}
              <div
                className="relative z-20 px-5 pt-6"
                style={{
                  paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
                }}
              >
                {/* Star Badge strictly ONLY for dish.isFeatured === true */}
                {dish.isFeatured && (
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span
                      data-testid={isActive ? 'reel-featured-badge' : undefined}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider bg-[#FFD200] text-[#0B0B0D]"
                    >
                      ★ Recomendado
                    </span>
                  </div>
                )}

                {/* Dish Name & Verified Price (omitted completely when price === null) */}
                <div className="flex items-end justify-between gap-3 mb-2">
                  <h2 className="text-[26px] font-black tracking-tight text-white leading-[1.08] text-balance">
                    {dish.name}
                  </h2>

                  {formattedPrice !== null && (
                    <div
                      data-testid={isActive ? 'reel-dish-price' : undefined}
                      className="text-right shrink-0"
                    >
                      <div className="flex items-baseline justify-end gap-1">
                        <span className="text-[24px] font-black text-[#FFD200] tabular-nums tracking-tight leading-none">
                          {formattedPrice}
                        </span>
                        {dish.unitLabel && (
                          <span className="text-xs font-bold text-[#E5B53B]/90">
                            {dish.unitLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Compact Description */}
                <p className="text-[13.5px] text-white/85 leading-snug line-clamp-2 mb-4">
                  {dish.shortDescription}
                </p>

                {/* Single Clean Full-Width Info & Opinions Sheet Button */}
                <button
                  type="button"
                  onClick={() => setIsInfoOpen(true)}
                  data-testid={isActive ? 'story-info-trigger' : undefined}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-white text-[#141210] font-extrabold text-[13.5px] shadow-lg hover:bg-stone-50 active:scale-[0.985] transition-all duration-200 cursor-pointer"
                >
                  <Info className="w-4 h-4 text-[#B47B09] shrink-0" />
                  <span>Ver info y opiniones</span>
                  <ChevronUp className="w-4 h-4 text-stone-500 shrink-0" />
                </button>
              </div>
            </div>

            {/* Compact 56dvh Bottom Sheet keeping playing dish video visible above */}
            {isActive && isInfoOpen && (
              <DishInfoSheet
                dish={dish}
                categoryLabel={categoryLabel}
                onClose={() => setIsInfoOpen(false)}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
