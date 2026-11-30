'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Info,
  MessageSquareQuote,
  Pause,
  Play,
  Star,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  MI_VALLE_BRAND,
  type MiValleDish,
  type MiValleMotionPreset,
} from '@/data/mi-valle-demo';

const STORY_DURATION_MS = 6500;

export interface MiValleReelModalProps {
  dishes: MiValleDish[];
  initialIndex: number;
  categoryLabel: string;
  onClose: () => void;
}

function getMotionClass(preset: MiValleMotionPreset): string {
  switch (preset) {
    case 'pan-right':
      return 'mv-ken-burns-pan';
    case 'drift-up':
      return 'mv-ken-burns-drift';
    case 'zoom-in':
    default:
      return 'mv-ken-burns-zoom';
  }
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
  const [storyCycleKey, setStoryCycleKey] = useState<number>(0);

  const remainingMsRef = useRef<number>(STORY_DURATION_MS);
  const startedAtRef = useRef<number>(Date.now());
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = dishes.length;
  const currentDish = dishes[currentIndex] ?? dishes[0];
  const effectivelyPaused = isPaused || isInfoOpen;

  // Reset when opened with a new category
  useEffect(() => {
    setCurrentIndex(safeInitial);
    setIsInfoOpen(false);
    setIsPaused(false);
    remainingMsRef.current = STORY_DURATION_MS;
    startedAtRef.current = Date.now();
    setStoryCycleKey((k) => k + 1);
  }, [dishes, safeInitial, categoryLabel]);

  const jumpToIndex = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(idx, total - 1));
      setIsInfoOpen(false);
      remainingMsRef.current = STORY_DURATION_MS;
      startedAtRef.current = Date.now();
      setStoryCycleKey((k) => k + 1);
      setCurrentIndex(clamped);
    },
    [total]
  );

  const goPrev = useCallback(() => {
    setIsInfoOpen(false);
    remainingMsRef.current = STORY_DURATION_MS;
    startedAtRef.current = Date.now();
    setStoryCycleKey((k) => k + 1);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
    // At index 0: restarts the first story cleanly like Instagram
  }, [currentIndex]);

  // Exact Instagram behavior: reaching the end of the category closes cleanly back to categories
  const goNext = useCallback(() => {
    setIsInfoOpen(false);
    if (currentIndex >= total - 1) {
      onClose();
      return;
    }
    remainingMsRef.current = STORY_DURATION_MS;
    startedAtRef.current = Date.now();
    setStoryCycleKey((k) => k + 1);
    setCurrentIndex(currentIndex + 1);
  }, [currentIndex, total, onClose]);

  // Auto-advance timer: closes cleanly on the final story of the category
  useEffect(() => {
    if (effectivelyPaused) {
      const elapsed = Date.now() - startedAtRef.current;
      remainingMsRef.current = Math.max(400, remainingMsRef.current - elapsed);
      return;
    }

    startedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      remainingMsRef.current = STORY_DURATION_MS;
      if (currentIndex >= total - 1) {
        onClose();
      } else {
        setCurrentIndex((prev) => prev + 1);
        setStoryCycleKey((k) => k + 1);
      }
    }, remainingMsRef.current);

    return () => window.clearTimeout(timer);
  }, [effectivelyPaused, currentIndex, total, onClose, storyCycleKey]);

  // Lock background scroll while Stories player is open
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
      aria-label={`Historias de ${categoryLabel}: ${currentDish.name}`}
      data-testid="reel-modal"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="mv-story-modal-in mv-ig-carousel-stage fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-[#0B0B0D]/95 text-[#FAF7F2] select-none"
    >
      {/* Persistent Carousel Track: All dishes remain mounted so cards glide & scale physically like Instagram Stories */}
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

        const review = dish.googleReview;
        const hasPrev = idx > 0;
        const hasNext = idx < total - 1;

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
            {/* Instagram-style framing: blurred fill backdrop + full uncropped dish photo */}
            <div className="absolute inset-0 overflow-hidden bg-[#0B0B0D]">
              <img
                src={`/images/mi-valle/${dish.imageFile}`}
                alt=""
                aria-hidden="true"
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover object-center scale-125 blur-2xl brightness-[0.55] saturate-[1.15]"
              />

              <div className="absolute inset-x-3 top-[11%] bottom-[31%] flex items-center justify-center">
                <div className="relative max-w-full max-h-full overflow-hidden rounded-[22px] shadow-[0_22px_60px_rgba(0,0,0,0.6)]">
                  <img
                    src={`/images/mi-valle/${dish.imageFile}`}
                    alt={dish.name}
                    loading="eager"
                    className={`block max-w-full max-h-[calc(100dvh*0.58)] md:max-h-[440px] w-auto h-auto object-contain ${
                      isActive ? getMotionClass(dish.motionPreset) : ''
                    } ${!isActive || effectivelyPaused ? 'mv-paused' : ''}`}
                  />
                </div>
              </div>

              {/* Top & Bottom Editorial Readability Scrims */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,11,13,0.70) 0%, rgba(11,11,13,0) 16%, rgba(11,11,13,0) 62%, rgba(11,11,13,0.82) 80%, rgba(11,11,13,0.96) 100%)',
                }}
              />
            </div>

            {/* DESKTOP PEEK OVERLAY (Visible when this card is sitting in Prev/Next slot, smoothly fades out as it glides to center) */}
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
                <p className="text-[24px] font-extrabold text-[#FFD200] tabular-nums mt-1.5 drop-shadow-md">
                  {dish.priceLabel}
                </p>
              </div>
            </div>

            {/* ACTIVE STORY INTERFACE (Cross-fades in cleanly as card reaches center) */}
            <div
              className={`absolute inset-0 z-20 flex flex-col justify-between transition-opacity duration-300 ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              {/* Native Instagram Stories Tap Zones (Left = Prev, Center = Pause, Right = Next/Close) */}
              {isActive && !isInfoOpen && (
                <div className="absolute inset-x-0 top-24 bottom-52 z-10 grid grid-cols-12">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Historia anterior"
                    className="col-span-4 h-full cursor-pointer bg-transparent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={
                      isPaused ? 'Reanudar historia' : 'Pausar historia'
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
                      hasNext ? 'Historia siguiente' : 'Finalizar categoría'
                    }
                    className="col-span-4 h-full cursor-pointer bg-transparent focus:outline-none"
                  />
                </div>
              )}

              {/* Top Chrome: Segmented Instagram Progress Bars + Category Header */}
              <div
                className="relative z-20 px-4"
                style={{ paddingTop: 'max(14px, env(safe-area-inset-top))' }}
              >
                {/* Segmented Story Progress Bar */}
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
                            key={`story-bar-${currentIndex}-${storyCycleKey}`}
                            className={`block w-full h-full bg-[#FFD200] rounded-full mv-story-progress-fill ${
                              effectivelyPaused ? 'mv-paused' : ''
                            }`}
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                {/* Story Header */}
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
                            effectivelyPaused ? 'opacity-40' : 'mv-live-dot'
                          }`}
                        />
                        <span>
                          {isInfoOpen
                            ? 'En pausa · Leyendo ficha'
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
                          isPaused ? 'Reanudar historia' : 'Pausar historia'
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
                        aria-label="Cerrar historias"
                        className="w-9 h-9 rounded-full bg-black/55 border border-white/20 text-white flex items-center justify-center hover:bg-black/80 active:scale-95 transition-all duration-200 cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Prev / Next Chevrons (Next closes cleanly on final story!) */}
              {isActive && !isInfoOpen && (
                <div className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={goPrev}
                    data-testid="reel-prev"
                    aria-label="Producto anterior"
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
                        ? 'Producto siguiente'
                        : 'Cerrar al finalizar categoría'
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
                {/* Badges Row */}
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  {dish.badge && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider bg-[#FFD200] text-[#0B0B0D]">
                      ★ {dish.badge}
                    </span>
                  )}
                  {review?.isDishSpecific && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-white/15 border border-white/20 text-[#FAF7F2]">
                      <Star className="w-3 h-3 text-[#FFD200] fill-[#FFD200]" />
                      <span>Destacado en Google</span>
                    </span>
                  )}
                </div>

                {/* Dish Name & Price */}
                <div className="flex items-end justify-between gap-3 mb-2">
                  <h2 className="text-[26px] font-black tracking-tight text-white leading-[1.08] text-balance">
                    {dish.name}
                  </h2>
                  <div className="text-right shrink-0">
                    <div className="flex items-baseline justify-end gap-1">
                      <span className="text-[24px] font-black text-[#FFD200] tabular-nums tracking-tight leading-none">
                        {dish.priceLabel}
                      </span>
                      {dish.priceUnit && (
                        <span className="text-xs font-bold text-[#E5B53B]/90">
                          {dish.priceUnit}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Compact Description */}
                <p className="text-[13.5px] text-white/85 leading-snug line-clamp-2 mb-4">
                  {dish.shortDescription}
                </p>

                {/* Single Clean Full-Width Info & Opinions Drawer Button */}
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

            {/* Slide-Up Drawer: Full Product Info + Ingredients + Allergens + Verified Google Review */}
            {isActive && isInfoOpen && (
              <div className="absolute inset-0 z-30 flex flex-col justify-end bg-black/65">
                <button
                  type="button"
                  aria-label="Cerrar ficha de información"
                  onClick={() => setIsInfoOpen(false)}
                  className="flex-1 w-full bg-transparent cursor-pointer focus:outline-none"
                />
                <div
                  data-testid="story-info-drawer"
                  className="mv-sheet-up relative w-full max-h-[78%] overflow-y-auto no-scrollbar rounded-t-[28px] bg-[#FAF9F6] text-[#141210] px-5 pt-3 shadow-[0_-16px_50px_rgba(0,0,0,0.45)]"
                  style={{
                    paddingBottom: 'max(24px, env(safe-area-inset-bottom))',
                  }}
                >
                  {/* Drag Handle */}
                  <div className="w-10 h-1 rounded-full bg-stone-300 mx-auto mb-4" />

                  {/* Header Row */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#B47B09] bg-amber-100/80 px-2 py-0.5 rounded-full mb-1.5">
                        {categoryLabel}
                      </span>
                      <h3 className="text-xl font-black text-[#141210] leading-tight">
                        {dish.name}
                      </h3>
                      {dish.priceNote && (
                        <p className="text-xs font-medium text-stone-500 mt-1">
                          {dish.priceNote}
                        </p>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <div className="inline-flex items-baseline gap-1 px-3 py-1.5 rounded-xl bg-[#141210] text-[#FFD200]">
                        <span className="text-lg font-black tabular-nums leading-none">
                          {dish.priceLabel}
                        </span>
                        {dish.priceUnit && (
                          <span className="text-[11px] font-bold text-[#F6D36B]">
                            {dish.priceUnit}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Full Description */}
                  <p className="text-[13.5px] text-stone-700 leading-relaxed mb-4">
                    {dish.shortDescription}
                  </p>

                  {/* Key Ingredients */}
                  <div className="mb-4 p-3.5 rounded-2xl bg-white border border-stone-200/90">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 flex items-center gap-1.5 mb-2">
                      <UtensilsCrossed className="w-3.5 h-3.5 text-[#B47B09]" />
                      <span>Qué lleva</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {dish.ingredients.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-stone-200 text-xs font-semibold text-stone-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Allergens */}
                  <div className="mb-4 p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5 mb-2">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                      <span>Información de alérgenos</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {dish.allergens.map((allergen) => (
                        <span
                          key={allergen}
                          className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-950"
                        >
                          {allergen}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Verified Google Review Card */}
                  {review && (
                    <div className="mb-5 p-4 rounded-2xl bg-white border border-stone-200/90 shadow-xs">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-stone-600">
                          <MessageSquareQuote className="w-3.5 h-3.5 text-[#B47B09]" />
                          <span>Opinión de clientes</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-extrabold text-emerald-800">
                          <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                          <span>
                            {MI_VALLE_BRAND.googleRating} Google (
                            {MI_VALLE_BRAND.googleReviewsCount})
                          </span>
                        </span>
                      </div>
                      <p className="text-[13px] text-stone-800 italic leading-relaxed mb-2">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                      <p className="text-[11px] font-semibold text-stone-500">
                        — {review.author} · {review.context}
                      </p>
                    </div>
                  )}

                  {/* Close Drawer CTA */}
                  <button
                    type="button"
                    onClick={() => setIsInfoOpen(false)}
                    className="w-full py-3 rounded-2xl bg-[#141210] text-white font-extrabold text-sm active:scale-[0.985] transition-transform cursor-pointer"
                  >
                    Seguir viendo Historias
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
