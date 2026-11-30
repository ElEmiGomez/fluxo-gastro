'use client';

import React from 'react';
import { MI_VALLE_BRAND } from '@/data/mi-valle-demo';

export interface TvCategoryIntroProps {
  visible: boolean;
  categoryTitle: string;
  categorySubtitle: string;
}

/**
 * Full-screen 2.0s category separator bumper between TV categories.
 * Uses a clean 550ms GPU opacity transition in/out so there is zero flicker,
 * zero abrupt unmount flash, and zero overlapping text across transitions.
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
      className={`pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center overflow-hidden transition-opacity ease-in-out will-change-[opacity] ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transitionDuration: '550ms' }}
    >
      {/* Warm luminous alabaster surface with subtle venue texture */}
      <div className="absolute inset-0 mv-tv-panel-bg">
        <img
          src="/images/mi-valle/local-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="eager"
          className="w-full h-full object-cover object-center opacity-[0.14] saturate-[0.85]"
        />
        <div className="absolute inset-0 mv-editorial-depth-bg" />
      </div>

      {/* Top & bottom Mi Valle Colombia tricolor accent stripes */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 z-10 mv-tricolor-bar"
        style={{ height: 'calc(8 * var(--tv-u))' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 z-10 mv-tricolor-bar"
        style={{ height: 'calc(8 * var(--tv-u))' }}
      />

      {/* Centered Mi Valle heart logo medallion + category title & subtitle */}
      <div
        className={`relative z-10 flex flex-col items-center text-center px-8 transition-transform ease-out will-change-transform ${
          visible ? 'scale-100' : 'scale-[0.96]'
        }`}
        style={{ transitionDuration: '550ms' }}
      >
        <div className="mv-tv-intro-logo rounded-full bg-[#0B0B0D] border-solid border-[#E5B53B] shadow-[0_28px_80px_rgba(20,18,16,0.30)] flex items-center justify-center shrink-0">
          <img
            src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
            alt={MI_VALLE_BRAND.name}
            loading="eager"
            className="w-full h-full object-contain"
          />
        </div>

        <p className="mv-tv-intro-kicker font-extrabold uppercase text-[#9A6700]">
          {MI_VALLE_BRAND.name}
        </p>

        <h2 className="mv-tv-intro-title font-black text-[#141210] text-balance">
          {categoryTitle}
        </h2>

        <p className="mv-tv-intro-subtitle font-semibold text-stone-600 text-balance">
          {categorySubtitle}
        </p>
      </div>
    </div>
  );
}
