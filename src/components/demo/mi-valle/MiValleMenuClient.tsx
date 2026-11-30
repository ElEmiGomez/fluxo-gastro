'use client';

import React, { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import { Instagram, Play, Tv } from 'lucide-react';
import {
  MI_VALLE_BRAND,
  MI_VALLE_CATEGORY_TILES,
  MI_VALLE_MENU,
  type MiValleCategoryTile,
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

export function MiValleMenuClient() {
  const [activeTileIndex, setActiveTileIndex] = useState<number | null>(null);

  const dishesById = useMemo(() => {
    const map = new Map<string, MiValleDish>();
    for (const dish of MI_VALLE_MENU) {
      map.set(dish.id, dish);
    }
    return map;
  }, []);

  const getDishesForTile = useCallback(
    (tile: MiValleCategoryTile): MiValleDish[] => {
      return tile.dishIds
        .map((id) => dishesById.get(id))
        .filter((d): d is MiValleDish => Boolean(d));
    },
    [dishesById]
  );

  const activeTile =
    activeTileIndex !== null
      ? MI_VALLE_CATEGORY_TILES[activeTileIndex] ?? null
      : null;

  const activeDishes = useMemo(() => {
    if (!activeTile) return [];
    return getDishesForTile(activeTile);
  }, [activeTile, getDishesForTile]);

  const nextTileIndex =
    activeTileIndex !== null
      ? (activeTileIndex + 1) % MI_VALLE_CATEGORY_TILES.length
      : null;

  const nextTile =
    nextTileIndex !== null
      ? MI_VALLE_CATEGORY_TILES[nextTileIndex] ?? null
      : null;

  return (
    <div className="min-h-dvh w-full bg-[#FAF9F6] text-[#141210] flex flex-col">
      {/* Subtle 3px Colombia Accent Top Hairline */}
      <div aria-hidden="true" className="w-full h-[3px] mv-tricolor-bar" />

      {/* Minimal Fluxo-Style Venue Title Header */}
      <header className="w-full max-w-md mx-auto px-5 pt-6 pb-4 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#0B0B0D] border-2 border-[#E5B53B]/75 p-1 shadow-[0_8px_24px_-8px_rgba(20,18,16,0.28)] mb-3">
          <img
            src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
            alt={MI_VALLE_BRAND.name}
            loading="eager"
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="text-[24px] font-black tracking-tight text-[#141210] leading-tight">
          {MI_VALLE_BRAND.name}
        </h1>
        <p className="text-[13px] font-medium text-stone-500 mt-1">
          Elige una categoría para ver nuestros platos en movimiento
        </p>
      </header>

      {/* Main Content: Strictly 6 Clean Visual Category Rectangles */}
      <main className="flex-1 w-full max-w-md mx-auto px-4 pb-8">
        <section
          aria-label="Categorías de la carta"
          className="grid grid-cols-2 gap-3.5"
        >
          {MI_VALLE_CATEGORY_TILES.map((tile, idx) => {
            const tileDishes = getDishesForTile(tile);
            const count = tileDishes.length;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => setActiveTileIndex(idx)}
                data-testid={`category-tile-${tile.id}`}
                className="group relative w-full aspect-[4/5] text-left rounded-[22px] overflow-hidden bg-[#141210] border border-stone-200/80 shadow-[0_10px_28px_-10px_rgba(20,18,16,0.22)] active:scale-[0.975] transition-transform duration-150 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B16]"
              >
                {/* Real Dish Photo with Subtle GPU Motion */}
                <img
                  src={`/images/mi-valle/${tile.coverImageFile}`}
                  alt={tile.label}
                  loading="eager"
                  className={`w-full h-full object-cover object-center brightness-[1.03] saturate-[1.08] ${getMotionClass(
                    tile.motionPreset
                  )}`}
                />

                {/* Clean Editorial Readability Gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,11,13,0.22) 0%, rgba(11,11,13,0.04) 42%, rgba(11,11,13,0.88) 100%)',
                  }}
                />

                {/* Discreet Story Play Pill Top-Right */}
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 border border-white/25 text-[#FFD200] flex items-center justify-center shadow-sm">
                  <Play className="w-3.5 h-3.5 fill-current translate-x-[0.5px]" />
                </span>

                {/* Bottom Category Name + Count */}
                <div className="absolute inset-x-3.5 bottom-3.5">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#F6D36B] mb-0.5 tabular-nums">
                    {count} {count === 1 ? 'historia' : 'historias'}
                  </span>
                  <h2 className="text-[17px] font-black tracking-tight text-white leading-[1.12]">
                    {tile.label}
                  </h2>
                  <p className="text-[11px] font-medium text-white/75 truncate mt-0.5">
                    {tile.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </section>
      </main>

      {/* Whisper-Quiet, Ultra-Compact Minimal Footer (Zero Card Bloat) */}
      <footer
        data-testid="mivalle-footer-card"
        className="w-full max-w-md mx-auto px-5 pt-2 pb-7"
        style={{ paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}
      >
        <div className="border-t border-stone-200/80 pt-4 flex flex-col items-center gap-2.5 text-stone-400">
          {/* Compact Single Row: Instagram icon-only + compact info + discreet TV link */}
          <div className="flex items-center justify-center flex-wrap gap-x-3 gap-y-1.5 text-[11px] font-medium">
            <a
              href="https://www.instagram.com/mivallecafebar/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Mi Valle Café Bar"
              data-testid="footer-ig-link"
              className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-stone-200/90 bg-white text-stone-600 hover:text-[#141210] hover:border-stone-300 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>

            <span className="text-stone-400">Frei Rosendo Salvado, 6</span>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <a
              href={`tel:+34${MI_VALLE_BRAND.phone.replace(/\s+/g, '')}`}
              className="text-stone-500 hover:text-[#141210] tabular-nums"
            >
              {MI_VALLE_BRAND.phone}
            </a>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <Link
              href="/demo/mi-valle/tv"
              data-testid="footer-tv-link"
              className="inline-flex items-center gap-1 text-stone-500 hover:text-[#141210] font-semibold"
            >
              <Tv className="w-3 h-3 text-[#B47B09]" />
              <span>Modo TV</span>
            </Link>
          </div>

          {/* Discreet Inverted Fluxo Signature */}
          <div className="flex items-center gap-1.5 text-[10.5px] text-stone-400">
            <img
              src="/icon-inverted.svg"
              alt="Fluxo"
              loading="eager"
              className="w-4 h-4 rounded-[4px] border border-stone-200 bg-white p-[1px] object-contain"
            />
            <span className="font-semibold text-stone-500">
              {MI_VALLE_BRAND.demoBadge}
            </span>
          </div>
        </div>
      </footer>

      {/* Instagram Stories Player Opened Directly by Any of the 6 Category Tiles */}
      {activeTile && activeDishes.length > 0 && (
        <MiValleReelModal
          dishes={activeDishes}
          initialIndex={0}
          categoryLabel={activeTile.label}
          nextCategoryLabel={nextTile?.label}
          onNextCategory={
            nextTileIndex !== null
              ? () => setActiveTileIndex(nextTileIndex)
              : undefined
          }
          onClose={() => setActiveTileIndex(null)}
        />
      )}
    </div>
  );
}
