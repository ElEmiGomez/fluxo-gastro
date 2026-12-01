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
import { TvMenuBoard } from './TvMenuBoard';
import { TvVideoCrossfade } from './TvVideoCrossfade';

const VIRTUAL_WIDTH = 1920;
const VIRTUAL_HEIGHT = 1080;

/**
 * 1100ms visible hold + 500ms smooth GPU opacity fade-out = 1.6s total golden kinetic wipe.
 */
const BUMPER_HOLD_MS = 1100;

/**
 * 7.5s Category Menu Board hold at the end of every category so diners at 2-4m can
 * read every dish & verified price comfortably before transitioning to the next category.
 */
const BOARD_DURATION_MS = 7500;

type TvBroadcastMode = 'spotlight' | 'board';

function parseBoundedInt(raw: string | null, max: number): number {
  if (raw === null) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(0, Math.min(parsed, Math.max(0, max)));
}

function parseBoolParam(raw: string | null): boolean {
  return raw === '1' || raw === 'true';
}

function getSpotlightTitleSize(name: string): string {
  if (name.length >= 29) return 'text-[82px]';
  if (name.length >= 25) return 'text-[88px]';
  if (name.length >= 21) return 'text-[96px]';
  return 'text-[102px]';
}

function getCategoryWatermark(categoryId: string): string {
  switch (categoryId) {
    case 'tv-cat-antojitos':
      return 'ANTOJITOS';
    case 'tv-cat-compartir':
      return 'COMPARTIR';
    case 'tv-cat-desayunos-almuerzos':
      return 'MI VALLE';
    case 'tv-cat-bebidas':
      return 'TROPICAL';
    default:
      return 'MI VALLE';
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

  const initialBoard = useMemo(
    () => parseBoolParam(searchParams.get('board')),
    [searchParams]
  );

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
  const [mode, setMode] = useState<TvBroadcastMode>(
    initialBoard ? 'board' : 'spotlight'
  );
  const [isPaused, setIsPaused] = useState<boolean>(initialPaused);
  const [showBumper, setShowBumper] = useState<boolean>(initialBumper);
  const [scale, setScale] = useState<number>(1);

  const viewportRef = useRef<HTMLDivElement | null>(null);

  const dishesById = useMemo(() => {
    const map = new Map<string, MiValleDish>();
    for (const dish of MI_VALLE_MENU) {
      map.set(dish.id, dish);
    }
    return map;
  }, []);

  const categoryStartIndices = useMemo(() => {
    const starts: number[] = [];
    let acc = 0;
    for (const cat of MI_VALLE_TV_STORY_CATEGORIES) {
      starts.push(acc);
      acc += cat.dishIds.length;
    }
    return starts;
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

  // Uniform 1920x1080 virtual stage scaling via ResizeObserver (identical framing on 1080p TV & 844x390 landscape mobile)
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

  // Deterministic query-param sync (?cat=0&dish=0&board=1&bumper=1&paused=1)
  useEffect(() => {
    setCatIndex(initialCat);
    setDishIndex(initialDish);
    setMode(initialBoard ? 'board' : 'spotlight');
    setIsPaused(initialPaused);
    setShowBumper(initialBumper);
  }, [initialCat, initialDish, initialBoard, initialPaused, initialBumper]);

  // Declarative 1.6s golden kinetic wipe auto-dismiss (1100ms hold + 500ms GPU fade)
  useEffect(() => {
    if (!showBumper || isPaused) return;
    const timer = window.setTimeout(() => {
      setShowBumper(false);
    }, BUMPER_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [showBumper, isPaused]);

  const goToNextCategory = useCallback(() => {
    const nextCat = (catIndex + 1) % totalCategories;
    setCatIndex(nextCat);
    setDishIndex(0);
    setMode('spotlight');
    setShowBumper(true);
  }, [catIndex, totalCategories]);

  // Declarative 7.5s Category Menu Board hold before golden wipe to next category
  useEffect(() => {
    if (mode !== 'board' || isPaused || showBumper) return;
    const timer = window.setTimeout(() => {
      goToNextCategory();
    }, BOARD_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [mode, isPaused, showBumper, goToNextCategory]);

  // Advance broadcast state: Spotlight dishes -> Category Menu Board -> Golden Wipe + Next Category
  const advanceBroadcast = useCallback(() => {
    if (mode === 'board') {
      goToNextCategory();
      return;
    }

    if (safeDishIndex < categoryDishes.length - 1) {
      setShowBumper(false);
      setDishIndex(safeDishIndex + 1);
    } else {
      setShowBumper(false);
      setMode('board');
    }
  }, [mode, safeDishIndex, categoryDishes.length, goToNextCategory]);

  const rewindBroadcast = useCallback(() => {
    if (mode === 'board') {
      setShowBumper(false);
      setMode('spotlight');
      return;
    }

    if (safeDishIndex > 0) {
      setShowBumper(false);
      setDishIndex(safeDishIndex - 1);
    } else {
      const prevCat = (catIndex - 1 + totalCategories) % totalCategories;
      const prevCatLen = MI_VALLE_TV_STORY_CATEGORIES[prevCat].dishIds.length;
      setCatIndex(prevCat);
      setDishIndex(Math.max(0, prevCatLen - 1));
      setMode('board');
      setShowBumper(false);
    }
  }, [mode, safeDishIndex, catIndex, totalCategories]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  // Silent keyboard controls for bar staff / commercial demos (zero visible HUD chrome)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        advanceBroadcast();
      } else if (event.key === 'ArrowLeft') {
        rewindBroadcast();
      } else if (event.key === ' ') {
        event.preventDefault();
        togglePause();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [advanceBroadcast, rewindBroadcast, togglePause]);

  if (!currentDish || !nextDish) return null;

  const effectivelyPaused = isPaused || showBumper || mode === 'board';
  const globalDishIndex = (categoryStartIndices[catIndex] ?? 0) + safeDishIndex;
  const isDarkTheme = globalDishIndex % 2 === 0;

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
      data-mode={mode}
      data-theme={isDarkTheme ? 'dark' : 'light'}
      className="mv-tv-stage fixed inset-0 h-dvh w-screen overflow-hidden cursor-none select-none bg-[#0C0C0F] text-[#FAF9F6] flex items-center justify-center antialiased"
    >
      {/* Scaling Container measured by ResizeObserver */}
      <div
        ref={viewportRef}
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
      >
        {/* Fixed Virtual 1920x1080 Full-Bleed Commercial Broadcast Stage */}
        <div
          data-testid="tv-virtual-stage"
          style={{
            width: VIRTUAL_WIDTH,
            height: VIRTUAL_HEIGHT,
            transform: `scale(${scale})`,
          }}
          className="relative shrink-0 origin-center overflow-hidden bg-[#0C0C0F]"
        >
          {/* Top 8px Colombian Tricolor Broadcast Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[8px] z-20 mv-tricolor-bar"
          />

          {/* LAYER 1: FULL-BLEED SPOTLIGHT COMMERCIAL STAGE (608px 9:16 Video + 10px Gold Divider + 1302px Graphic Poster) */}
          <section
            aria-label={currentDish.name}
            data-testid="tv-spotlight-stage"
            className="relative z-10 w-[1920px] h-[1080px] flex"
          >
            {/* LEFT: Exact 9:16 Full-Height Edge-to-Edge AI Dish Video Column (608x1080 => ZERO black bars, ZERO cropped food) */}
            <div
              data-testid="tv-video-column"
              className="relative w-[608px] h-[1080px] shrink-0 overflow-hidden bg-[#0C0C0F]"
            >
              <TvVideoCrossfade
                activeDish={currentDish}
                nextDish={nextDish}
                isPaused={effectivelyPaused}
                onDishComplete={advanceBroadcast}
                fillFrame
              />

              {/* Subtle right-edge studio recess vignette separating video from golden bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-[30px] z-30"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(12,12,15,0) 0%, rgba(12,12,15,0.34) 100%)',
                }}
              />
            </div>

            {/* CENTER: Signature 10px Golden Vertical Broadcast Divider */}
            <div
              aria-hidden="true"
              className="w-[10px] h-[1080px] shrink-0"
              style={{
                background:
                  'linear-gradient(180deg, #FFD200 0%, #F5B800 55%, #D49500 100%)',
              }}
            />

            {/* RIGHT: 1302x1080 Alternating Dark Obsidian / Editorial White Broadcast Poster */}
            <div
              data-testid="tv-info-panel"
              className={`relative w-[1302px] h-[1080px] shrink-0 overflow-hidden px-[92px] pt-[74px] pb-[60px] flex flex-col justify-between transition-colors ease-in-out ${
                isDarkTheme
                  ? 'bg-[#0C0C0F] text-[#FAF9F6]'
                  : 'bg-[#FAF9F6] text-[#111114]'
              }`}
              style={{ transitionDuration: '600ms' }}
            >
              {/* Subtle warm studio spotlight glow on Dark slides */}
              {isDarkTheme && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(68% 54% at 88% 12%, rgba(245,184,0,0.14) 0%, rgba(12,12,15,0) 68%)',
                  }}
                />
              )}

              {/* Giant Subtle Hollow Outline Category Watermark (Cleanly above bottom divider) */}
              <p
                aria-hidden="true"
                className={`pointer-events-none select-none absolute -right-[12px] bottom-[148px] text-[196px] font-black uppercase leading-[0.82] tracking-[-0.04em] whitespace-nowrap ${
                  isDarkTheme
                    ? 'mv-tv-watermark-dark'
                    : 'mv-tv-watermark-light'
                }`}
              >
                {getCategoryWatermark(currentCategory.id)}
              </p>

              {/* TOP ROW: Mi Valle Medallion + Category Pill + Optional ★ RECOMENDADO (Strictly max 3 dishes) */}
              <header className="relative z-10 flex items-center justify-between gap-[24px] shrink-0">
                <div className="flex items-center gap-[24px]">
                  <div className="w-[84px] h-[84px] rounded-full bg-[#0C0C0F] border-[3.5px] border-[#F5B800] p-[5px] shadow-[0_14px_34px_rgba(0,0,0,0.34)] flex items-center justify-center shrink-0">
                    <img
                      src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                      alt={MI_VALLE_BRAND.name}
                      loading="eager"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <span
                    data-testid="tv-category-name"
                    className={`inline-flex items-center px-[28px] py-[12px] rounded-full text-[21px] font-black uppercase tracking-[0.2em] ${
                      isDarkTheme
                        ? 'bg-[#F5B800] text-[#0C0C0F]'
                        : 'bg-[#111114] text-[#FFD200]'
                    }`}
                  >
                    {currentCategory.title}
                  </span>
                </div>

                {currentDish.isFeatured && (
                  <span
                    data-testid="tv-recommended-badge"
                    className="inline-flex items-center gap-[10px] px-[28px] py-[12px] rounded-full bg-[#CE1126] text-white text-[20px] font-black uppercase tracking-[0.16em] shadow-[0_16px_38px_-10px_rgba(206,17,38,0.55)] shrink-0"
                  >
                    <span aria-hidden="true" className="text-[#FFD200]">
                      ★
                    </span>
                    <span>RECOMENDADO</span>
                  </span>
                )}
              </header>

              {/* CENTER: Giant Protagonist Display Typography + Golden Rule + Crisp Description + Price Seal */}
              <div
                key={`poster-${currentDish.id}`}
                className="mv-tv-poster-in relative z-10 flex-1 min-h-0 flex flex-col justify-center py-[28px]"
              >
                <h1
                  data-testid="tv-dish-title"
                  className={`${getSpotlightTitleSize(currentDish.name)} font-black tracking-[-0.035em] leading-[0.98] text-balance max-w-[1090px] ${
                    isDarkTheme ? 'text-[#FAF9F6]' : 'text-[#111114]'
                  }`}
                >
                  {currentDish.name}
                </h1>

                <div className="w-[116px] h-[8px] rounded-full bg-[#F5B800] mt-[34px]" />

                <p
                  data-testid="tv-dish-description"
                  className={`text-[35px] font-medium leading-[1.34] mt-[32px] max-w-[1020px] text-pretty ${
                    isDarkTheme ? 'text-[#D6D0C6]' : 'text-[#4A453F]'
                  }`}
                >
                  {currentDish.tvDescription}
                </p>

                {/* High-Impact Price Seal — STRICTLY omitted when price === null */}
                {hasPrice && (
                  <div
                    data-testid="tv-price-block"
                    className="mt-[50px] flex items-center"
                  >
                    <div
                      className={`inline-flex items-baseline gap-[14px] px-[46px] py-[24px] rounded-[24px] ${
                        isDarkTheme
                          ? 'bg-[#F5B800] text-[#0C0C0F] shadow-[0_24px_56px_-14px_rgba(245,184,0,0.42)]'
                          : 'bg-[#111114] text-[#FFD200] shadow-[0_24px_56px_-14px_rgba(12,12,15,0.34)]'
                      }`}
                    >
                      <span
                        data-testid="tv-price-value"
                        className="text-[74px] font-black tabular-nums tracking-[-0.025em] leading-none whitespace-nowrap"
                      >
                        {formattedPrice}
                      </span>
                      {currentDish.unitLabel && (
                        <span
                          data-testid="tv-price-unit"
                          className={`text-[29px] whitespace-nowrap ${
                            isDarkTheme
                              ? 'font-extrabold text-[#0C0C0F]/80'
                              : 'font-bold text-[#F6D36B]'
                          }`}
                        >
                          {currentDish.unitLabel}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* BOTTOM SIGNATURE: Minimal Brand Origin + Dynamic Dish Rhythm Indicator */}
              <footer
                className={`relative z-10 pt-[26px] border-t flex items-center justify-between gap-[24px] shrink-0 ${
                  isDarkTheme ? 'border-white/15' : 'border-stone-900/15'
                }`}
              >
                <div className="flex items-center gap-[18px]">
                  <span
                    aria-hidden="true"
                    className="w-[52px] h-[6px] rounded-full mv-tricolor-bar shrink-0"
                  />
                  <p
                    className={`text-[19px] font-extrabold uppercase tracking-[0.2em] ${
                      isDarkTheme ? 'text-white/55' : 'text-stone-500'
                    }`}
                  >
                    {MI_VALLE_BRAND.name} · {MI_VALLE_BRAND.city}
                  </p>
                </div>

                <div className="flex items-center gap-[22px] shrink-0">
                  <div
                    aria-hidden="true"
                    className="flex items-center gap-[10px]"
                  >
                    {categoryDishes.map((dish, idx) => {
                      const isCurrent = idx === safeDishIndex;
                      return (
                        <span
                          key={dish.id}
                          className={`h-[8px] rounded-full transition-all duration-500 ${
                            isCurrent
                              ? 'w-[44px] bg-[#F5B800]'
                              : isDarkTheme
                                ? 'w-[14px] bg-white/25'
                                : 'w-[14px] bg-stone-900/20'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <span
                    data-testid="tv-dish-counter"
                    className={`text-[21px] font-black tabular-nums tracking-[0.1em] ${
                      isDarkTheme ? 'text-white/65' : 'text-stone-600'
                    }`}
                  >
                    {safeDishIndex + 1} / {categoryDishes.length}
                  </span>
                </div>
              </footer>
            </div>
          </section>

          {/* LAYER 2 (z-30): 7.5s CATEGORY MENU BOARD SLIDE (600ms GPU Crossfade) */}
          <TvMenuBoard
            visible={mode === 'board'}
            category={currentCategory}
            dishes={categoryDishes}
          />

          {/* LAYER 3 (z-40): 1.6s GOLDEN KINETIC CATEGORY WIPE (500ms GPU Fade) */}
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
