'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  Play,
  Sparkles,
  Tv,
} from 'lucide-react';
import {
  MI_VALLE_BRAND,
  MI_VALLE_CATEGORIES,
  MI_VALLE_MENU,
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

function getCategoryShortName(category: MiValleDish['category']): string {
  return (
    MI_VALLE_CATEGORIES.find((cat) => cat.id === category)?.label ?? 'Carta'
  );
}

export function MiValleMenuClient() {
  const [activeCategory, setActiveCategory] =
    useState<MiValleCategoryId>('destacados');
  const [reelState, setReelState] = useState<{
    dishes: MiValleDish[];
    index: number;
  } | null>(null);

  const featuredDishes = useMemo(
    () => MI_VALLE_MENU.filter((dish) => dish.featured),
    []
  );

  const otherDishes = useMemo(
    () => MI_VALLE_MENU.filter((dish) => !dish.featured),
    []
  );

  const allOrderedDishes = useMemo(
    () => [...featuredDishes, ...otherDishes],
    [featuredDishes, otherDishes]
  );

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

  const filteredCategoryDishes = useMemo(() => {
    if (activeCategory === 'destacados') return featuredDishes;
    return MI_VALLE_MENU.filter((dish) => dish.category === activeCategory);
  }, [activeCategory, featuredDishes]);

  const openReel = (dishes: MiValleDish[], index: number) => {
    setReelState({ dishes, index });
  };

  const renderDishCard = (
    dish: MiValleDish,
    reelDishes: MiValleDish[],
    reelIndex: number,
    animatePhoto: boolean
  ) => {
    return (
      <button
        key={dish.id}
        type="button"
        onClick={() => openReel(reelDishes, reelIndex)}
        data-testid={`dish-card-${dish.id}`}
        className="w-full text-left rounded-[22px] overflow-hidden bg-[#141418] border border-white/10 hover:border-[#E5B53B]/45 active:scale-[0.985] transition-transform duration-150 shadow-[0_10px_30px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B53B]"
      >
        {/* Appetizing Dish Photo */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#1C1C22]">
          <img
            src={`/images/mi-valle/${dish.imageFile}`}
            alt={dish.name}
            loading="eager"
            className={`w-full h-full object-cover object-center brightness-[1.03] saturate-[1.07] ${
              animatePhoto ? getMotionClass(dish.motionPreset) : ''
            }`}
          />

          {/* Subtle Editorial Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,11,13,0.42) 0%, rgba(11,11,13,0.02) 42%, rgba(11,11,13,0.68) 100%)',
            }}
          />

          {/* Top Overlays: Dish Badge + Reel Chip */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            {dish.badge ? (
              <span className="rounded-full bg-[#0B0B0D]/80 border border-[#E5B53B]/50 px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-[#F6D36B]">
                {dish.badge}
              </span>
            ) : (
              <span className="rounded-full bg-[#0B0B0D]/75 border border-white/15 px-2.5 py-1 text-[10.5px] font-semibold text-[#D4CEC6]">
                {getCategoryShortName(dish.category)}
              </span>
            )}

            <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0B0D]/80 border border-white/20 px-2.5 py-1 text-[11px] font-bold text-[#FAF7F2]">
              <Play className="w-3 h-3 fill-current text-[#F6D36B]" />
              Reel
            </span>
          </div>
        </div>

        {/* Dish Details */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[18px] font-extrabold leading-snug tracking-tight text-[#FAF7F2]">
              {dish.name}
            </h3>
            <div className="shrink-0 text-right">
              <span className="text-[18px] font-black leading-none tabular-nums text-[#F6D36B] whitespace-nowrap">
                {dish.priceLabel}
              </span>
              {dish.priceUnit && (
                <span className="ml-1 text-[12px] font-bold text-[#E5B53B]">
                  {dish.priceUnit}
                </span>
              )}
            </div>
          </div>

          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#C7C0B8] line-clamp-2">
            {dish.shortDescription}
          </p>

          {dish.priceNote && (
            <p className="mt-2.5 rounded-xl bg-[#1C1C22] border border-[#E5B53B]/20 px-3 py-1.5 text-[11.5px] font-medium text-[#E5B53B]">
              {dish.priceNote}
            </p>
          )}

          {dish.allergens.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {dish.allergens.map((allergen) => (
                <span
                  key={allergen}
                  className="rounded-full bg-[#1C1C22] border border-white/10 px-2.5 py-0.5 text-[10.5px] font-medium text-[#B5AEA6]"
                >
                  {allergen}
                </span>
              ))}
            </div>
          )}
        </div>
      </button>
    );
  };

  return (
    <div className="min-h-dvh bg-[#0B0B0D] text-[#FAF7F2]">
      {/* Sticky Top Header (zero backdrop-blur for 60fps iPhone Safari) */}
      <header className="sticky top-0 z-30 bg-[#0B0B0D]/95 border-b border-white/10">
        {/* Subtle Colombia Tricolor Accent Strip */}
        <div className="h-[3px] w-full mv-tricolor-strip" />

        <div className="max-w-[520px] mx-auto px-4 pt-2.5 pb-2.5">
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                alt={MI_VALLE_BRAND.name}
                loading="eager"
                className="w-11 h-11 object-contain shrink-0 drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)]"
              />
              <div className="min-w-0">
                <h1 className="text-[16px] font-black tracking-tight text-[#FAF7F2] leading-tight truncate">
                  {MI_VALLE_BRAND.name}
                </h1>
                <p className="text-[11px] font-medium text-[#B5AEA6] leading-tight truncate mt-0.5">
                  {MI_VALLE_BRAND.tagline}
                </p>
              </div>
            </div>

            <Link
              href="/demo/mi-valle/tv"
              data-testid="header-tv-link"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#1C1C22] border border-[#E5B53B]/50 px-3 py-1.5 text-[11.5px] font-extrabold text-[#F6D36B] hover:bg-[#E5B53B] hover:text-[#0B0B0D] transition-colors active:scale-95"
            >
              <Tv className="w-3.5 h-3.5" />
              TV 16:9
            </Link>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141418] border border-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#E5B53B]">
              <Sparkles className="w-3 h-3" />
              {MI_VALLE_BRAND.demoBadge}
            </span>
            <span className="text-[10.5px] font-medium text-[#9A938B] truncate">
              {MI_VALLE_BRAND.city}
            </span>
          </div>
        </div>
      </header>

      {/* Main Mobile-First Catalog Container */}
      <main className="max-w-[520px] mx-auto px-4 pt-4 pb-[max(32px,env(safe-area-inset-bottom))]">
        {/* Hero en Movimiento */}
        <section aria-label="Plato estrella en movimiento">
          <button
            type="button"
            onClick={() => openReel(allOrderedDishes, 0)}
            data-testid="hero-reel-trigger"
            aria-label="Abrir carta en movimiento en modo Reel"
            className="relative block w-full h-[320px] sm:h-[348px] rounded-[24px] overflow-hidden border border-[#E5B53B]/35 bg-[#141418] text-left shadow-[0_20px_54px_rgba(0,0,0,0.62)] active:scale-[0.99] transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B53B]"
          >
            <img
              src={`/images/mi-valle/${heroDish.imageFile}`}
              alt={heroDish.name}
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover object-center mv-ken-burns-zoom brightness-[1.04] saturate-[1.08]"
            />

            {/* Warm Cinema Vignette Gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(11,11,13,0.72) 0%, rgba(11,11,13,0.14) 38%, rgba(11,11,13,0.62) 68%, rgba(11,11,13,0.96) 100%)',
              }}
            />

            {/* Top Hero Pills */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0D]/80 border border-white/15 px-3 py-1 text-[10.5px] font-extrabold tracking-[0.12em] uppercase text-[#FAF7F2]">
                <span className="w-2 h-2 rounded-full bg-[#E5B53B] mv-live-dot" />
                EN MOVIMIENTO
              </span>

              <span className="rounded-full bg-[#E5B53B] px-3 py-1 text-[12px] font-black tabular-nums text-[#0B0B0D] shadow-md">
                {heroDish.priceLabel}
                {heroDish.priceUnit ? ` ${heroDish.priceUnit}` : ''}
              </span>
            </div>

            {/* Bottom Hero Typography & Reel CTA */}
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-[10.5px] font-extrabold tracking-[0.14em] uppercase text-[#F6D36B]">
                {heroDish.name} · Recién hechas
              </p>
              <h2 className="mt-1 text-[26px] sm:text-[29px] font-black leading-[1.08] tracking-tight text-[#FAF7F2]">
                Sabor colombiano en movimiento
              </h2>
              <p className="mt-1 text-[12.5px] leading-snug text-[#DFD9D1] line-clamp-2">
                Explora nuestros platos reales a pantalla completa tocando
                cualquier tarjeta.
              </p>

              <div className="mt-3.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] px-3.5 py-2 text-[12px] font-extrabold text-[#0B0B0D] shadow-md">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Abrir vista Reel
                </span>
                <span className="text-[11px] font-semibold text-[#D4CEC6] tabular-nums">
                  {MI_VALLE_MENU.length} platos reales
                </span>
              </div>
            </div>
          </button>
        </section>

        {/* Category Pills */}
        <nav
          aria-label="Categorías de la carta"
          className="mt-5 -mx-4 px-4 overflow-x-auto no-scrollbar"
        >
          <div className="flex items-center gap-2 py-1 w-max">
            {MI_VALLE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const count = categoryCounts[category.id];
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  data-testid={`category-pill-${category.id}`}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] transition-colors active:scale-95 ${
                    isActive
                      ? 'bg-[#E5B53B] text-[#0B0B0D] font-extrabold shadow-[0_6px_18px_rgba(229,181,59,0.28)]'
                      : 'bg-[#141418] text-[#D4CEC6] border border-white/10 font-semibold hover:border-[#E5B53B]/45'
                  }`}
                >
                  <span>{category.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10.5px] leading-none tabular-nums ${
                      isActive
                        ? 'bg-[#0B0B0D]/15 text-[#0B0B0D] font-black'
                        : 'bg-white/10 text-[#B5AEA6]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Menu Sections */}
        {activeCategory === 'destacados' ? (
          <>
            {/* Featured Animated Dishes */}
            <section className="mt-5" aria-label="Platos destacados">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-[17px] font-extrabold tracking-tight text-[#FAF7F2]">
                    Destacados en movimiento
                  </h2>
                  <p className="text-[12px] text-[#B5AEA6]">
                    Los favoritos de Mi Valle · toca para ver en vertical
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#1C1C22] border border-[#E5B53B]/35 px-2.5 py-1 text-[10.5px] font-bold tabular-nums text-[#F6D36B]">
                  {featuredDishes.length} platos
                </span>
              </div>

              <div className="space-y-4">
                {featuredDishes.map((dish, idx) =>
                  renderDishCard(dish, allOrderedDishes, idx, true)
                )}
              </div>
            </section>

            {/* Full Catalog Discovery Section */}
            <section className="mt-8" aria-label="Toda la carta">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-[17px] font-extrabold tracking-tight text-[#FAF7F2]">
                    Toda la carta
                  </h2>
                  <p className="text-[12px] text-[#B5AEA6]">
                    Antojitos, platos caseros y jugos naturales
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#141418] border border-white/10 px-2.5 py-1 text-[10.5px] font-semibold tabular-nums text-[#B5AEA6]">
                  +{otherDishes.length} más
                </span>
              </div>

              <div className="space-y-4">
                {otherDishes.map((dish, idx) =>
                  renderDishCard(
                    dish,
                    allOrderedDishes,
                    featuredDishes.length + idx,
                    false
                  )
                )}
              </div>
            </section>
          </>
        ) : (
          <section
            className="mt-5"
            aria-label={
              MI_VALLE_CATEGORIES.find((c) => c.id === activeCategory)?.label ??
              'Categoría'
            }
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-[17px] font-extrabold tracking-tight text-[#FAF7F2]">
                {
                  MI_VALLE_CATEGORIES.find((c) => c.id === activeCategory)
                    ?.label
                }
              </h2>
              <span className="shrink-0 rounded-full bg-[#141418] border border-white/10 px-2.5 py-1 text-[10.5px] font-semibold tabular-nums text-[#B5AEA6]">
                {filteredCategoryDishes.length}{' '}
                {filteredCategoryDishes.length === 1 ? 'plato' : 'platos'}
              </span>
            </div>

            <div className="space-y-4">
              {filteredCategoryDishes.map((dish, idx) =>
                renderDishCard(
                  dish,
                  filteredCategoryDishes,
                  idx,
                  dish.featured
                )
              )}
            </div>
          </section>
        )}

        {/* Clean Local Footer */}
        <footer className="mt-9 rounded-[24px] bg-[#141418] border border-white/10 overflow-hidden">
          <div className="h-[3px] w-full mv-tricolor-strip" />

          <div className="p-5">
            <div className="flex items-center gap-3">
              <img
                src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                alt={MI_VALLE_BRAND.name}
                loading="eager"
                className="w-12 h-12 object-contain shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[16px] font-black tracking-tight text-[#FAF7F2]">
                  {MI_VALLE_BRAND.name}
                </p>
                <p className="text-[12px] font-medium text-[#E5B53B]">
                  {MI_VALLE_BRAND.instagramHandle} · {MI_VALLE_BRAND.tagline}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-[13px] text-[#D4CEC6]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E5B53B] shrink-0 mt-0.5" />
                <span>{MI_VALLE_BRAND.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E5B53B] shrink-0" />
                <a
                  href={`tel:${MI_VALLE_BRAND.phone.replace(/\s+/g, '')}`}
                  className="font-semibold text-[#FAF7F2] hover:text-[#F6D36B] tabular-nums"
                >
                  {MI_VALLE_BRAND.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#E5B53B] shrink-0" />
                <span>{MI_VALLE_BRAND.hours}</span>
              </div>
            </div>

            <Link
              href="/demo/mi-valle/tv"
              data-testid="footer-tv-link"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#E5B53B] px-4 py-3 text-[13.5px] font-black text-[#0B0B0D] hover:bg-[#F6D36B] transition-colors active:scale-[0.98]"
            >
              <Tv className="w-4 h-4" />
              Ver Pantalla Promocional TV 16:9
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] text-[#9A938B]">
              <span className="font-semibold text-[#E5B53B]">
                {MI_VALLE_BRAND.demoBadge}
              </span>
              <span>Catálogo visual interactivo</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Vertical Reel / Stories Fullscreen Detail Modal */}
      {reelState && (
        <MiValleReelModal
          dishes={reelState.dishes}
          initialIndex={reelState.index}
          onClose={() => setReelState(null)}
        />
      )}
    </div>
  );
}
