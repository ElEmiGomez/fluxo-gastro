'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Flame,
  MessageSquareQuote,
  Pause,
  Play,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  MI_VALLE_BRAND,
  MI_VALLE_MENU,
  MI_VALLE_TV_STORY_CATEGORIES,
  type MiValleDish,
  type MiValleMotionPreset,
} from '@/data/mi-valle-demo';

const VIRTUAL_WIDTH = 1920;
const VIRTUAL_HEIGHT = 1080;
const DISH_DURATION_MS = 5500;
const BUMPER_DURATION_MS = 2000;
const HUD_AUTOHIDE_MS = 2500;

function parseBoundedInt(raw: string | null, max: number): number {
  if (raw === null) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(0, Math.min(parsed, Math.max(0, max)));
}

function parseBoolParam(raw: string | null): boolean {
  return raw === '1' || raw === 'true';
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

export function MiValleTvClient() {
  const searchParams = useSearchParams();

  const totalCategories = MI_VALLE_TV_STORY_CATEGORIES.length;

  const initialCat = useMemo(
    () =>
      parseBoundedInt(
        searchParams.get('cat') ?? searchParams.get('slide'),
        totalCategories - 1
      ),
    [searchParams, totalCategories]
  );

  const initialDish = useMemo(() => {
    const cat =
      MI_VALLE_TV_STORY_CATEGORIES[initialCat] ??
      MI_VALLE_TV_STORY_CATEGORIES[0];
    return parseBoundedInt(
      searchParams.get('dish'),
      Math.max(0, cat.dishIds.length - 1)
    );
  }, [searchParams, initialCat]);

  const initialPaused = useMemo(
    () => parseBoolParam(searchParams.get('paused')),
    [searchParams]
  );

  const initialBumper = useMemo(
    () => parseBoolParam(searchParams.get('bumper')),
    [searchParams]
  );

  const [catIndex, setCatIndex] = useState<number>(initialCat);
  const [dishIndex, setDishIndex] = useState<number>(initialDish);
  const [isPaused, setIsPaused] = useState<boolean>(initialPaused);
  const [cycleKey, setCycleKey] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);
  const [hudVisible, setHudVisible] = useState<boolean>(() => !initialPaused);
  const [bumperKey, setBumperKey] = useState<number>(0);
  const [showBumper, setShowBumper] = useState<boolean>(initialBumper);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const remainingMsRef = useRef<number>(DISH_DURATION_MS);
  const startedAtRef = useRef<number>(Date.now());
  const hudTimerRef = useRef<number | null>(null);
  const bumperTimerRef = useRef<number | null>(null);

  const dishesById = useMemo(() => {
    const map = new Map<string, MiValleDish>();
    for (const d of MI_VALLE_MENU) map.set(d.id, d);
    return map;
  }, []);

  const currentCategory =
    MI_VALLE_TV_STORY_CATEGORIES[catIndex] ?? MI_VALLE_TV_STORY_CATEGORIES[0];

  const categoryDishes = useMemo(
    () =>
      currentCategory.dishIds
        .map((id) => dishesById.get(id))
        .filter((d): d is MiValleDish => Boolean(d)),
    [currentCategory, dishesById]
  );

  const safeDishIndex = Math.max(
    0,
    Math.min(dishIndex, Math.max(0, categoryDishes.length - 1))
  );
  const currentDish = categoryDishes[safeDishIndex] ?? categoryDishes[0];

  // Smooth, slower 2.0s Mi Valle Logo Transition Bumper between categories
  const triggerLogoBumper = useCallback(() => {
    if (bumperTimerRef.current !== null) {
      window.clearTimeout(bumperTimerRef.current);
    }
    setShowBumper(true);
    setBumperKey((k) => k + 1);
    bumperTimerRef.current = window.setTimeout(() => {
      setShowBumper(false);
    }, BUMPER_DURATION_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (bumperTimerRef.current !== null) {
        window.clearTimeout(bumperTimerRef.current);
      }
    };
  }, []);

  // Deterministic query-param sync
  useEffect(() => {
    setCatIndex(initialCat);
    setDishIndex(initialDish);
    setIsPaused(initialPaused);
    setShowBumper(initialBumper);
    remainingMsRef.current = DISH_DURATION_MS;
    setCycleKey((prev) => prev + 1);
    setHudVisible(!initialPaused);
  }, [initialCat, initialDish, initialPaused, initialBumper]);

  // Uniform 1920x1080 virtual stage scaling via ResizeObserver (0 overflow on 844x390 & 1920x1080)
  useEffect(() => {
    const container = viewportRef.current;
    if (!container) return;

    const updateScale = (width: number, height: number) => {
      if (width <= 0 || height <= 0) return;
      const nextScale = Math.min(
        width / VIRTUAL_WIDTH,
        height / VIRTUAL_HEIGHT
      );
      setScale(Math.max(0.1, nextScale));
    };

    const rect = container.getBoundingClientRect();
    updateScale(rect.width, rect.height);

    if (typeof ResizeObserver === 'undefined') {
      const handleResize = () => {
        const nextRect = container.getBoundingClientRect();
        updateScale(nextRect.width, nextRect.height);
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateScale(entry.contentRect.width, entry.contentRect.height);
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const scheduleHudHide = useCallback(() => {
    if (hudTimerRef.current !== null) {
      window.clearTimeout(hudTimerRef.current);
    }
    hudTimerRef.current = window.setTimeout(() => {
      setHudVisible(false);
    }, HUD_AUTOHIDE_MS);
  }, []);

  useEffect(() => {
    if (!hudVisible) return;
    scheduleHudHide();
    return () => {
      if (hudTimerRef.current !== null) {
        window.clearTimeout(hudTimerRef.current);
      }
    };
  }, [hudVisible, scheduleHudHide]);

  const revealHud = useCallback(() => {
    setHudVisible(true);
    scheduleHudHide();
  }, [scheduleHudHide]);

  const advanceStory = useCallback(
    (fromManual = false) => {
      remainingMsRef.current = DISH_DURATION_MS;
      startedAtRef.current = Date.now();
      setCycleKey((k) => k + 1);

      if (safeDishIndex < categoryDishes.length - 1) {
        // Next product within the SAME category (NO logo bumper!)
        setDishIndex(safeDishIndex + 1);
      } else {
        // Category finished! Switch to next category AND play smooth 2.0s Mi Valle Logo Bumper!
        const nextCat = (catIndex + 1) % totalCategories;
        setCatIndex(nextCat);
        setDishIndex(0);
        if (!initialPaused || fromManual) {
          triggerLogoBumper();
        }
      }
      if (fromManual) revealHud();
    },
    [
      safeDishIndex,
      categoryDishes.length,
      catIndex,
      totalCategories,
      initialPaused,
      triggerLogoBumper,
      revealHud,
    ]
  );

  const rewindStory = useCallback(() => {
    remainingMsRef.current = DISH_DURATION_MS;
    startedAtRef.current = Date.now();
    setCycleKey((k) => k + 1);

    if (safeDishIndex > 0) {
      setDishIndex(safeDishIndex - 1);
    } else {
      const prevCat = (catIndex - 1 + totalCategories) % totalCategories;
      const prevCatLen = MI_VALLE_TV_STORY_CATEGORIES[prevCat].dishIds.length;
      setCatIndex(prevCat);
      setDishIndex(Math.max(0, prevCatLen - 1));
      triggerLogoBumper();
    }
    revealHud();
  }, [safeDishIndex, catIndex, totalCategories, triggerLogoBumper, revealHud]);

  // Auto-advance product by product (pauses cleanly during the 2.0s logo bumper!)
  useEffect(() => {
    if (isPaused || showBumper) {
      if (isPaused) {
        const elapsed = Date.now() - startedAtRef.current;
        remainingMsRef.current = Math.max(
          500,
          remainingMsRef.current - elapsed
        );
      }
      return;
    }

    startedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      advanceStory(false);
    }, remainingMsRef.current);

    return () => window.clearTimeout(timer);
  }, [isPaused, showBumper, catIndex, safeDishIndex, cycleKey, advanceStory]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
    revealHud();
  }, [revealHud]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        advanceStory(true);
      } else if (event.key === 'ArrowLeft') {
        rewindStory();
      } else if (event.key === ' ') {
        event.preventDefault();
        togglePause();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [advanceStory, rewindStory, togglePause]);

  if (!currentDish) return null;

  const effectivelyPaused = isPaused || showBumper;

  return (
    <div
      data-testid="tv-viewport-root"
      onClick={revealHud}
      className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#E5DDD0] text-[#141210] select-none flex items-center justify-center"
      style={{
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {/* Scaling Container measured by ResizeObserver */}
      <div
        ref={viewportRef}
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
      >
        {/* Fixed Virtual 1920x1080 Luminous Fluxo TV Stories Stage (ZERO QR, ZERO Bottom Rail) */}
        <div
          data-testid="tv-virtual-stage"
          style={{
            width: VIRTUAL_WIDTH,
            height: VIRTUAL_HEIGHT,
            transform: `scale(${scale})`,
          }}
          className="relative shrink-0 origin-center overflow-hidden bg-[#EDE7DB] text-[#141210]"
        >
          {/* LAYER 1: Translucent Aesthetic Venue Backdrop + Editorial Depth Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <img
              src="/images/mi-valle/local-bg.jpg"
              alt=""
              loading="eager"
              className="w-full h-full object-cover object-center opacity-[0.20] saturate-[0.85]"
            />
            <div className="absolute inset-0 mv-editorial-depth-bg" />
          </div>

          {/* Top 6px Colombia Tricolor Stripe */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[6px] z-30 mv-tricolor-bar"
          />

          {/* TOP STORIES HEADER: Segmented Progress Bars + Mi Valle Logo + Active Category */}
          <div className="relative z-20 px-[56px] pt-[24px] pb-[18px]">
            {/* Instagram Stories Segmented Progress Bars (1 bar per dish in current category) */}
            <div
              data-testid="tv-story-progress-bars"
              className="flex items-center gap-[12px] mb-[20px]"
            >
              {categoryDishes.map((dish, idx) => {
                const isPast = idx < safeDishIndex;
                const isActive = idx === safeDishIndex;
                return (
                  <div
                    key={dish.id}
                    className="flex-1 h-[7px] rounded-full bg-stone-900/15 overflow-hidden"
                  >
                    {isPast ? (
                      <div className="w-full h-full bg-[#141210] rounded-full" />
                    ) : isActive ? (
                      <div
                        key={`tv-bar-${catIndex}-${safeDishIndex}-${cycleKey}`}
                        className={`w-full h-full bg-[#D99B16] rounded-full mv-tv-story-progress-fill ${
                          effectivelyPaused ? 'mv-paused' : ''
                        }`}
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>

            {/* Clean Brand & Category Row (Zero QR, Zero Noisy Pills!) */}
            <div className="flex items-center justify-between gap-[24px]">
              <div className="flex items-center gap-[20px]">
                <div className="w-[78px] h-[78px] rounded-full bg-[#0B0B0D] border-[3px] border-[#E5B53B] p-[4px] shadow-[0_10px_24px_-8px_rgba(20,18,16,0.3)] flex items-center justify-center shrink-0">
                  <img
                    src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                    alt={MI_VALLE_BRAND.name}
                    loading="eager"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-[14px]">
                    <p className="text-[34px] font-black tracking-tight text-[#141210] leading-none">
                      {MI_VALLE_BRAND.name}
                    </p>
                    <span
                      aria-hidden="true"
                      className="w-[7px] h-[7px] rounded-full bg-[#D99B16]"
                    />
                    <p className="text-[32px] font-black tracking-tight text-[#9A6700] leading-none">
                      {currentCategory.title}
                    </p>
                    <span className="px-[14px] py-[4px] rounded-full bg-white/80 border border-stone-300/70 text-[18px] font-extrabold text-stone-600 tabular-nums">
                      {safeDishIndex + 1} / {categoryDishes.length}
                    </span>
                  </div>
                  <p className="text-[20px] font-semibold text-stone-600 mt-[6px] leading-none">
                    {currentCategory.subtitle}
                  </p>
                </div>
              </div>

              {/* Discreet Fluxo Brand Pill (No QR!) */}
              <div className="flex items-center gap-[10px] px-[18px] py-[9px] rounded-full bg-white/80 border border-stone-200/90 shadow-xs">
                <img
                  src="/icon-inverted.svg"
                  alt="Fluxo"
                  loading="eager"
                  className="w-[24px] h-[24px] rounded-[6px] border border-slate-200 bg-white p-[2px]"
                />
                <span className="text-[17px] font-extrabold text-stone-700">
                  {MI_VALLE_BRAND.demoBadge}
                </span>
              </div>
            </div>
          </div>

          {/* CENTER STORIES CAROUSEL STAGE: Persistent Horizontal Track (Physical Glide + Scale like Instagram Stories) */}
          <div
            data-testid={`tv-story-cat-${catIndex}-dish-${safeDishIndex}`}
            className="relative z-10 w-full h-[766px] overflow-hidden"
          >
            {categoryDishes.map((dish, idx) => {
              const offset = idx - safeDishIndex;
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
              const dishRecommended =
                currentCategory.recommendedDishIds.includes(dish.id);

              return (
                <div
                  key={`${currentCategory.id}-${dish.id}`}
                  data-pos={pos}
                  data-testid={
                    isActive
                      ? 'tv-protagonist-card'
                      : isPrev
                        ? 'tv-peek-prev'
                        : isNext
                          ? 'tv-peek-next'
                          : undefined
                  }
                  onClick={
                    isPrev
                      ? (e) => {
                          e.stopPropagation();
                          rewindStory();
                        }
                      : isNext
                        ? (e) => {
                            e.stopPropagation();
                            advanceStory(true);
                          }
                        : undefined
                  }
                  style={
                    {
                      '--story-offset': offset,
                    } as React.CSSProperties
                  }
                  className={`mv-tv-carousel-card rounded-[36px] overflow-hidden bg-white border-[2px] ${
                    isActive
                      ? 'border-white shadow-[0_28px_80px_-20px_rgba(20,18,16,0.28)]'
                      : isNext
                        ? 'border-[#E5B53B]/75 shadow-[0_18px_46px_-14px_rgba(20,18,16,0.28)]'
                        : 'border-white/75 shadow-[0_18px_46px_-14px_rgba(20,18,16,0.28)]'
                  }`}
                >
                  {/* FULL-BLEED PEEK OVERLAY (Shown smoothly on Prev/Next side edges, cross-fades out when card glides to center) */}
                  <div
                    className={`absolute inset-0 z-30 bg-[#141210] transition-opacity duration-400 ${
                      isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}
                  >
                    <img
                      src={`/images/mi-valle/${dish.imageFile}`}
                      alt=""
                      aria-hidden="true"
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover object-center scale-125 blur-2xl brightness-[0.55]"
                    />
                    <img
                      src={`/images/mi-valle/${dish.imageFile}`}
                      alt={dish.name}
                      loading="eager"
                      className="relative w-full h-full object-contain object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(11,11,13,0.42) 0%, rgba(11,11,13,0.12) 45%, rgba(11,11,13,0.92) 100%)',
                      }}
                    />
                    <div
                      className={`absolute bottom-[38px] max-w-[380px] ${
                        isPrev
                          ? 'right-[34px] text-right'
                          : 'left-[34px] text-left'
                      }`}
                    >
                      <p className="text-[36px] font-black text-white leading-tight line-clamp-2 drop-shadow-md">
                        {dish.name}
                      </p>
                      <p className="text-[32px] font-black text-[#FFD200] tabular-nums mt-[10px] drop-shadow-md">
                        {dish.priceLabel}
                      </p>
                    </div>
                  </div>

                  {/* ACTIVE PROTAGONIST SPLIT LAYOUT (1276px x 736px) */}
                  <div className="w-full h-full grid grid-cols-12">
                    {/* Left 55%: Full-Height AI-Enhanced Dish Photo in Smooth Motion */}
                    <div className="col-span-7 relative h-full overflow-hidden bg-[#141210]">
                      <img
                        src={`/images/mi-valle/${dish.imageFile}`}
                        alt={dish.name}
                        loading="eager"
                        className={`w-full h-full object-cover object-center brightness-[1.03] saturate-[1.06] ${
                          isActive ? getMotionClass(dish.motionPreset) : ''
                        } ${!isActive || effectivelyPaused ? 'mv-paused' : ''}`}
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(11,11,13,0.28) 0%, rgba(11,11,13,0) 35%, rgba(11,11,13,0.34) 100%)',
                        }}
                      />

                      {/* ★ RECOMENDADO Ribbon on Featured / Recommended Dishes */}
                      {dishRecommended && (
                        <div className="absolute top-[30px] left-[30px]">
                          <span
                            data-testid={
                              isActive ? 'tv-recommended-badge' : undefined
                            }
                            className="inline-flex items-center gap-[10px] px-[24px] py-[11px] rounded-full bg-[#CE1126] text-white text-[21px] font-black uppercase tracking-[0.12em] shadow-[0_12px_30px_rgba(206,17,38,0.45)] border-[2px] border-white/85"
                          >
                            <Star className="w-[21px] h-[21px] text-[#FFD200] fill-[#FFD200]" />
                            <span>RECOMENDADO</span>
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Right 45%: Crisp Luminous Editorial Details + Big Price Box (Zero Clipping Guaranteed) */}
                    <div className="col-span-5 h-full p-[36px] flex flex-col justify-between bg-white overflow-hidden">
                      <div className="min-h-0">
                        <div className="w-[52px] h-[5px] rounded-full mv-tricolor-bar mb-[16px]" />

                        <p className="text-[17px] font-extrabold uppercase tracking-[0.16em] text-[#9A6700] mb-[8px]">
                          {currentCategory.title}
                        </p>

                        <h1 className="text-[48px] font-black tracking-tight text-[#141210] leading-[1.05] mb-[14px]">
                          {dish.name}
                        </h1>

                        <p className="text-[22px] font-medium text-stone-600 leading-[1.32] line-clamp-3 mb-[20px]">
                          {dish.shortDescription}
                        </p>

                        {/* Clean Ingredients Chips (Capped to 3 for clean rhythm) */}
                        <div className="flex flex-wrap gap-[8px] mb-[18px]">
                          {dish.ingredients.slice(0, 3).map((ing) => (
                            <span
                              key={ing}
                              className="px-[14px] py-[7px] rounded-[11px] bg-[#FAF9F6] border border-stone-200/90 text-[16px] font-bold text-stone-700"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>

                        {/* Verified Customer Praise Quote if dish-specific */}
                        {dish.googleReview?.isDishSpecific && (
                          <div className="p-[14px] rounded-[16px] bg-amber-50/70 border border-amber-200/80">
                            <p className="text-[16px] italic font-medium text-stone-800 leading-snug line-clamp-2">
                              <MessageSquareQuote className="inline w-[16px] h-[16px] text-[#B47B09] mr-[6px] -mt-[3px]" />
                              &ldquo;{dish.googleReview.quote}&rdquo;
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Big High-Contrast Price Block */}
                      <div className="pt-[16px] border-t border-stone-200/80 flex items-center justify-between gap-[14px] shrink-0">
                        <div className="min-w-0 flex-1">
                          {dish.priceNote ? (
                            <p className="text-[15px] font-semibold text-stone-500 leading-snug line-clamp-2">
                              {dish.priceNote}
                            </p>
                          ) : (
                            <p className="text-[16px] font-semibold text-stone-400">
                              IVA incluido · Pídelo en barra
                            </p>
                          )}
                        </div>

                        <div className="shrink-0 rounded-[20px] bg-[#141210] text-[#FFD200] px-[24px] py-[14px] shadow-[0_12px_28px_-8px_rgba(20,18,16,0.35)] text-center">
                          <span className="block text-[40px] font-black tabular-nums tracking-tight leading-none whitespace-nowrap">
                            {dish.priceLabel}
                          </span>
                          {dish.priceUnit && (
                            <span className="block text-[15px] font-bold text-[#F6D36B] mt-[3px]">
                              {dish.priceUnit}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* BOTTOM CLEAN PROMO / 2x1 BANNER (No QR, No "A continuación"!) */}
          <div className="relative z-10 px-[56px] pt-[12px] pb-[24px] flex justify-center">
            <div
              data-testid="tv-promo-banner"
              className="w-[1276px] h-[94px] relative rounded-[24px] bg-[#141210] text-white px-[30px] overflow-hidden shadow-[0_14px_34px_-12px_rgba(20,18,16,0.34)] flex items-center justify-between gap-[24px]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[10px] mv-tricolor-bar"
              />

              <div className="flex items-center gap-[18px] min-w-0 flex-1 pl-[8px]">
                <span className="inline-flex items-center gap-[7px] px-[16px] py-[7px] rounded-full bg-[#FFD200] text-[#141210] text-[16px] font-black uppercase tracking-[0.12em] shrink-0">
                  <Flame className="w-[16px] h-[16px] fill-current" />
                  <span>{currentCategory.promo.tag}</span>
                </span>
                <div className="min-w-0">
                  <p className="text-[26px] font-black tracking-tight text-white leading-tight truncate">
                    {currentCategory.promo.headline}
                  </p>
                  <p className="text-[17px] font-medium text-[#E5B53B] truncate">
                    {currentCategory.promo.subline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-[12px] shrink-0">
                <span className="text-[15px] font-semibold text-white/55">
                  {currentCategory.promo.editableNote}
                </span>
                <Sparkles className="w-[26px] h-[26px] text-[#FFD200]" />
              </div>
            </div>
          </div>

          {/* SLOWER, SILKY-SMOOTH 2.0s MI VALLE LOGO TRANSITION BUMPER (Between Categories!) */}
          {showBumper && (
            <div
              key={`bumper-${bumperKey}`}
              data-testid="tv-logo-bumper"
              className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center mv-bumper-curtain overflow-hidden"
            >
              {/* Same translucent interior + warm editorial gradient behind bumper */}
              <div className="absolute inset-0 bg-[#EDE7DB]">
                <img
                  src="/images/mi-valle/local-bg.jpg"
                  alt=""
                  loading="eager"
                  className="w-full h-full object-cover object-center opacity-[0.18]"
                />
                <div className="absolute inset-0 mv-editorial-depth-bg" />
              </div>

              <div className="absolute top-0 inset-x-0 h-[10px] z-10 mv-tricolor-bar" />

              <div className="relative z-10 w-[260px] h-[260px] rounded-full bg-[#0B0B0D] border-[6px] border-[#E5B53B] p-[18px] shadow-[0_28px_80px_rgba(20,18,16,0.32)] flex items-center justify-center mv-bumper-logo">
                <img
                  src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                  alt={MI_VALLE_BRAND.name}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="relative z-10 text-center mt-[36px] mv-bumper-text">
                <p className="text-[24px] font-extrabold uppercase tracking-[0.24em] text-[#9A6700]">
                  {MI_VALLE_BRAND.name}
                </p>
                <p className="text-[82px] font-black tracking-tight text-[#141210] leading-none mt-[12px]">
                  {currentCategory.title}
                </p>
                <p className="text-[28px] font-semibold text-stone-600 mt-[14px]">
                  {currentCategory.subtitle}
                </p>
              </div>

              <div className="absolute bottom-0 inset-x-0 h-[10px] z-10 mv-tricolor-bar" />
            </div>
          )}
        </div>
      </div>

      {/* Discreet Auto-Hiding Touch HUD */}
      <div
        onClick={(event) => event.stopPropagation()}
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-50 transition-opacity duration-300 ${
          hudVisible
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#141210]/92 border border-white/15 shadow-2xl">
          <Link
            href="/demo/mi-valle"
            data-testid="tv-back-menu"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#FFD200]" />
            <span>Carta QR</span>
          </Link>

          <button
            type="button"
            onClick={rewindStory}
            aria-label="Plato anterior"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? 'Reanudar bucle' : 'Pausar bucle'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFD200] text-[#141210] text-xs font-black cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Reanudar</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pausar</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => advanceStory(true)}
            aria-label="Plato siguiente"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
