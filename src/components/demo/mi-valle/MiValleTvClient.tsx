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

  // Resolve the upcoming dish across category boundaries so TvVideoCrossfade preloads seamlessly
  const nextDish = useMemo(() => {
    if (safeDishIndex < categoryDishes.length - 1) {
      return categoryDishes[safeDishIndex + 1] ?? currentDish;
    }
    const nextCat =
      MI_VALLE_TV_STORY_CATEGORIES[(catIndex + 1) % totalCategories] ??
      MI_VALLE_TV_STORY_CATEGORIES[0];
    const firstNextId = nextCat.dishIds[0];
    return (firstNextId ? dishesById.get(firstNextId) : undefined) ?? currentDish;
  }, [safeDishIndex, categoryDishes, catIndex, totalCategories, dishesById, currentDish]);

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

  // Enforce cursor: none and zero page scrollbars globally while TV broadcast is mounted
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

  // Deterministic query-param synchronization (?cat=0&dish=0&paused=1&bumper=1)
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

  // Silent keyboard controls for bar staff / presentation (zero visible HUD chrome)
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
      className="mv-tv-stage fixed inset-0 h-dvh w-screen overflow-hidden cursor-none select-none flex bg-[#0B0B0D]"
    >
      {/* LEFT 65%: Full-bleed Double-Buffered 9:16 Culinary Video Stage */}
      <section
        aria-label={currentDish.name}
        className="relative w-[65%] h-full shrink-0 overflow-hidden bg-[#0B0B0D]"
      >
        <TvVideoCrossfade
          activeDish={currentDish}
          nextDish={nextDish}
          isPaused={effectivelyPaused}
          onDishComplete={advanceDish}
        />
      </section>

      {/* RIGHT 35%: Luminous High-Contrast Editorial Card (Strictly 4 Clean Elements) */}
      <aside
        data-testid="tv-info-panel"
        className="relative w-[35%] h-full shrink-0 overflow-hidden mv-tv-panel-bg text-[#141210] border-l border-black/10 flex flex-col"
      >
        {/* Subtle Mi Valle Colombia tricolor accent along top edge */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 z-20 mv-tricolor-bar"
          style={{ height: 'calc(7 * var(--tv-u))' }}
        />

        <div className="mv-tv-right-inner relative z-10 flex-1 min-h-0 flex flex-col justify-between">
          {/* ELEMENT (a): Small Mi Valle Logo + Category Name + Dynamic Counter + Optional Recommended Pill */}
          <header className="shrink-0">
            <div
              className="flex items-center justify-between"
              style={{ gap: 'calc(16 * var(--tv-u))' }}
            >
              <div
                className="flex items-center min-w-0 flex-1"
                style={{ gap: 'calc(16 * var(--tv-u))' }}
              >
                <div className="mv-tv-logo-badge rounded-full bg-[#0B0B0D] border-solid border-[#E5B53B] shadow-[0_8px_22px_-6px_rgba(20,18,16,0.32)] flex items-center justify-center shrink-0">
                  <img
                    src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                    alt={MI_VALLE_BRAND.name}
                    loading="eager"
                    className="w-full h-full object-contain"
                  />
                </div>

                <p
                  data-testid="tv-category-name"
                  className="mv-tv-category-label font-black uppercase text-[#9A6700] min-w-0"
                >
                  {currentCategory.title}
                </p>
              </div>

              <span
                data-testid="tv-dish-counter"
                className="mv-tv-counter-pill shrink-0 rounded-full bg-white/90 border border-stone-300/85 font-extrabold text-stone-700 tabular-nums shadow-sm"
              >
                {safeDishIndex + 1} / {categoryDishes.length}
              </span>
            </div>

            {currentDish.isFeatured && (
              <div>
                <span
                  data-testid="tv-recommended-badge"
                  className="mv-tv-recommended-pill inline-flex items-center rounded-full bg-[#CE1126] text-white font-black uppercase shadow-[0_12px_28px_-8px_rgba(206,17,38,0.48)]"
                >
                  <span aria-hidden="true" className="text-[#FFD200]">
                    ★
                  </span>
                  <span>RECOMENDADO</span>
                </span>
              </div>
            )}
          </header>

          {/* ELEMENTS (b) & (c): Large Dish Title + Clean Single-Line tvDescription (Zero Truncation) */}
          <div
            key={`copy-${currentDish.id}`}
            className="mv-tv-copy-in flex-1 min-h-0 flex flex-col justify-center"
            style={
              hasPrice
                ? { paddingBlock: 'calc(24 * var(--tv-u))' }
                : { paddingBottom: 'calc(56 * var(--tv-u))' }
            }
          >
            <h1
              data-testid="tv-dish-title"
              className="mv-tv-dish-title font-black text-[#141210] text-balance"
            >
              {currentDish.name}
            </h1>

            <p
              data-testid="tv-dish-description"
              className="mv-tv-dish-desc font-medium text-stone-700 text-pretty"
            >
              {currentDish.tvDescription}
            </p>
          </div>

          {/* ELEMENT (d): Large High-Contrast Price Block — Omitted Cleanly When price === null */}
          {hasPrice && (
            <div
              key={`price-${currentDish.id}`}
              data-testid="tv-price-block"
              className="mv-tv-copy-in mv-tv-price-section shrink-0 border-t border-stone-900/12"
            >
              <div className="mv-tv-price-card inline-flex items-baseline bg-[#141210] text-[#FFD200] shadow-[0_18px_42px_-12px_rgba(20,18,16,0.38)]">
                <span
                  data-testid="tv-price-value"
                  className="mv-tv-price-value font-black tabular-nums whitespace-nowrap"
                >
                  {formattedPrice}
                </span>
                {currentDish.unitLabel && (
                  <span
                    data-testid="tv-price-unit"
                    className="mv-tv-price-unit font-bold text-[#F6D36B] whitespace-nowrap"
                  >
                    {currentDish.unitLabel}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Full-Screen 2.0s Category Intro Separator */}
      <TvCategoryIntro
        visible={showBumper}
        categoryTitle={currentCategory.title}
        categorySubtitle={currentCategory.subtitle}
      />
    </main>
  );
}
