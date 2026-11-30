'use client';

import React, { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  Play,
  Sparkles,
  Star,
  Tv,
} from 'lucide-react';
import {
  MI_VALLE_BRAND,
  MI_VALLE_CATEGORIES,
  MI_VALLE_MENU,
  MI_VALLE_STORY_HIGHLIGHTS,
  type MiValleCategoryId,
  type MiValleDish,
  type MiValleMotionPreset,
} from '@/data/mi-valle-demo';
import { MiValleReelModal } from './MiValleReelModal';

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

function getDishesByCategory(categoryId: MiValleCategoryId): MiValleDish[] {
  if (categoryId === 'destacados') {
    return MI_VALLE_MENU.filter((d) => d.featured);
  }
  return MI_VALLE_MENU.filter((d) => d.category === categoryId);
}

function getCategoryLabel(categoryId: MiValleCategoryId): string {
  return (
    MI_VALLE_CATEGORIES.find((c) => c.id === categoryId)?.label ?? 'Carta'
  );
}

export function MiValleMenuClient() {
  const [activeCategory, setActiveCategory] =
    useState<MiValleCategoryId>('destacados');

  const [storyState, setStoryState] = useState<{
    categoryId: MiValleCategoryId;
    dishes: MiValleDish[];
    index: number;
  } | null>(null);

  const featuredDishes = useMemo(() => getDishesByCategory('destacados'), []);
  const heroDish = featuredDishes[0] ?? MI_VALLE_MENU[0];

  const categoryCounts = useMemo<Record<MiValleCategoryId, number>>(
    () => ({
      destacados: featuredDishes.length,
      antojitos: MI_VALLE_MENU.filter((d) => d.category === 'antojitos').length,
      'platos-desayunos': MI_VALLE_MENU.filter(
        (d) => d.category === 'platos-desayunos'
      ).length,
      bebidas: MI_VALLE_MENU.filter((d) => d.category === 'bebidas').length,
    }),
    [featuredDishes.length]
  );

  const displayedDishes = useMemo(() => {
    if (activeCategory === 'destacados') {
      // Destacados first, then the remaining items so the whole catalog is effortless to browse
      return [
        ...featuredDishes,
        ...MI_VALLE_MENU.filter((dish) => !dish.featured),
      ];
    }
    return getDishesByCategory(activeCategory);
  }, [activeCategory, featuredDishes]);

  const openCategoryStories = useCallback(
    (categoryId: MiValleCategoryId, startIndex = 0) => {
      const list = getDishesByCategory(categoryId);
      if (list.length === 0) return;
      setStoryState({
        categoryId,
        dishes: list,
        index: Math.max(0, Math.min(startIndex, list.length - 1)),
      });
    },
    []
  );

  const openDishStory = useCallback(
    (dish: MiValleDish) => {
      const targetCategory: MiValleCategoryId =
        activeCategory === 'destacados' && dish.featured
          ? 'destacados'
          : dish.category;
      const list = getDishesByCategory(targetCategory);
      const idx = Math.max(
        0,
        list.findIndex((item) => item.id === dish.id)
      );
      setStoryState({
        categoryId: targetCategory,
        dishes: list,
        index: idx,
      });
    },
    [activeCategory]
  );

  const nextCategoryInfo = useMemo(() => {
    if (!storyState) return null;
    const order = MI_VALLE_STORY_HIGHLIGHTS.map((h) => h.id);
    const currIdx = order.indexOf(storyState.categoryId);
    const nextIdx = (currIdx + 1) % order.length;
    const nextId = order[nextIdx];
    const nextHighlight = MI_VALLE_STORY_HIGHLIGHTS[nextIdx];
    return {
      id: nextId,
      label: nextHighlight?.shortLabel ?? getCategoryLabel(nextId),
    };
  }, [storyState]);

  return (
    <div className="min-h-dvh w-full bg-[#FAF9F6] text-[#141210]">
      {/* Clean Edge-to-Edge Colombia Accent Hairline (Fluxo precision) */}
      <div aria-hidden="true" className="w-full h-[3px] mv-tricolor-bar" />

      {/* Sticky Fluxo-Style Luminous Header adapted to Mi Valle */}
      <header className="sticky top-0 z-40 bg-white/95 border-b border-stone-200/85 shadow-[0_2px_12px_rgba(20,18,16,0.04)]">
        <div className="max-w-md mx-auto px-4 py-2.5 flex items-center justify-between gap-2.5">
          {/* Brand Lockup */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#0B0B0D] border border-[#E5B53B]/70 flex items-center justify-center p-0.5 shrink-0 shadow-xs">
              <img
                src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                alt={MI_VALLE_BRAND.name}
                loading="eager"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-[15px] font-black tracking-tight text-[#141210] truncate leading-tight">
                {MI_VALLE_BRAND.name}
              </h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#9A6700] bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-200/80 uppercase tracking-wide whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D99B16] mv-live-dot" />
                  <span>Carta en Movimiento</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Action: Subtle TV 16:9 Switch */}
          <Link
            href="/demo/mi-valle/tv"
            data-testid="header-tv-link"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141210] text-white text-xs font-extrabold tracking-tight hover:bg-[#26221E] active:scale-95 transition-transform shrink-0 shadow-xs"
          >
            <Tv className="w-3.5 h-3.5 text-[#FFD200]" />
            <span>TV 16:9</span>
          </Link>
        </div>
      </header>

      {/* Main Mobile-First Content Container */}
      <main className="max-w-md mx-auto px-4 pt-4 pb-10 space-y-5">
        {/* SECTION 1: Instagram Stories Highlights by Category */}
        <section aria-label="Explora por Historias de Instagram">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#B47B09]" />
              <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-stone-600">
                Historias por categoría
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-stone-400">
              Toca un aro
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {MI_VALLE_STORY_HIGHLIGHTS.map((highlight) => {
              const count = categoryCounts[highlight.id];
              return (
                <button
                  key={highlight.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(highlight.id);
                    openCategoryStories(highlight.id, 0);
                  }}
                  data-testid={`story-ring-${highlight.id}`}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer focus:outline-none active:scale-95 transition-transform"
                >
                  <div className="relative w-[72px] h-[72px] rounded-full p-[3px] mv-story-ring shadow-[0_6px_16px_-6px_rgba(20,18,16,0.28)]">
                    <div className="w-full h-full rounded-full bg-[#FAF9F6] p-[2.5px]">
                      <div className="w-full h-full rounded-full overflow-hidden bg-stone-200">
                        <img
                          src={`/images/mi-valle/${highlight.coverImageFile}`}
                          alt={highlight.label}
                          loading="eager"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#141210] border-2 border-[#FAF9F6] text-[#FFD200] flex items-center justify-center shadow-xs"
                    >
                      <Play className="w-2.5 h-2.5 fill-current translate-x-[0.5px]" />
                    </span>
                  </div>

                  <div className="text-center leading-tight">
                    <p className="text-[11.5px] font-extrabold text-[#141210] truncate max-w-[78px]">
                      {highlight.shortLabel}
                    </p>
                    <p className="text-[10px] font-semibold text-stone-400 tabular-nums">
                      {count} {count === 1 ? 'plato' : 'platos'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: Hero Card in Motion */}
        <section aria-label="Plato estrella en movimiento">
          <button
            type="button"
            onClick={() => openCategoryStories('destacados', 0)}
            data-testid="hero-reel-trigger"
            className="relative w-full text-left rounded-[24px] overflow-hidden bg-[#141210] shadow-[0_14px_34px_-12px_rgba(20,18,16,0.38)] active:scale-[0.985] transition-transform duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B16]"
          >
            <div className="relative w-full h-[228px] overflow-hidden">
              <img
                src={`/images/mi-valle/${heroDish.imageFile}`}
                alt={heroDish.name}
                loading="eager"
                className="w-full h-full object-cover object-center mv-ken-burns-zoom brightness-[1.03] saturate-[1.08]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,11,13,0.48) 0%, rgba(11,11,13,0.14) 38%, rgba(11,11,13,0.88) 100%)',
                }}
              />

              {/* Top Pills */}
              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 border border-white/15 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFD200] mv-live-dot" />
                  <span>En movimiento</span>
                </span>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFD200] text-[#141210] text-[11px] font-black tabular-nums shadow-sm">
                  {heroDish.priceLabel}
                  {heroDish.priceUnit ? ` ${heroDish.priceUnit}` : ''}
                </span>
              </div>

              {/* Bottom Copy */}
              <div className="absolute inset-x-4 bottom-4">
                <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#F6D36B] mb-1">
                  {MI_VALLE_BRAND.tagline}
                </p>
                <h2 className="text-[22px] font-black tracking-tight text-white leading-[1.1] mb-2.5">
                  Descubre nuestra carta en Historias
                </h2>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#141210] font-extrabold text-xs shadow-md">
                    <Play className="w-3.5 h-3.5 fill-current text-[#B47B09]" />
                    <span>Ver Historias Estrella</span>
                  </span>

                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-white/90">
                    <Star className="w-3.5 h-3.5 text-[#FFD200] fill-[#FFD200]" />
                    <span>
                      {MI_VALLE_BRAND.googleRating} ({MI_VALLE_BRAND.googleReviewsCount})
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </button>
        </section>

        {/* SECTION 3: Category Filter Pills (Fluxo Style) */}
        <nav
          aria-label="Filtrar categorías de carta"
          className="sticky top-[62px] z-30 -mx-4 px-4 py-2 bg-[#FAF9F6]/95 border-b border-stone-200/70"
        >
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {MI_VALLE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  data-testid={`category-pill-${category.id}`}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer shrink-0 active:scale-95 ${
                    isActive
                      ? 'bg-[#141210] text-white shadow-xs'
                      : 'bg-white text-stone-700 border border-stone-200/90 hover:border-stone-300'
                  }`}
                >
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD200]" />
                  )}
                  <span>{category.label}</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full tabular-nums ${
                      isActive
                        ? 'bg-white/15 text-[#F6D36B]'
                        : 'bg-stone-100 text-stone-500'
                    }`}
                  >
                    {categoryCounts[category.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* SECTION 4: Fluxo 2-Column Catalog Grid */}
        <section aria-label="Platos de la categoría">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="min-w-0">
              <h3 className="text-base font-black tracking-tight text-[#141210] leading-tight">
                {activeCategory === 'destacados'
                  ? 'Carta Mi Valle'
                  : getCategoryLabel(activeCategory)}
              </h3>
              <p className="text-[11.5px] text-stone-500 mt-0.5">
                Toca cualquier plato para verlo en movimiento y opiniones
              </p>
            </div>

            <button
              type="button"
              onClick={() => openCategoryStories(activeCategory, 0)}
              data-testid="play-category-stories-btn"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200/90 text-[#9A6700] text-[11px] font-extrabold hover:bg-amber-100/80 active:scale-95 transition-transform cursor-pointer shrink-0"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Historias</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {displayedDishes.map((dish) => (
              <button
                key={dish.id}
                type="button"
                onClick={() => openDishStory(dish)}
                data-testid={`dish-card-${dish.id}`}
                className="text-left bg-white rounded-2xl border border-stone-200/85 overflow-hidden shadow-[0_4px_18px_-4px_rgba(20,18,16,0.06)] hover:shadow-[0_8px_24px_-6px_rgba(20,18,16,0.12)] active:scale-[0.985] transition-all flex flex-col justify-between cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B16]"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-stone-100">
                    <img
                      src={`/images/mi-valle/${dish.imageFile}`}
                      alt={dish.name}
                      loading="eager"
                      className={`w-full h-full object-cover object-center ${
                        dish.featured ? getMotionClass(dish.motionPreset) : ''
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(11,11,13,0.28) 0%, rgba(11,11,13,0) 45%, rgba(11,11,13,0.32) 100%)',
                      }}
                    />

                    {/* Subtle Story Play Badge */}
                    <span className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/65 text-white text-[9.5px] font-extrabold">
                      <Play className="w-2.5 h-2.5 fill-current text-[#FFD200]" />
                      <span>Historia</span>
                    </span>

                    {dish.badge && (
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-[#FFD200] text-[#141210] text-[9.5px] font-black uppercase tracking-wide shadow-xs">
                        {dish.badge}
                      </span>
                    )}
                  </div>

                  {/* Fluxo-Style Card Body */}
                  <div className="p-3 space-y-1.5">
                    <h4 className="font-extrabold text-[#141210] text-[13px] leading-snug line-clamp-2">
                      {dish.name}
                    </h4>

                    <p className="text-[11px] text-stone-500 leading-relaxed line-clamp-2">
                      {dish.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Price + Review Indicator Footer inside Card */}
                <div className="px-3 pb-3 pt-1 flex items-center justify-between gap-1.5 border-t border-stone-100 mt-1">
                  <div className="flex items-baseline gap-0.5 min-w-0">
                    <span className="font-black text-[13px] text-[#9A6700] tabular-nums truncate">
                      {dish.priceLabel}
                    </span>
                    {dish.priceUnit && (
                      <span className="text-[10px] font-bold text-stone-400">
                        {dish.priceUnit}
                      </span>
                    )}
                  </div>

                  {dish.googleReview?.isDishSpecific && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-50 border border-amber-200/80 text-[9.5px] font-extrabold text-amber-900 shrink-0">
                      <Star className="w-2.5 h-2.5 fill-[#D99B16] text-[#D99B16]" />
                      <span>5,0</span>
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 5: Redesigned Clean Fluxo Footer Card (Fixes Foto 2!) */}
        <footer
          data-testid="mivalle-footer-card"
          className="pt-2"
        >
          <div className="rounded-[26px] bg-white border border-stone-200/90 shadow-[0_10px_30px_-10px_rgba(20,18,16,0.08)] overflow-hidden">
            {/* Clean Encapsulated Header with Tricolor Micro-Pill (No Corner Clipping!) */}
            <div className="p-5 pb-4">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B0B0D] border border-[#E5B53B]/60 flex items-center justify-center p-1 shrink-0 shadow-xs">
                    <img
                      src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                      alt={MI_VALLE_BRAND.name}
                      loading="eager"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-black text-[#141210] truncate leading-tight">
                      {MI_VALLE_BRAND.name}
                    </p>
                    <p className="text-xs font-semibold text-[#9A6700] truncate mt-0.5">
                      {MI_VALLE_BRAND.instagramHandle} · {MI_VALLE_BRAND.tagline}
                    </p>
                    <div className="w-12 h-[3px] rounded-full mv-tricolor-bar mt-1.5" />
                  </div>
                </div>
              </div>

              {/* Clean Structured Venue Info Grid */}
              <div className="space-y-2 rounded-2xl bg-[#FAF9F6] border border-stone-200/75 p-3.5 text-xs text-stone-700 mb-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B47B09] shrink-0 mt-0.5" />
                  <span className="font-medium leading-snug">
                    {MI_VALLE_BRAND.address}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-stone-200/60">
                  <a
                    href={`tel:+34${MI_VALLE_BRAND.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 font-extrabold text-[#141210] hover:text-[#B47B09] tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#B47B09] shrink-0" />
                    <span>{MI_VALLE_BRAND.phone}</span>
                  </a>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-stone-200 text-[10.5px] font-extrabold text-stone-800">
                    <Star className="w-3 h-3 fill-[#D99B16] text-[#D99B16]" />
                    <span>
                      {MI_VALLE_BRAND.googleRating} ({MI_VALLE_BRAND.googleReviewsCount})
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 pt-1.5 border-t border-stone-200/60 text-stone-500">
                  <Clock className="w-3.5 h-3.5 text-[#B47B09] shrink-0" />
                  <span className="font-medium">{MI_VALLE_BRAND.hours}</span>
                </div>
              </div>

              {/* Refined Fluxo Dark Action Button -> TV 16:9 */}
              <Link
                href="/demo/mi-valle/tv"
                data-testid="footer-tv-link"
                className="w-full inline-flex items-center justify-between px-4 py-3 rounded-2xl bg-[#141210] text-white hover:bg-[#23201C] active:scale-[0.985] transition-transform shadow-sm"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-white/10 flex items-center justify-center">
                    <Tv className="w-4 h-4 text-[#FFD200]" />
                  </span>
                  <span className="text-left">
                    <span className="block text-xs font-extrabold leading-tight">
                      Abrir Pantalla Promocional TV 16:9
                    </span>
                    <span className="block text-[10.5px] text-white/65 font-medium">
                      Gira tu iPhone en horizontal para ver el modo barra
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#FFD200] shrink-0" />
              </Link>
            </div>

            {/* Official Inverted Fluxo Brand Signature Bar (White surface rule) */}
            <div className="px-5 py-3 bg-[#FAF9F6] border-t border-stone-200/80 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <img
                  src="/icon-inverted.svg"
                  alt="Fluxo"
                  loading="eager"
                  className="w-5 h-5 rounded-md border border-slate-200 bg-white p-0.5 object-contain"
                />
                <span className="text-[11px] font-extrabold text-slate-800">
                  {MI_VALLE_BRAND.demoBadge}
                </span>
              </div>
              <span className="text-[10.5px] font-semibold text-stone-400">
                Catálogo visual QR
              </span>
            </div>
          </div>
        </footer>
      </main>

      {/* Instagram Stories Player Modal */}
      {storyState && (
        <MiValleReelModal
          dishes={storyState.dishes}
          initialIndex={storyState.index}
          categoryLabel={getCategoryLabel(storyState.categoryId)}
          nextCategoryLabel={nextCategoryInfo?.label}
          onNextCategory={
            nextCategoryInfo
              ? () => openCategoryStories(nextCategoryInfo.id, 0)
              : undefined
          }
          onClose={() => setStoryState(null)}
        />
      )}
    </div>
  );
}
