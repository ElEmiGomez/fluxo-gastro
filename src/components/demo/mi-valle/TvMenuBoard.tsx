'use client';

import React from 'react';
import {
  formatMiVallePrice,
  MI_VALLE_BRAND,
  type MiValleDish,
  type MiValleTvStoryCategory,
} from '@/data/mi-valle-demo';

export interface TvMenuBoardProps {
  visible: boolean;
  category: MiValleTvStoryCategory;
  dishes: MiValleDish[];
}

interface TropicalFlavorItem {
  name: string;
  note: string;
  accentColor: string;
}

const TROPICAL_FLAVORS: TropicalFlavorItem[] = [
  { name: 'Mora', note: 'Intensa y natural', accentColor: '#9F1239' },
  { name: 'Lulo', note: 'Clásico colombiano', accentColor: '#D97706' },
  { name: 'Maracuyá', note: 'Cítrica y refrescante', accentColor: '#CA8A04' },
  { name: 'Guanábana', note: 'Cremosa y suave', accentColor: '#15803D' },
  { name: 'Fresa', note: 'Batida al momento', accentColor: '#DC2626' },
  { name: 'Mango', note: 'Pulpa tropical fría', accentColor: '#EA580C' },
];

function getBoardHeaderKicker(categoryId: string): string {
  switch (categoryId) {
    case 'tv-cat-antojitos':
      return 'RECIÉN HECHOS EN BARRA';
    case 'tv-cat-compartir':
      return 'PARA PICAR Y COMPARTIR';
    case 'tv-cat-desayunos-almuerzos':
      return 'COCINA CASERA DEL DÍA';
    case 'tv-cat-bebidas':
      return 'FRUTA TROPICAL AL INSTANTE';
    default:
      return 'NUESTRA CARTA';
  }
}

function getSidebarTitleSize(title: string): string {
  if (title.length >= 20) return 'text-[60px]';
  if (title.length >= 14) return 'text-[70px]';
  return 'text-[82px]';
}

/**
 * Full-bleed 1920x1080 Category Menu Board broadcast slide (7.5s) shown after the
 * final Spotlight dish of each category. Inspired by modern multi-panel restaurant
 * menu boards: obsidian brand spine on the left + golden divider + high-legibility
 * editorial menu board on the right (readable at 2-4 meters).
 */
export function TvMenuBoard({ visible, category, dishes }: TvMenuBoardProps) {
  const isDrinksBoard =
    category.id === 'tv-cat-bebidas' && dishes.length === 1;
  const drinkHero = isDrinksBoard ? dishes[0] : null;
  const isTwoItemLayout = dishes.length === 2;

  return (
    <section
      data-testid="tv-menu-board"
      data-visible={visible ? 'true' : 'false'}
      data-category-id={category.id}
      aria-hidden={!visible}
      className={`pointer-events-none absolute inset-0 z-30 flex w-[1920px] h-[1080px] overflow-hidden transition-opacity ease-in-out will-change-[opacity] ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transitionDuration: '600ms' }}
    >
      {/* Top 8px Colombian Tricolor Broadcast Hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[8px] z-20 mv-tricolor-bar"
      />

      {/* LEFT BRAND SPINE (540x1080): Deep Obsidian + Gold Identity */}
      <aside className="relative w-[540px] h-[1080px] shrink-0 bg-[#0C0C0F] text-[#FAF9F6] px-[64px] pt-[76px] pb-[64px] flex flex-col justify-between overflow-hidden">
        {/* Subtle warm golden studio spotlight glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 52% at 15% 12%, rgba(245,184,0,0.16) 0%, rgba(12,12,15,0) 70%)',
          }}
        />

        {/* Oversized hollow outline brand watermark cleanly above bottom origin */}
        <p
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-[152px] -left-[12px] text-[138px] font-black uppercase leading-[0.86] tracking-[-0.04em] mv-tv-watermark-dark whitespace-nowrap opacity-80"
        >
          MI VALLE
        </p>

        {/* Top: Logo Medallion + Brand Label */}
        <div className="relative z-10 flex items-center gap-[22px]">
          <div className="w-[104px] h-[104px] rounded-full bg-[#0C0C0F] border-[4px] border-[#F5B800] p-[6px] shadow-[0_18px_46px_rgba(0,0,0,0.65)] flex items-center justify-center shrink-0">
            <img
              src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
              alt={MI_VALLE_BRAND.name}
              loading="eager"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="text-[20px] font-black uppercase tracking-[0.22em] text-[#F5B800] leading-tight">
              {MI_VALLE_BRAND.shortName}
            </p>
            <p className="text-[18px] font-semibold text-white/60 mt-[4px] leading-tight">
              Café Bar
            </p>
          </div>
        </div>

        {/* Center: Category Display Title & Subtitle */}
        <div className="relative z-10 my-auto py-[32px]">
          <span className="inline-flex items-center px-[22px] py-[9px] rounded-full bg-[#F5B800] text-[#0C0C0F] text-[18px] font-black uppercase tracking-[0.22em]">
            CARTA EN BARRA
          </span>

          <h2
            data-testid="tv-board-category-title"
            className={`${getSidebarTitleSize(category.title)} font-black uppercase tracking-[-0.03em] leading-[0.98] text-[#FAF9F6] mt-[28px] text-balance`}
          >
            {category.title}
          </h2>

          <div className="w-[96px] h-[8px] rounded-full bg-[#F5B800] mt-[30px]" />

          <p className="text-[29px] font-medium text-[#CFC9BF] leading-[1.35] mt-[26px] text-pretty">
            {category.subtitle}
          </p>
        </div>

        {/* Bottom: Clean Origin Lockup */}
        <div className="relative z-10 flex flex-col gap-[16px]">
          <div className="w-[96px] h-[7px] rounded-full mv-tricolor-bar" />
          <p className="text-[19px] font-bold uppercase tracking-[0.2em] text-white/50">
            {MI_VALLE_BRAND.city}
          </p>
        </div>
      </aside>

      {/* VERTICAL GOLDEN BROADCAST DIVIDER (10x1080) */}
      <div
        aria-hidden="true"
        className="w-[10px] h-[1080px] shrink-0"
        style={{
          background:
            'linear-gradient(180deg, #FFD200 0%, #F5B800 55%, #D49500 100%)',
        }}
      />

      {/* RIGHT LUMINOUS MENU BOARD (1370x1080) */}
      <div className="relative w-[1370px] h-[1080px] shrink-0 bg-[#FAF9F6] text-[#111114] px-[80px] pt-[68px] pb-[56px] flex flex-col justify-between overflow-hidden">
        {/* Top Board Header Row */}
        <div className="flex items-center justify-between gap-[24px] pb-[24px] border-b-[2px] border-stone-200/90 shrink-0">
          <p className="text-[22px] font-black uppercase tracking-[0.22em] text-[#9A6700]">
            {getBoardHeaderKicker(category.id)}
          </p>
          <p className="text-[20px] font-extrabold uppercase tracking-[0.16em] text-stone-500 tabular-nums">
            {isDrinksBoard
              ? '6 SABORES TROPICALES'
              : `${dishes.length} ${dishes.length === 1 ? 'ESPECIALIDAD' : 'ESPECIALIDADES'}`}
          </p>
        </div>

        {/* Center Board Body */}
        {isDrinksBoard && drinkHero ? (
          <div
            key={`drinks-board-${visible ? 'on' : 'off'}`}
            className="flex-1 min-h-0 flex flex-col justify-center py-[28px]"
          >
            {/* Hero Cold Tropical Glass + Copy */}
            <div className="mv-tv-board-row flex items-center gap-[48px]">
              <div className="w-[310px] h-[310px] rounded-[32px] overflow-hidden border-[4px] border-white shadow-[0_24px_56px_-18px_rgba(12,12,15,0.28)] shrink-0 bg-[#0C0C0F]">
                <img
                  src={drinkHero.media.posterUrl}
                  alt={drinkHero.name}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="flex-1 min-w-0">
                <span className="inline-flex items-center px-[24px] py-[10px] rounded-full bg-[#111114] text-[#FFD200] text-[19px] font-black uppercase tracking-[0.18em]">
                  EN LECHE CREMOSA O EN AGUA FRÍA
                </span>

                <h3 className="text-[64px] font-black tracking-[-0.03em] leading-[1.02] text-[#111114] mt-[22px] text-balance">
                  {drinkHero.name}
                </h3>

                <p className="text-[30px] font-medium text-[#524D46] leading-[1.35] mt-[18px] text-pretty">
                  {drinkHero.tvDescription}
                </p>
              </div>
            </div>

            {/* 6 Real Tropical Flavors Grid (Zero invented prices) */}
            <div className="mt-[46px]">
              <p className="text-[19px] font-black uppercase tracking-[0.22em] text-stone-500 mb-[20px]">
                ELIGE TU FRUTA TROPICAL
              </p>

              <div className="grid grid-cols-3 gap-[22px]">
                {TROPICAL_FLAVORS.map((flavor, idx) => (
                  <div
                    key={flavor.name}
                    data-testid={`tv-flavor-${flavor.name.toLowerCase()}`}
                    className="mv-tv-board-row bg-white rounded-[24px] border-[2px] border-stone-200/90 px-[28px] py-[24px] shadow-[0_14px_32px_-16px_rgba(12,12,15,0.14)] flex items-center gap-[20px]"
                    style={{ animationDelay: `${(idx + 1) * 65}ms` }}
                  >
                    <span
                      aria-hidden="true"
                      className="w-[20px] h-[64px] rounded-full shrink-0"
                      style={{ backgroundColor: flavor.accentColor }}
                    />
                    <div className="min-w-0">
                      <p className="text-[34px] font-black tracking-[-0.02em] text-[#111114] leading-tight">
                        {flavor.name}
                      </p>
                      <p className="text-[21px] font-semibold text-stone-500 mt-[4px] leading-tight">
                        {flavor.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            key={`dishes-board-${category.id}-${visible ? 'on' : 'off'}`}
            className={`flex-1 min-h-0 flex flex-col justify-center ${
              isTwoItemLayout ? 'gap-[52px]' : 'gap-[32px]'
            } py-[24px]`}
          >
            {dishes.map((dish, idx) => {
              const formattedPrice = formatMiVallePrice(
                dish.price,
                dish.pricePrefix
              );
              const hasPrice = dish.price !== null && formattedPrice !== null;

              return (
                <article
                  key={dish.id}
                  data-testid={`tv-board-row-${dish.id}`}
                  className={`mv-tv-board-row flex items-center gap-[36px] bg-white rounded-[30px] border-[2px] border-stone-200/85 shadow-[0_18px_42px_-20px_rgba(12,12,15,0.15)] ${
                    isTwoItemLayout ? 'p-[28px]' : 'p-[20px] pr-[30px]'
                  }`}
                  style={{ animationDelay: `${idx * 85}ms` }}
                >
                  {/* Crisp Square Food Photo (Uncropped 1:1) */}
                  <div
                    className={`${
                      isTwoItemLayout
                        ? 'w-[244px] h-[244px] rounded-[24px]'
                        : 'w-[196px] h-[196px] rounded-[22px]'
                    } overflow-hidden shrink-0 bg-[#0C0C0F] shadow-[0_14px_30px_-14px_rgba(12,12,15,0.32)]`}
                  >
                    <img
                      src={dish.media.posterUrl}
                      alt={dish.name}
                      loading="eager"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Dish Title, Optional Featured Stamp, Clean Description */}
                  <div className="flex-1 min-w-0">
                    {dish.isFeatured && (
                      <span className="inline-flex items-center gap-[8px] px-[18px] py-[6px] rounded-full bg-[#CE1126] text-white text-[16px] font-black uppercase tracking-[0.16em] mb-[12px]">
                        <span aria-hidden="true" className="text-[#FFD200]">
                          ★
                        </span>
                        <span>RECOMENDADO</span>
                      </span>
                    )}

                    <div className="flex items-baseline gap-[18px]">
                      <h3
                        className={`${
                          isTwoItemLayout ? 'text-[46px]' : 'text-[41px]'
                        } font-black tracking-[-0.025em] text-[#111114] leading-[1.06] shrink-0 max-w-full`}
                      >
                        {dish.name}
                      </h3>

                      {hasPrice && (
                        <span
                          aria-hidden="true"
                          className="flex-1 min-w-[32px] border-b-[3px] border-dotted border-stone-300 translate-y-[-6px]"
                        />
                      )}
                    </div>

                    <p
                      className={`${
                        isTwoItemLayout ? 'text-[28px]' : 'text-[25px]'
                      } font-medium text-[#524D46] leading-[1.34] mt-[12px] text-pretty`}
                    >
                      {dish.tvDescription}
                    </p>
                  </div>

                  {/* Price Seal — STRICTLY omitted when dish.price === null */}
                  {hasPrice && (
                    <div
                      data-testid={`tv-board-price-${dish.id}`}
                      className="shrink-0 inline-flex items-baseline gap-[8px] px-[30px] py-[18px] rounded-[22px] bg-[#111114] text-[#FFD200] shadow-[0_16px_36px_-14px_rgba(12,12,15,0.36)]"
                    >
                      <span className="text-[44px] font-black tabular-nums tracking-[-0.02em] leading-none whitespace-nowrap">
                        {formattedPrice}
                      </span>
                      {dish.unitLabel && (
                        <span className="text-[21px] font-bold text-[#F6D36B] whitespace-nowrap">
                          {dish.unitLabel}
                        </span>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Signature Footer (Zero B2B/promo text) */}
        <div className="pt-[20px] border-t-[2px] border-stone-200/80 flex items-center justify-between shrink-0">
          <p className="text-[20px] font-extrabold uppercase tracking-[0.18em] text-stone-500">
            {MI_VALLE_BRAND.name} · {MI_VALLE_BRAND.tagline}
          </p>
          <span className="w-[56px] h-[6px] rounded-full bg-[#F5B800]" />
        </div>
      </div>
    </section>
  );
}
