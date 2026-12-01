'use client';

import React from 'react';
import { MI_VALLE_BRAND } from '@/data/mi-valle-demo';

export interface TvCategoryIntroProps {
  visible: boolean;
  categoryTitle: string;
  categorySubtitle: string;
}

function getWipeTitleSize(title: string): string {
  if (title.length >= 20) return 'text-[92px]';
  if (title.length >= 14) return 'text-[104px]';
  return 'text-[116px]';
}

/**
 * Full-screen 1.6s golden kinetic category wipe between TV categories
 * (1100ms hold + 500ms smooth GPU opacity/scale fade).
 * Inspired by bold commercial yellow signage interstitials: vibrant Colombia Gold
 * backdrop, oversized hollow outline watermark, centered Mi Valle heart medallion,
 * massive black uppercase title, and tricolor broadcast stripes.
 */
export function TvCategoryIntro({
  visible,
  categoryTitle,
  categorySubtitle,
}: TvCategoryIntroProps) {
  return (
    <div
      data-testid="tv-category-intro"
      data-visible={visible ? 'true' : 'false'}
      aria-hidden={!visible}
      className={`pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-[#F5B800] text-[#0C0C0F] transition-opacity ease-in-out will-change-[opacity] ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transitionDuration: '500ms' }}
    >
      {/* Subtle diagonal kinetic graphic sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(75% 65% at 50% 42%, rgba(255,232,122,0.55) 0%, rgba(245,184,0,0) 68%)',
        }}
      />

      {/* Oversized hollow outline broadcast watermark rows */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-between py-[54px] overflow-hidden"
      >
        <p className="text-[192px] font-black uppercase leading-[0.82] tracking-[-0.035em] mv-tv-watermark-gold whitespace-nowrap">
          MI VALLE · CAFÉ BAR
        </p>
        <p className="text-[192px] font-black uppercase leading-[0.82] tracking-[-0.035em] mv-tv-watermark-gold whitespace-nowrap">
          COLOMBIA EN SANTIAGO
        </p>
      </div>

      {/* Top & bottom bold 14px Colombia tricolor broadcast stripes */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[14px] z-20 mv-tricolor-bar"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-[14px] z-20 mv-tricolor-bar"
      />

      {/* Centered kinetic medallion + giant uppercase category title */}
      <div
        className={`relative z-10 flex flex-col items-center text-center px-[96px] transition-transform ease-out will-change-transform ${
          visible ? 'scale-100 translate-y-0' : 'scale-[0.95] translate-y-[18px]'
        }`}
        style={{ transitionDuration: '500ms' }}
      >
        <div className="w-[228px] h-[228px] rounded-full bg-[#0C0C0F] border-[8px] border-[#FAF9F6] p-[14px] shadow-[0_32px_90px_rgba(12,12,15,0.34)] flex items-center justify-center shrink-0">
          <img
            src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
            alt={MI_VALLE_BRAND.name}
            loading="eager"
            className="w-full h-full object-contain"
          />
        </div>

        <span className="mt-[38px] inline-flex items-center px-[34px] py-[11px] rounded-full bg-[#0C0C0F] text-[#FFD200] text-[22px] font-black uppercase tracking-[0.26em] shadow-[0_14px_32px_rgba(12,12,15,0.25)]">
          {MI_VALLE_BRAND.name}
        </span>

        <h2
          data-testid="tv-bumper-title"
          className={`mt-[28px] ${getWipeTitleSize(categoryTitle)} font-black uppercase tracking-[-0.035em] leading-[0.98] text-[#0C0C0F] text-balance max-w-[1620px]`}
        >
          {categoryTitle}
        </h2>

        <p className="mt-[22px] text-[34px] font-bold text-[#0C0C0F]/80 leading-[1.3] text-balance max-w-[1260px]">
          {categorySubtitle}
        </p>
      </div>
    </div>
  );
}
