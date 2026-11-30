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
  nextCategoryLabel?: string;
  onNextCategory?: () => void;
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
  nextCategoryLabel,
  onNextCategory,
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

  const total = dishes.length;
  const currentDish = dishes[currentIndex] ?? dishes[0];
  const prevIndex = total > 1 ? (currentIndex - 1 + total) % total : null;
  const nextIndex = total > 1 ? (currentIndex + 1) % total : null;
  const prevDish = prevIndex !== null ? dishes[prevIndex] : null;
  const nextDish = nextIndex !== null ? dishes[nextIndex] : null;

  const isLastInCategory = currentIndex >= total - 1;
  const effectivelyPaused = isPaused || isInfoOpen;

  // Reset when category or dish list changes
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
      setIsInfoOpen(false);
      remainingMsRef.current = STORY_DURATION_MS;
      startedAtRef.current = Date.now();
      setStoryCycleKey((k) => k + 1);
      setCurrentIndex(((idx % total) + total) % total);
    },
    [total]
  );

  const goPrev = useCallback(() => {
    setIsInfoOpen(false);
    remainingMsRef.current = STORY_DURATION_MS;
    startedAtRef.current = Date.now();
    setStoryCycleKey((k) => k + 1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIsInfoOpen(false);
    remainingMsRef.current = STORY_DURATION_MS;
    startedAtRef.current = Date.now();
    setStoryCycleKey((k) => k + 1);
    if (currentIndex >= total - 1 && onNextCategory) {
      onNextCategory();
      return;
    }
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [currentIndex, total, onNextCategory]);

  // Auto-advance Instagram Story timer (pauses automatically when reading info/reviews!)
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
        if (onNextCategory) {
          onNextCategory();
        } else {
          setCurrentIndex(0);
          setStoryCycleKey((k) => k + 1);
        }
      } else {
        setCurrentIndex((prev) => prev + 1);
        setStoryCycleKey((k) => k + 1);
      }
    }, remainingMsRef.current);

    return () => window.clearTimeout(timer);
  }, [effectivelyPaused, currentIndex, total, onNextCategory, storyCycleKey]);

  // Lock background page scroll while Stories player is open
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

  if (!currentDish) return null;

  const review = currentDish.googleReview;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Historias de ${categoryLabel}: ${currentDish.name}`}
      data-testid="reel-modal"
      className="fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-[#0B0B0D] text-[#FAF7F2] select-none flex items-center justify-center gap-6 px-0 md:px-6"
    >
      {/* DESKTOP LEFT PEEK CARD: Previous Dish Preview */}
      {prevDish && (
        <button
          type="button"
          onClick={goPrev}
          aria-label={`Ver anterior: ${prevDish.name}`}
          className="hidden md:flex relative w-[210px] h-[380px] rounded-[26px] overflow-hidden border border-white/15 bg-[#141418] opacity-55 hover:opacity-90 hover:scale-[1.02] transition-all cursor-pointer shrink-0 text-left focus:outline-none"
        >
          <img
            src={`/images/mi-valle/${prevDish.imageFile}`}
            alt={prevDish.name}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,11,13,0.45) 0%, rgba(11,11,13,0.15) 40%, rgba(11,11,13,0.92) 100%)',
            }}
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 text-[10px] font-extrabold uppercase tracking-wider text-white/80">
            ← Anterior
          </span>
          <div className="absolute inset-x-3.5 bottom-3.5">
            <p className="text-sm font-black text-white leading-tight line-clamp-2">
              {prevDish.name}
            </p>
            <p className="text-xs font-extrabold text-[#FFD200] tabular-nums mt-1">
              {prevDish.priceLabel}
            </p>
          </div>
        </button>
      )}

      {/* CENTER ACTIVE 9:16 VERTICAL STORY FRAME */}
      <div className="relative h-full w-full max-w-[440px] overflow-hidden bg-[#0B0B0D] sm:my-4 sm:h-[calc(100dvh-2rem)] sm:rounded-[32px] sm:border sm:border-white/15 sm:shadow-[0_24px_80px_rgba(0,0,0,0.75)] shrink-0">
        {/* Full-Bleed Animated Dish Media */}
        <div className="absolute inset-0 overflow-hidden bg-[#0B0B0D]">
          <img
            key={`${currentDish.id}-${storyCycleKey}`}
            src={`/images/mi-valle/${currentDish.imageFile}`}
            alt={currentDish.name}
            loading="eager"
            className={`w-full h-full object-cover object-center ${getMotionClass(
              currentDish.motionPreset
            )} ${effectivelyPaused ? 'mv-paused' : ''}`}
          />

          {/* Top & Bottom Editorial Readability Scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,11,13,0.82) 0%, rgba(11,11,13,0.14) 24%, rgba(11,11,13,0.08) 44%, rgba(11,11,13,0.80) 70%, rgba(11,11,13,0.98) 100%)',
            }}
          />
        </div>

        {/* Native Instagram Stories Tap Zones (Left = Prev, Center = Pause, Right = Next) */}
        {!isInfoOpen && (
          <div className="absolute inset-x-0 top-24 bottom-64 z-10 grid grid-cols-12">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Historia anterior"
              className="col-span-4 h-full cursor-pointer bg-transparent focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Reanudar historia' : 'Pausar historia'}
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
              aria-label="Historia siguiente"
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
            {dishes.map((dish, idx) => {
              const isPast = idx < currentIndex;
              const isActive = idx === currentIndex;
              return (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => jumpToIndex(idx)}
                  aria-label={`Ir a ${dish.name}`}
                  className="flex-1 h-[3.5px] rounded-full overflow-hidden bg-white/25 cursor-pointer focus:outline-none"
                >
                  {isPast ? (
                    <span className="block w-full h-full bg-[#FFD200] rounded-full" />
                  ) : isActive ? (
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
                    {currentIndex + 1}/{total}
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

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Reanudar historia' : 'Pausar historia'}
                className="w-9 h-9 rounded-full bg-black/55 border border-white/20 text-white flex items-center justify-center hover:bg-black/80 active:scale-95 transition-transform cursor-pointer"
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
                className="w-9 h-9 rounded-full bg-black/55 border border-white/20 text-white flex items-center justify-center hover:bg-black/80 active:scale-95 transition-transform cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Visible Prev / Next Chevrons for Quick Tap */}
        {!isInfoOpen && (
          <div className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between">
            <button
              type="button"
              onClick={goPrev}
              data-testid="reel-prev"
              aria-label="Producto anterior"
              className="pointer-events-auto w-10 h-10 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-black/75 active:scale-90 transition-transform cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              data-testid="reel-next"
              aria-label="Producto siguiente"
              className="pointer-events-auto w-10 h-10 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-black/75 active:scale-90 transition-transform cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Bottom Overlay: Dish Summary + Prev/Now/Next Thumbnail Preview Strip + Info Drawer Trigger */}
        <div
          className="absolute inset-x-0 bottom-0 z-20 px-4 pt-6"
          style={{ paddingBottom: 'max(18px, env(safe-area-inset-bottom))' }}
        >
          <div key={currentDish.id} className="mv-slide-in">
            {/* Badges Row */}
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {currentDish.badge && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider bg-[#FFD200] text-[#0B0B0D]">
                  ★ {currentDish.badge}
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
            <div className="flex items-end justify-between gap-3 mb-1.5">
              <h2 className="text-[24px] font-black tracking-tight text-white leading-[1.08] text-balance">
                {currentDish.name}
              </h2>
              <div className="text-right shrink-0">
                <div className="flex items-baseline justify-end gap-1">
                  <span className="text-[23px] font-black text-[#FFD200] tabular-nums tracking-tight leading-none">
                    {currentDish.priceLabel}
                  </span>
                  {currentDish.priceUnit && (
                    <span className="text-xs font-bold text-[#E5B53B]/90">
                      {currentDish.priceUnit}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Compact Description */}
            <p className="text-[13px] text-white/85 leading-snug line-clamp-2 mb-3">
              {currentDish.shortDescription}
            </p>

            {/* VISUAL PREV / NOW / NEXT PREVIEW STRIP (Mobile + Desktop) */}
            {total > 1 && prevDish && nextDish && (
              <div
                data-testid="story-preview-strip"
                className="grid grid-cols-3 gap-1.5 mb-3"
              >
                {/* Previous Dish Preview */}
                <button
                  type="button"
                  onClick={goPrev}
                  data-testid="story-strip-prev"
                  className="flex items-center gap-2 p-1.5 rounded-xl bg-white/8 border border-white/10 text-left opacity-70 hover:opacity-100 active:scale-95 transition-all cursor-pointer min-w-0"
                >
                  <img
                    src={`/images/mi-valle/${prevDish.imageFile}`}
                    alt={prevDish.name}
                    loading="eager"
                    className="w-8 h-8 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-white/55 leading-none">
                      ← Anterior
                    </span>
                    <span className="block text-[10.5px] font-bold text-white/90 truncate mt-0.5">
                      {prevDish.name}
                    </span>
                  </div>
                </button>

                {/* Active Dish Indicator */}
                <div className="flex items-center gap-2 p-1.5 rounded-xl bg-white/18 border border-[#FFD200]/70 text-left min-w-0">
                  <img
                    src={`/images/mi-valle/${currentDish.imageFile}`}
                    alt={currentDish.name}
                    loading="eager"
                    className="w-8 h-8 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="block text-[9px] font-extrabold uppercase tracking-wider text-[#FFD200] leading-none">
                      Ahora
                    </span>
                    <span className="block text-[10.5px] font-extrabold text-white truncate mt-0.5">
                      {currentDish.name}
                    </span>
                  </div>
                </div>

                {/* Next Dish Preview */}
                <button
                  type="button"
                  onClick={goNext}
                  data-testid="story-strip-next"
                  className="flex items-center gap-2 p-1.5 rounded-xl bg-white/12 border border-white/20 text-left hover:bg-white/20 active:scale-95 transition-all cursor-pointer min-w-0"
                >
                  <img
                    src={`/images/mi-valle/${nextDish.imageFile}`}
                    alt={nextDish.name}
                    loading="eager"
                    className="w-8 h-8 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-[#F6D36B] leading-none">
                      Sigue →
                    </span>
                    <span className="block text-[10.5px] font-bold text-white truncate mt-0.5">
                      {nextDish.name}
                    </span>
                  </div>
                </button>
              </div>
            )}

            {/* Bottom Action Bar: Info & Opinions Drawer Button + Next Category Pill */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsInfoOpen(true)}
                data-testid="story-info-trigger"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white text-[#141210] font-extrabold text-[13px] shadow-lg active:scale-[0.98] transition-transform cursor-pointer"
              >
                <Info className="w-4 h-4 text-[#B47B09] shrink-0" />
                <span>Ver info y opiniones</span>
                <ChevronUp className="w-4 h-4 text-stone-500 shrink-0" />
              </button>

              {isLastInCategory && nextCategoryLabel && onNextCategory && (
                <button
                  type="button"
                  onClick={onNextCategory}
                  data-testid="story-next-category"
                  className="inline-flex items-center gap-1 px-3.5 py-3 rounded-2xl bg-[#E5B53B]/20 border border-[#E5B53B]/55 text-[#F6D36B] font-extrabold text-xs hover:bg-[#E5B53B]/30 active:scale-95 transition-transform cursor-pointer shrink-0 max-w-[140px]"
                >
                  <span className="truncate">{nextCategoryLabel}</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Slide-Up Drawer: Full Product Info + Ingredients + Allergens + Verified Google Review */}
        {isInfoOpen && (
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
              style={{ paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}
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
                    {currentDish.name}
                  </h3>
                  {currentDish.priceNote && (
                    <p className="text-xs font-medium text-stone-500 mt-1">
                      {currentDish.priceNote}
                    </p>
                  )}
                </div>

                <div className="text-right shrink-0">
                  <div className="inline-flex items-baseline gap-1 px-3 py-1.5 rounded-xl bg-[#141210] text-[#FFD200]">
                    <span className="text-lg font-black tabular-nums leading-none">
                      {currentDish.priceLabel}
                    </span>
                    {currentDish.priceUnit && (
                      <span className="text-[11px] font-bold text-[#F6D36B]">
                        {currentDish.priceUnit}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Full Description */}
              <p className="text-[13.5px] text-stone-700 leading-relaxed mb-4">
                {currentDish.shortDescription}
              </p>

              {/* Key Ingredients */}
              <div className="mb-4 p-3.5 rounded-2xl bg-white border border-stone-200/90">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 flex items-center gap-1.5 mb-2">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-[#B47B09]" />
                  <span>Qué lleva</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {currentDish.ingredients.map((item) => (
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
                  {currentDish.allergens.map((allergen) => (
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

      {/* DESKTOP RIGHT PEEK CARD: Next Dish Preview */}
      {nextDish && (
        <button
          type="button"
          onClick={goNext}
          aria-label={`Ver siguiente: ${nextDish.name}`}
          className="hidden md:flex relative w-[210px] h-[380px] rounded-[26px] overflow-hidden border border-[#FFD200]/35 bg-[#141418] opacity-75 hover:opacity-100 hover:scale-[1.02] transition-all cursor-pointer shrink-0 text-left focus:outline-none"
        >
          <img
            src={`/images/mi-valle/${nextDish.imageFile}`}
            alt={nextDish.name}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,11,13,0.45) 0%, rgba(11,11,13,0.15) 40%, rgba(11,11,13,0.92) 100%)',
            }}
          />
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#FFD200] text-[10px] font-black uppercase tracking-wider text-[#0B0B0D]">
            Siguiente →
          </span>
          <div className="absolute inset-x-3.5 bottom-3.5">
            <p className="text-sm font-black text-white leading-tight line-clamp-2">
              {nextDish.name}
            </p>
            <p className="text-xs font-extrabold text-[#FFD200] tabular-nums mt-1">
              {nextDish.priceLabel}
            </p>
          </div>
        </button>
      )}
    </div>
  );
}
