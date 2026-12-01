'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useSearchParams } from 'next/navigation';
import {
  formatMiVallePrice,
  MI_VALLE_BRAND,
  MI_VALLE_MENU,
  MI_VALLE_TV_STORY_CATEGORIES,
  type MiValleDish,
} from '@/data/mi-valle-demo';
import { TvCategoryIntro } from './TvCategoryIntro';
import { TvVideoCrossfade } from './TvVideoCrossfade';

const VIRTUAL_WIDTH = 1920;
const VIRTUAL_HEIGHT = 1080;
/**
 * 1450ms visible hold + 550ms smooth opacity fade-out = 2.0s total category separator.
 */
const BUMPER_HOLD_MS = 1450;

function parseBoundedInt(raw: string | null, max: number): number {
  if (raw === null) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(0, Math.min(parsed, Math.max(0, max)));
}

function parseBoolParam(raw: string | null): boolean {
  return raw === '1' || raw === 'true';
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
  const [showBumper, setShowBumper] = useState<boolean>(initialBumper);
  const [scale, setScale] = useState<number>(1);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const bumperTimerRef = useRef<number | null>(null);

  const dishesById = useMemo(() => {
    const map = new Map<string, MiValleDish>();
    for (const dish of MI_VALLE_MENU) {
      map.set(dish.id, dish);
    }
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

  // Resolve upcoming dish across category boundaries so TvVideoCrossfade preloads silently
  const nextDish = useMemo(() => {
    if (safeDishIndex < categoryDishes.length - 1) {
      return categoryDishes[safeDishIndex + 1] ?? currentDish;
    }
    const nextCat =
      MI_VALLE_TV_STORY_CATEGORIES[(catIndex + 1) % totalCategories] ??
      MI_VALLE_TV_STORY_CATEGORIES[0];
    const firstNextId = nextCat.dishIds[0];
    return (firstNextId ? dishesById.get(firstNextId) : undefined) ?? currentDish;
  }, [
    safeDishIndex,
    categoryDishes,
    catIndex,
    totalCategories,
    dishesById,
    currentDish,
  ]);

  const clearBumperTimer = useCallback(() => {
    if (bumperTimerRef.current !== null) {
      window.clearTimeout(bumperTimerRef.current);
      bumperTimerRef.current = null;
    }
  }, []);

  const triggerCategoryIntro = useCallback(() => {
    clearBumperTimer();
    setShowBumper(true);
    bumperTimerRef.current = window.setTimeout(() => {
      bumperTimerRef.current = null;
      setShowBumper(false);
    }, BUMPER_HOLD_MS);
  }, [clearBumperTimer]);

  // Uniform 1920x1080 virtual stage scaling via ResizeObserver (identical framing on 1080p TV & 844x390 landscape iPhone)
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

  // Enforce cursor: none and zero scrollbars while TV broadcast is mounted
  useEffect(() => {
    const prevHtmlCursor = document.documentElement.style.cursor;
    const prevBodyCursor = document.body.style.cursor;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.cursor = 'none';
    document.body.style.cursor = 'none';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.cursor = prevHtmlCursor;
      document.body.style.cursor = prevBodyCursor;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  // Deterministic query-param sync (?cat=0&dish=0&paused=1&bumper=1)
  useEffect(() => {
    clearBumperTimer();
    setCatIndex(initialCat);
    setDishIndex(initialDish);
    setIsPaused(initialPaused);

    if (initialBumper) {
      setShowBumper(true);
      if (!initialPaused) {
        bumperTimerRef.current = window.setTimeout(() => {
          bumperTimerRef.current = null;
          setShowBumper(false);
        }, BUMPER_HOLD_MS);
      }
    } else {
      setShowBumper(false);
    }

    return clearBumperTimer;
  }, [initialCat, initialDish, initialPaused, initialBumper, clearBumperTimer]);

  const advanceDish = useCallback(() => {
    if (safeDishIndex < categoryDishes.length - 1) {
      clearBumperTimer();
      setShowBumper(false);
      setDishIndex(safeDishIndex + 1);
    } else {
      const nextCat = (catIndex + 1) % totalCategories;
      setCatIndex(nextCat);
      setDishIndex(0);
      triggerCategoryIntro();
    }
  }, [
    safeDishIndex,
    categoryDishes.length,
    catIndex,
    totalCategories,
    clearBumperTimer,
    triggerCategoryIntro,
  ]);

  const rewindDish = useCallback(() => {
    if (safeDishIndex > 0) {
      clearBumperTimer();
      setShowBumper(false);
      setDishIndex(safeDishIndex - 1);
    } else {
      const prevCat = (catIndex - 1 + totalCategories) % totalCategories;
      const prevCatLen = MI_VALLE_TV_STORY_CATEGORIES[prevCat].dishIds.length;
      setCatIndex(prevCat);
      setDishIndex(Math.max(0, prevCatLen - 1));
      triggerCategoryIntro();
    }
  }, [
    safeDishIndex,
    catIndex,
    totalCategories,
    clearBumperTimer,
    triggerCategoryIntro,
  ]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => {
      const nextPaused = !prev;
      if (!nextPaused && showBumper && bumperTimerRef.current === null) {
        bumperTimerRef.current = window.setTimeout(() => {
          bumperTimerRef.current = null;
          setShowBumper(false);
        }, BUMPER_HOLD_MS);
      }
      return nextPaused;
    });
  }, [showBumper]);

  // Silent keyboard controls for presentation / bar staff (zero visible HUD chrome)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        advanceDish();
      } else if (event.key === 'ArrowLeft') {
        rewindDish();
      } else if (event.key === ' ') {
        event.preventDefault();
        togglePause();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [advanceDish, rewindDish, togglePause]);

  if (!currentDish || !nextDish) return null;

  const effectivelyPaused = isPaused || showBumper;
  const formattedPrice = formatMiVallePrice(
    currentDish.price,
    currentDish.pricePrefix
  );
  const hasPrice = currentDish.price !== null && formattedPrice !== null;

  return (
    <main
      data-testid="tv-viewport-root"
      data-cat={catIndex}
      data-dish={safeDishIndex}
      data-dish-id={currentDish.id}
      className="fixed inset-0 h-dvh w-screen overflow-hidden cursor-none select-none bg-[#E6DEC9] text-[#141210] flex items-center justify-center antialiased"
    >
      {/* Scaling Container measured by ResizeObserver */}
      <div
        ref={viewportRef}
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
      >
        {/* Fixed Virtual 1920x1080 Luminous Mi Valle Editorial Broadcast Stage */}
        <div
          data-testid="tv-virtual-stage"
          style={{
            width: VIRTUAL_WIDTH,
            height: VIRTUAL_HEIGHT,
            transform: `scale(${scale})`,
          }}
          className="relative shrink-0 origin-center overflow-hidden bg-[#EDE7DB] text-[#141210] flex flex-col"
        >
          {/* LAYER 1: Translucent Aesthetic Venue Backdrop + Warm Editorial Depth Gradient */}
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

          {/* Top 6px Colombian Tricolor Accent Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[6px] z-30 mv-tricolor-bar"
          />

          {/* CLEAN TOP HEADER: Segmented Category Progress + Mi Valle Logo + Category + Counter */}
          <header className="relative z-20 px-[64px] pt-[24px] pb-[18px] shrink-0">
            {/* Segmented Dish Progress Indicators */}
            <div className="flex items-center gap-[12px] mb-[18px]">
              {categoryDishes.map((dish, idx) => {
                const isPast = idx < safeDishIndex;
                const isActive = idx === safeDishIndex;
                return (
                  <div
                    key={dish.id}
                    className="flex-1 h-[6px] rounded-full bg-stone-900/15 overflow-hidden"
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isPast
                          ? 'w-full bg-[#141210]'
                          : isActive
                            ? 'w-full bg-[#D99B16]'
                            : 'w-0 bg-transparent'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Brand & Category Row (Zero commercial demo text, zero QR, zero promos) */}
            <div className="flex items-center justify-between gap-[24px]">
              <div className="flex items-center gap-[20px]">
                <div className="w-[74px] h-[74px] rounded-full bg-[#0B0B0D] border-[3px] border-[#E5B53B] p-[4px] shadow-[0_10px_24px_-8px_rgba(20,18,16,0.28)] flex items-center justify-center shrink-0">
                  <img
                    src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                    alt={MI_VALLE_BRAND.name}
                    loading="eager"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-[14px]">
                    <p className="text-[32px] font-black tracking-tight text-[#141210] leading-none">
                      {MI_VALLE_BRAND.name}
                    </p>
                    <span
                      aria-hidden="true"
                      className="w-[7px] h-[7px] rounded-full bg-[#D99B16]"
                    />
                    <p
                      data-testid="tv-category-name"
                      className="text-[30px] font-black tracking-tight text-[#9A6700] leading-none"
                    >
                      {currentCategory.title}
                    </p>
                  </div>
                  <p className="text-[19px] font-semibold text-stone-600 mt-[6px] leading-none">
                    {currentCategory.subtitle}
                  </p>
                </div>
              </div>

              <span
                data-testid="tv-dish-counter"
                className="px-[22px] py-[9px] rounded-full bg-white/90 border border-stone-300/80 text-[22px] font-extrabold text-stone-700 tabular-nums shadow-xs shrink-0"
              >
                {safeDishIndex + 1} / {categoryDishes.length}
              </span>
            </div>
          </header>

          {/* CENTER FLOATING EDITORIAL CARD (1792x860): Exact 9:16 Video Column (484x860) + Spacious White Card */}
          <section
            aria-label={currentDish.name}
            className="relative z-10 flex-1 min-h-0 px-[64px] pb-[44px] flex items-center justify-center"
          >
            <div
              data-testid="tv-protagonist-card"
              className="w-[1792px] h-[860px] rounded-[36px] overflow-hidden bg-white border-[2px] border-white shadow-[0_28px_80px_-20px_rgba(20,18,16,0.22)] flex"
            >
              {/* LEFT: Exact 9:16 Full-Height Video Column (484x860 => 0.5628 = 9/16 => ZERO black bars, ZERO cropped food!) */}
              <div className="relative w-[484px] h-[860px] shrink-0 overflow-hidden bg-[#0B0B0D]">
                <TvVideoCrossfade
                  activeDish={currentDish}
                  nextDish={nextDish}
                  isPaused={effectivelyPaused}
                  onDishComplete={advanceDish}
                  fillFrame
                />
              </div>

              {/* RIGHT: Spacious High-Contrast Editorial Dish Card (Legible from 2-4 meters) */}
              <div
                data-testid="tv-info-panel"
                className="flex-1 min-w-0 h-full px-[88px] py-[64px] flex flex-col justify-between bg-white"
              >
                {/* Top Eyebrow + Optional Featured Badge (strictly max 3 dishes) */}
                <div className="flex items-center justify-between gap-[20px] shrink-0">
                  <div className="flex items-center gap-[16px]">
                    <div className="w-[56px] h-[6px] rounded-full mv-tricolor-bar shrink-0" />
                    <p className="text-[21px] font-black uppercase tracking-[0.18em] text-[#9A6700]">
                      {currentCategory.title}
                    </p>
                  </div>

                  {currentDish.isFeatured && (
                    <span
                      data-testid="tv-recommended-badge"
                      className="inline-flex items-center gap-[10px] px-[24px] py-[10px] rounded-full bg-[#CE1126] text-white text-[19px] font-black uppercase tracking-[0.14em] shadow-[0_12px_28px_-8px_rgba(206,17,38,0.45)]"
                    >
                      <span aria-hidden="true" className="text-[#FFD200]">
                        ★
                      </span>
                      <span>RECOMENDADO</span>
                    </span>
                  )}
                </div>

                {/* Center Protagonist Typography + Price (Smooth fade-in per dish) */}
                <div
                  key={`copy-${currentDish.id}`}
                  className="mv-tv-copy-in flex-1 min-h-0 flex flex-col justify-center py-[24px]"
                >
                  <h1
                    data-testid="tv-dish-title"
                    className="text-[74px] font-black tracking-[-0.03em] text-[#141210] leading-[1.04] text-balance"
                  >
                    {currentDish.name}
                  </h1>

                  <p
                    data-testid="tv-dish-description"
                    className="text-[31px] font-medium text-stone-600 leading-[1.36] mt-[26px] max-w-[980px] text-pretty"
                  >
                    {currentDish.tvDescription}
                  </p>

                  {/* Large High-Contrast Price Block — Completely omitted when price === null */}
                  {hasPrice && (
                    <div
                      data-testid="tv-price-block"
                      className="mt-[44px] flex items-center"
                    >
                      <div className="inline-flex items-baseline gap-[12px] px-[38px] py-[20px] rounded-[24px] bg-[#141210] text-[#FFD200] shadow-[0_18px_42px_-12px_rgba(20,18,16,0.34)]">
                        <span
                          data-testid="tv-price-value"
                          className="text-[58px] font-black tabular-nums tracking-[-0.02em] leading-none whitespace-nowrap"
                        >
                          {formattedPrice}
                        </span>
                        {currentDish.unitLabel && (
                          <span
                            data-testid="tv-price-unit"
                            className="text-[24px] font-bold text-[#F6D36B] whitespace-nowrap"
                          >
                            {currentDish.unitLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Subtle Category Dish Index (Clean visual rhythm when category has 2+ dishes) */}
                {categoryDishes.length > 1 && (
                  <div className="pt-[24px] border-t border-stone-200/80 flex items-center gap-[18px] shrink-0">
                    {categoryDishes.map((dish, idx) => {
                      const isCurrent = idx === safeDishIndex;
                      return (
                        <div
                          key={dish.id}
                          className={`flex items-center gap-[14px] pr-[20px] pl-[8px] py-[8px] rounded-[18px] border transition-all duration-300 ${
                            isCurrent
                              ? 'bg-[#FAF7F0] border-[#D99B16] shadow-xs opacity-100'
                              : 'bg-transparent border-stone-200/70 opacity-50'
                          }`}
                        >
                          <img
                            src={dish.media.posterUrl}
                            alt=""
                            loading="eager"
                            className="w-[52px] h-[52px] rounded-[12px] object-cover object-center shrink-0"
                          />
                          <p className="text-[19px] font-extrabold text-[#141210] whitespace-nowrap">
                            {dish.name}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Full-Screen 2.0s Smooth Category Intro Separator */}
          <TvCategoryIntro
            visible={showBumper}
            categoryTitle={currentCategory.title}
            categorySubtitle={currentCategory.subtitle}
          />
        </div>
      </div>
    </main>
  );
}
