'use client';

import React from 'react';
import {
  AlertCircle,
  MessageSquareQuote,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import {
  MI_VALLE_BRAND,
  formatMiVallePrice,
  type MiValleDish,
} from '@/data/mi-valle-demo';

export interface DishInfoSheetProps {
  dish: MiValleDish;
  categoryLabel: string;
  onClose: () => void;
}

/**
 * Compact 56dvh bottom sheet for /demo/mi-valle dish details so the top ~44%
 * of the playing dish video remains visibly alive above the sheet.
 * Strictly omits price blocks when dish.price === null and never renders internalNotes.
 */
export function DishInfoSheet({
  dish,
  categoryLabel,
  onClose,
}: DishInfoSheetProps) {
  const formattedPrice = formatMiVallePrice(dish.price, dish.pricePrefix);
  const review = dish.googleReview;

  return (
    <div
      data-testid="dish-info-overlay"
      className="absolute inset-0 z-30 flex flex-col justify-end bg-black/40"
    >
      {/* Top interactive backdrop keeps dish video visible and taps to dismiss */}
      <button
        type="button"
        aria-label="Cerrar ficha del plato"
        onClick={onClose}
        className="flex-1 w-full bg-transparent cursor-pointer focus:outline-none"
      />

      {/* Compact Sheet capped at 56dvh (<= 60% viewport height) */}
      <div
        data-testid="dish-info-sheet"
        className="mv-sheet-up relative w-full max-h-[56dvh] flex flex-col rounded-t-[26px] bg-[#FAF9F6] text-[#141210] shadow-[0_-16px_48px_rgba(0,0,0,0.45)] overflow-hidden"
      >
        {/* Fixed Compact Header */}
        <div className="shrink-0 px-5 pt-2.5 pb-3 border-b border-stone-200/75">
          <div className="w-10 h-1 rounded-full bg-stone-300 mx-auto mb-3" />

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider text-[#B47B09] bg-amber-100/85 px-2 py-0.5 rounded-full">
                  {categoryLabel}
                </span>
                {dish.isFeatured && (
                  <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider text-[#141210] bg-[#FFD200] px-2 py-0.5 rounded-full">
                    ★ Recomendado
                  </span>
                )}
              </div>

              <h3 className="text-[18px] font-black text-[#141210] leading-tight">
                {dish.name}
              </h3>

              {dish.priceNote && (
                <p className="text-[11.5px] font-medium text-stone-500 mt-1 leading-snug">
                  {dish.priceNote}
                </p>
              )}
            </div>

            {formattedPrice !== null && (
              <div
                data-testid="dish-info-price"
                className="text-right shrink-0"
              >
                <div className="inline-flex items-baseline gap-1 px-3 py-1.5 rounded-xl bg-[#141210] text-[#FFD200]">
                  <span className="text-[16px] font-black tabular-nums leading-none">
                    {formattedPrice}
                  </span>
                  {dish.unitLabel && (
                    <span className="text-[10.5px] font-bold text-[#F6D36B]">
                      {dish.unitLabel}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scrollable Details Body */}
        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 py-3.5 space-y-3">
          <p className="text-[13px] text-stone-700 leading-relaxed">
            {dish.shortDescription}
          </p>

          {/* Key Ingredients */}
          <div className="p-3 rounded-2xl bg-white border border-stone-200/90">
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-stone-500 flex items-center gap-1.5 mb-2">
              <UtensilsCrossed className="w-3.5 h-3.5 text-[#B47B09]" />
              <span>Qué lleva</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {dish.ingredients.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-stone-200 text-[11.5px] font-semibold text-stone-800"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Standardized Allergens */}
          <div className="p-3 rounded-2xl bg-amber-50/75 border border-amber-200/80">
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5 mb-2">
              <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
              <span>Información de alérgenos</span>
            </p>
            {dish.allergens.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {dish.allergens.map((allergen) => (
                  <span
                    key={allergen}
                    className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-[11.5px] font-bold text-amber-950"
                  >
                    {allergen}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-[12px] font-semibold text-amber-950">
                Sin alérgenos declarados
              </p>
            )}
          </div>

          {/* Verified Google Review Card */}
          {review && (
            <div className="p-3.5 rounded-2xl bg-white border border-stone-200/90">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-stone-600">
                  <MessageSquareQuote className="w-3.5 h-3.5 text-[#B47B09]" />
                  <span>Opinión de clientes</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-extrabold text-emerald-800">
                  <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                  <span>
                    {MI_VALLE_BRAND.googleRating} Google (
                    {MI_VALLE_BRAND.googleReviewsCount})
                  </span>
                </span>
              </div>
              <p className="text-[12.5px] text-stone-800 italic leading-relaxed mb-1.5">
                &ldquo;{review.quote}&rdquo;
              </p>
              <p className="text-[11px] font-semibold text-stone-500">
                — {review.author} · {review.context}
              </p>
            </div>
          )}
        </div>

        {/* Pinned Bottom CTA */}
        <div
          className="shrink-0 px-5 pt-2.5 bg-[#FAF9F6] border-t border-stone-200/80"
          style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
        >
          <button
            type="button"
            onClick={onClose}
            data-testid="dish-info-close"
            className="w-full py-2.5 rounded-2xl bg-[#141210] text-white font-extrabold text-[13.5px] active:scale-[0.985] transition-transform cursor-pointer"
          >
            Seguir viendo la carta
          </button>
        </div>
      </div>
    </div>
  );
}
