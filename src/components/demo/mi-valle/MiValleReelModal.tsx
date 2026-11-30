'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import {
  MI_VALLE_BRAND,
  MI_VALLE_CATEGORIES,
  type MiValleDish,
} from '@/data/mi-valle-demo';

interface MiValleReelModalProps {
  dishes: MiValleDish[];
  initialIndex: number;
  onClose: () => void;
}

const REEL_SLIDE_MS = 7000;

function getCategoryLabel(categoryId: MiValleDish['category']): string {
  return (
    MI_VALLE_CATEGORIES.find((cat) => cat.id === categoryId)?.label ?? 'Carta'
  );
}

export function MiValleReelModal({
  dishes,
  initialIndex,
  onClose,
}: MiValleReelModalProps) {
  const safeInitial =
    dishes.length > 0
      ? Math.max(0, Math.min(initialIndex, dishes.length - 1))
      : 0;

  const [activeIndex, setActiveIndex] = useState<number>(safeInitial);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cycleKey, setCycleKey] = useState<number>(0);

  const remainingMsRef = useRef<number>(REEL_SLIDE_MS);
  const startedAtRef = useRef<number>(Date.now());

  const activeDish = dishes[activeIndex];

  const goNext = useCallback(() => {
    if (dishes.length <= 1) return;
    remainingMsRef.current = REEL_SLIDE_MS;
    setActiveIndex((prev) => (prev + 1) % dishes.length);
    setCycleKey((prev) => prev + 1);
  }, [dishes.length]);

  const goPrev = useCallback(() => {
    if (dishes.length <= 1) return;
    remainingMsRef.current = REEL_SLIDE_MS;
    setActiveIndex((prev) => (prev - 1 + dishes.length) % dishes.length);
    setCycleKey((prev) => prev + 1);
  }, [dishes.length]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => {
      if (!prev) {
        const elapsed = Date.now() - startedAtRef.current;
        remainingMsRef.current = Math.max(250, remainingMsRef.current - elapsed);
      }
      return !prev;
    });
  }, []);

  // Lock background page scroll while vertical Reel is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Auto-advance timer synced cleanly with pause/resume
  useEffect(() => {
    if (isPaused || dishes.length <= 1) return;

    startedAtRef.current = Date.now();
    const timerId = window.setTimeout(() => {
      remainingMsRef.current = REEL_SLIDE_MS;
      setActiveIndex((prev) => (prev + 1) % dishes.length);
      setCycleKey((prev) => prev + 1);
    }, remainingMsRef.current);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [activeIndex, cycleKey, isPaused, dishes.length]);

  // Keyboard support: Escape, ArrowLeft, ArrowRight, Space
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === ' ') {
        event.preventDefault();
        togglePause();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, onClose, togglePause]);

  if (!activeDish) return null;

  return (
    <div
      data-testid="reel-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Vista Reel de ${activeDish.name}`}
      className="fixed inset-0 z-50 h-dvh w-screen bg-[#0B0B0D] overflow-hidden select-none flex items-center justify-center mv-modal-enter"
    >
      {/* Full-bleed on iPhone / centered vertical 9:16 cinema frame on wider desktops */}
      <div className="relative w-full h-full sm:max-w-[460px] sm:max-h-[92dvh] sm:rounded-[30px] sm:border sm:border-white/15 overflow-hidden bg-[#0B0B0D] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        {/* Full-bleed GPU Ken Burns Dish Photo */}
        <div className="absolute inset-0 overflow-hidden bg-[#141418]">
          <img
            key={`${activeDish.id}-${cycleKey}`}
            src={`/images/mi-valle/${activeDish.imageFile}`}
            alt={activeDish.name}
            loading="eager"
            className={`w-full h-full object-cover object-center brightness-[1.03] saturate-[1.08] mv-ken-burns-reel ${
              isPaused ? 'mv-paused' : ''
            }`}
          />
        </div>

        {/* Top & Bottom Editorial Dark Scrims (zero backdrop-blur for 60fps iPhone Safari) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[160px] z-10"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,11,13,0.88) 0%, rgba(11,11,13,0.45) 58%, rgba(11,11,13,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] z-10"
          style={{
            background:
              'linear-gradient(0deg, rgba(11,11,13,0.98) 0%, rgba(11,11,13,0.88) 42%, rgba(11,11,13,0.46) 72%, rgba(11,11,13,0) 100%)',
          }}
        />

        {/* Top Progress Bar + Brand Mini-Header + Close Button */}
        <div className="relative z-30 px-4 pt-[max(14px,env(safe-area-inset-top))] pb-2">
          {/* Segmented Stories Progress Bar */}
          <div className="flex items-center gap-1.5">
            {dishes.map((dish, idx) => {
              const isPast = idx < activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <div
                  key={dish.id}
                  className="h-[3.5px] flex-1 rounded-full bg-white/25 overflow-hidden"
                >
                  {isPast ? (
                    <div className="w-full h-full bg-[#E5B53B]" />
                  ) : isCurrent ? (
                    <div
                      key={`${dish.id}-${cycleKey}`}
                      className={`w-full h-full bg-[#F6D36B] mv-reel-progress ${
                        isPaused ? 'mv-paused' : ''
                      }`}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Mini Logo + Status + Close */}
          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                alt={MI_VALLE_BRAND.shortName}
                loading="eager"
                className="w-9 h-9 object-contain shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.7)]"
              />
              <div className="min-w-0">
                <p className="text-[14px] font-extrabold tracking-tight text-[#FAF7F2] leading-tight truncate">
                  {MI_VALLE_BRAND.shortName}
                </p>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#D4CEC6]">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isPaused ? 'bg-[#B5AEA6]' : 'bg-[#E5B53B] mv-live-dot'
                    }`}
                  />
                  <span>{isPaused ? 'Pausado' : 'En movimiento'}</span>
                  <span className="text-white/35">·</span>
                  <span className="tabular-nums">
                    {activeIndex + 1} / {dishes.length}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              data-testid="reel-close"
              aria-label="Cerrar vista Reel"
              className="w-10 h-10 rounded-full bg-[#0B0B0D]/80 border border-white/20 text-[#FAF7F2] flex items-center justify-center hover:border-[#E5B53B]/70 active:scale-95 transition-transform shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Native Stories Tap Zones (Left = Prev, Center = Play/Pause, Right = Next) */}
        <div className="absolute inset-x-0 top-[96px] bottom-[230px] z-20 flex">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Plato anterior (zona izquierda)"
            className="w-[30%] h-full bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={togglePause}
            data-testid="reel-play-pause"
            aria-label={isPaused ? 'Reanudar animación' : 'Pausar animación'}
            className="w-[40%] h-full bg-transparent flex items-center justify-center focus:outline-none"
          >
            <span
              className={`w-14 h-14 rounded-full bg-[#0B0B0D]/80 border border-[#E5B53B]/55 text-[#F6D36B] flex items-center justify-center shadow-xl transition-opacity duration-200 ${
                isPaused ? 'opacity-100' : 'opacity-0 active:opacity-90'
              }`}
            >
              {isPaused ? (
                <Play className="w-6 h-6 fill-current ml-0.5" />
              ) : (
                <Pause className="w-6 h-6 fill-current" />
              )}
            </span>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente plato (zona derecha)"
            className="w-[30%] h-full bg-transparent focus:outline-none"
          />
        </div>

        {/* Crisp Visible Prev / Next Chevron Buttons */}
        {dishes.length > 1 && (
          <div className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 z-30 flex items-center justify-between">
            <button
              type="button"
              onClick={goPrev}
              data-testid="reel-prev"
              aria-label="Plato anterior"
              className="pointer-events-auto w-11 h-11 rounded-full bg-[#0B0B0D]/75 border border-white/20 text-[#FAF7F2] flex items-center justify-center hover:border-[#E5B53B]/70 active:scale-95 transition-transform shadow-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={goNext}
              data-testid="reel-next"
              aria-label="Siguiente plato"
              className="pointer-events-auto w-11 h-11 rounded-full bg-[#0B0B0D]/75 border border-white/20 text-[#FAF7F2] flex items-center justify-center hover:border-[#E5B53B]/70 active:scale-95 transition-transform shadow-lg"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}

        {/* Bottom Content Card over Scrim */}
        <div className="absolute inset-x-0 bottom-0 z-30 px-5 pt-4 pb-[max(24px,env(safe-area-inset-bottom))]">
          {/* Category + Dish Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1C1C22] border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#D4CEC6]">
              {getCategoryLabel(activeDish.category)}
            </span>
            {activeDish.badge && (
              <span className="rounded-full bg-[#E5B53B]/20 border border-[#E5B53B]/55 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#F6D36B]">
                {activeDish.badge}
              </span>
            )}
          </div>

          {/* Dish Title */}
          <h2
            data-testid="reel-dish-title"
            className="mt-2.5 text-[28px] sm:text-[30px] font-black leading-[1.1] tracking-tight text-[#FAF7F2]"
          >
            {activeDish.name}
          </h2>

          {/* Appetizing 1-2 line description */}
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#E5DFD7] line-clamp-3">
            {activeDish.shortDescription}
          </p>

          {/* Allergen Pills */}
          {activeDish.allergens.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {activeDish.allergens.map((allergen) => (
                <span
                  key={allergen}
                  className="rounded-full bg-[#141418] border border-white/15 px-2.5 py-0.5 text-[11px] font-medium text-[#C7C0B8]"
                >
                  {allergen}
                </span>
              ))}
            </div>
          )}

          {/* Price + Price Note */}
          <div className="mt-4 pt-3.5 border-t border-white/15 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-baseline gap-1.5">
                <span
                  data-testid="reel-dish-price"
                  className="text-[30px] font-black leading-none tabular-nums text-[#F6D36B]"
                >
                  {activeDish.priceLabel}
                </span>
                {activeDish.priceUnit && (
                  <span className="text-[14px] font-bold text-[#E5B53B]">
                    {activeDish.priceUnit}
                  </span>
                )}
              </div>
              {activeDish.priceNote && (
                <p className="mt-1.5 text-[11.5px] font-medium text-[#D4CEC6] leading-snug">
                  {activeDish.priceNote}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={togglePause}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#1C1C22] border border-white/15 px-3 py-1.5 text-[11.5px] font-bold text-[#FAF7F2] active:scale-95 transition-transform"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 fill-current text-[#F6D36B]" />
                  Reanudar
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current text-[#F6D36B]" />
                  Pausar
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
