'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Flame,
  Pause,
  Play,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  MI_VALLE_BRAND,
  MI_VALLE_TV_SHOWCASE_SCREENS,
} from '@/data/mi-valle-demo';

const VIRTUAL_WIDTH = 1920;
const VIRTUAL_HEIGHT = 1080;
const SLIDE_DURATION_MS = 8000;
const BUMPER_DURATION_MS = 1150;
const HUD_AUTOHIDE_MS = 2500;

function parseSlideIndex(raw: string | null): number {
  if (raw === null) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(
    0,
    Math.min(parsed, MI_VALLE_TV_SHOWCASE_SCREENS.length - 1)
  );
}

function parseBoolParam(raw: string | null): boolean {
  return raw === '1' || raw === 'true';
}

export function MiValleTvClient() {
  const searchParams = useSearchParams();
  const initialSlide = useMemo(
    () => parseSlideIndex(searchParams.get('slide')),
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

  const [activeSlide, setActiveSlide] = useState<number>(initialSlide);
  const [isPaused, setIsPaused] = useState<boolean>(initialPaused);
  const [cycleKey, setCycleKey] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);
  const [hudVisible, setHudVisible] = useState<boolean>(() => !initialPaused);
  const [bumperKey, setBumperKey] = useState<number>(0);
  const [showBumper, setShowBumper] = useState<boolean>(initialBumper);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const remainingMsRef = useRef<number>(SLIDE_DURATION_MS);
  const startedAtRef = useRef<number>(Date.now());
  const hudTimerRef = useRef<number | null>(null);
  const bumperTimerRef = useRef<number | null>(null);

  const totalSlides = MI_VALLE_TV_SHOWCASE_SCREENS.length;
  const currentScreen =
    MI_VALLE_TV_SHOWCASE_SCREENS[activeSlide] ??
    MI_VALLE_TV_SHOWCASE_SCREENS[0];
  const prevIndex = (activeSlide - 1 + totalSlides) % totalSlides;
  const nextIndex = (activeSlide + 1) % totalSlides;
  const prevScreen = MI_VALLE_TV_SHOWCASE_SCREENS[prevIndex];
  const nextScreen = MI_VALLE_TV_SHOWCASE_SCREENS[nextIndex];

  // Trigger Mi Valle Logo Category Transition Stinger (~1.15s)
  const triggerLogoBumper = useCallback(() => {
    if (bumperTimerRef.current !== null) {
      window.clearTimeout(bumperTimerRef.current);
    }
    setShowBumper(true);
    setBumperKey((k) => k + 1);
    bumperTimerRef.current = window.setTimeout(() => {
      setShowBumper(false);
    }, BUMPER_DURATION_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (bumperTimerRef.current !== null) {
        window.clearTimeout(bumperTimerRef.current);
      }
    };
  }, []);

  // Deterministic query param sync
  useEffect(() => {
    setActiveSlide(initialSlide);
    setIsPaused(initialPaused);
    setShowBumper(initialBumper);
    remainingMsRef.current = SLIDE_DURATION_MS;
    setCycleKey((prev) => prev + 1);
    setHudVisible(!initialPaused);
  }, [initialSlide, initialPaused, initialBumper]);

  // Uniform 1920x1080 virtual stage scaling via ResizeObserver (0 overflow on 844x390 & 1920x1080)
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

  const scheduleHudHide = useCallback(() => {
    if (hudTimerRef.current !== null) {
      window.clearTimeout(hudTimerRef.current);
    }
    hudTimerRef.current = window.setTimeout(() => {
      setHudVisible(false);
    }, HUD_AUTOHIDE_MS);
  }, []);

  useEffect(() => {
    if (!hudVisible) return;
    scheduleHudHide();
    return () => {
      if (hudTimerRef.current !== null) {
        window.clearTimeout(hudTimerRef.current);
      }
    };
  }, [hudVisible, scheduleHudHide]);

  const revealHud = useCallback(() => {
    setHudVisible(true);
    scheduleHudHide();
  }, [scheduleHudHide]);

  const jumpToSlide = useCallback(
    (targetIdx: number, withBumper = true) => {
      const normalized =
        ((targetIdx % totalSlides) + totalSlides) % totalSlides;
      remainingMsRef.current = SLIDE_DURATION_MS;
      startedAtRef.current = Date.now();
      setActiveSlide(normalized);
      setCycleKey((prev) => prev + 1);
      if (withBumper && !initialPaused) {
        triggerLogoBumper();
      }
      revealHud();
    },
    [totalSlides, initialPaused, triggerLogoBumper, revealHud]
  );

  // Auto-advance infinite loop with Logo Bumper on every category transition
  useEffect(() => {
    if (isPaused) {
      const elapsed = Date.now() - startedAtRef.current;
      remainingMsRef.current = Math.max(500, remainingMsRef.current - elapsed);
      return;
    }

    startedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      remainingMsRef.current = SLIDE_DURATION_MS;
      setActiveSlide((prev) => (prev + 1) % totalSlides);
      setCycleKey((prev) => prev + 1);
      triggerLogoBumper();
    }, remainingMsRef.current);

    return () => window.clearTimeout(timer);
  }, [isPaused, activeSlide, totalSlides, cycleKey, triggerLogoBumper]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
    revealHud();
  }, [revealHud]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        jumpToSlide(activeSlide + 1, true);
      } else if (event.key === 'ArrowLeft') {
        jumpToSlide(activeSlide - 1, true);
      } else if (event.key === ' ') {
        event.preventDefault();
        togglePause();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlide, jumpToSlide, togglePause]);

  return (
    <div
      data-testid="tv-viewport-root"
      onClick={revealHud}
      className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#EFECE5] text-[#141210] select-none flex items-center justify-center"
      style={{
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {/* Scaling Container measured by ResizeObserver */}
      <div
        ref={viewportRef}
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
      >
        {/* Fixed Virtual 1920x1080 Luminous Fluxo TV Stage (Matches Carta QR Aesthetic!) */}
        <div
          data-testid="tv-virtual-stage"
          style={{
            width: VIRTUAL_WIDTH,
            height: VIRTUAL_HEIGHT,
            transform: `scale(${scale})`,
          }}
          className="relative shrink-0 origin-center overflow-hidden bg-[#EDE7DB] text-[#141210]"
        >
          {/* Subtle Translucent Venue Backdrop + Editorial Depth Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <img
              src="/images/mi-valle/local-bg.jpg"
              alt=""
              loading="eager"
              className="w-full h-full object-cover object-center opacity-[0.16] saturate-[0.85]"
            />
            <div className="absolute inset-0 mv-editorial-depth-bg" />
          </div>
          {/* Top 6px Colombia Tricolor Stripe */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[6px] z-30 mv-tricolor-bar"
          />

          {/* CLEAN LUMINOUS HEADER (Prominent Mi Valle Logo + Category Name + Corner Mini QR, ZERO noisy pills!) */}
          <div className="absolute top-[6px] inset-x-0 h-[126px] z-20 px-[56px] bg-white border-b border-stone-200/90 flex items-center justify-between">
            {/* Left: Prominent Mi Valle Heart Emblem + Active Category */}
            <div className="flex items-center gap-[24px]">
              <div className="w-[92px] h-[92px] rounded-full bg-[#0B0B0D] border-[3px] border-[#E5B53B] p-[5px] shadow-[0_8px_22px_-6px_rgba(20,18,16,0.28)] flex items-center justify-center shrink-0">
                <img
                  src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                  alt={MI_VALLE_BRAND.name}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <div className="flex items-center gap-[16px]">
                  <p className="text-[38px] font-black tracking-tight text-[#141210] leading-none">
                    {MI_VALLE_BRAND.name}
                  </p>
                  <span
                    aria-hidden="true"
                    className="w-[8px] h-[8px] rounded-full bg-[#D99B16]"
                  />
                  <p className="text-[34px] font-black tracking-tight text-[#B47B09] leading-none">
                    {currentScreen.categoryTitle}
                  </p>
                </div>
                <p className="text-[21px] font-semibold text-stone-500 mt-[8px] leading-none">
                  {currentScreen.categorySubtitle}
                </p>
              </div>
            </div>

            {/* Right: Discreet Fixed Corner Mini-QR (Always Scannable on Category Screens) */}
            {!currentScreen.showQrFullScreen ? (
              <div
                data-testid="tv-corner-mini-qr"
                className="flex items-center gap-[16px] pl-[22px] pr-[12px] py-[10px] rounded-[22px] bg-[#FAF9F6] border border-stone-200/90 shadow-xs"
              >
                <div className="text-right">
                  <p className="text-[19px] font-black text-[#141210] leading-tight">
                    Carta en tu móvil
                  </p>
                  <p className="text-[15px] font-semibold text-stone-500 leading-tight mt-[2px]">
                    Escanea con tu cámara
                  </p>
                </div>
                <div className="w-[74px] h-[74px] rounded-[14px] bg-white p-[5px] border border-stone-200 shrink-0">
                  <img
                    src={`/images/mi-valle/${MI_VALLE_BRAND.qrFile}`}
                    alt="QR Carta Mi Valle"
                    loading="eager"
                    className="w-full h-full block mv-qr-crisp"
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-[12px] px-[20px] py-[10px] rounded-full bg-[#FAF9F6] border border-stone-200">
                <img
                  src="/icon-inverted.svg"
                  alt="Fluxo"
                  loading="eager"
                  className="w-[28px] h-[28px] rounded-[7px] border border-slate-200 bg-white p-[2px]"
                />
                <span className="text-[19px] font-extrabold text-slate-800">
                  {MI_VALLE_BRAND.demoBadge}
                </span>
              </div>
            )}
          </div>

          {/* MAIN SHOWCASE BODY (between 132px top header and 118px bottom prev/now/next rail) */}
          {currentScreen.showQrFullScreen ? (
            /* ── SCREEN 4: GRAND LUMINOUS QR FINALE ── */
            <div
              key={`${currentScreen.id}-${cycleKey}`}
              data-testid={`tv-slide-${activeSlide}`}
              className="absolute inset-x-0 top-[132px] bottom-[118px] z-10 px-[64px] py-[44px] flex items-center justify-between gap-[64px]"
            >
              {/* Left Copy + Visual Dish Strip */}
              <div className="flex-1 min-w-0 mv-slide-in">
                <div className="w-[76px] h-[6px] rounded-full mv-tricolor-bar mb-[24px]" />

                <h1 className="text-[82px] font-black tracking-tight text-[#141210] leading-[1.02] mb-[22px] max-w-[980px]">
                  Escanea nuestra carta en movimiento
                </h1>

                <p className="text-[31px] font-medium text-stone-600 leading-[1.35] mb-[36px] max-w-[920px]">
                  Explora todas las categorías en formato Historias, consulta ingredientes, alérgenos y opiniones desde tu móvil.
                </p>

                {/* 4 Visual Dish Previews */}
                <div className="grid grid-cols-4 gap-[18px] max-w-[940px]">
                  {[
                    { name: 'Empanadas', price: '2,00 €', img: 'empanadas.jpg' },
                    { name: 'Salchipapas', price: '5,50 €', img: 'salchipapas.jpg' },
                    { name: 'Plátano Relleno', price: '4,10 €', img: 'platano-relleno.jpg' },
                    { name: 'Desayunos', price: 'Desde 1,50 €', img: 'desayuno-colombiano.jpg' },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="rounded-[22px] bg-white border border-stone-200/90 overflow-hidden shadow-sm"
                    >
                      <div className="w-full h-[142px] overflow-hidden">
                        <img
                          src={`/images/mi-valle/${item.img}`}
                          alt={item.name}
                          loading="eager"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="px-[14px] py-[12px]">
                        <p className="text-[19px] font-extrabold text-[#141210] truncate">
                          {item.name}
                        </p>
                        <p className="text-[18px] font-black text-[#B47B09] tabular-nums mt-[2px]">
                          {item.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Crisp Elevated QR Card */}
              <div className="shrink-0 mv-slide-in">
                <div className="bg-white p-[36px] rounded-[40px] border-[3px] border-[#E5B53B] shadow-[0_24px_70px_-18px_rgba(20,18,16,0.18)] flex flex-col items-center">
                  <img
                    src={`/images/mi-valle/${MI_VALLE_BRAND.qrFile}`}
                    alt="Código QR Carta Digital Mi Valle"
                    loading="eager"
                    className="w-[410px] h-[410px] block mv-qr-crisp"
                  />
                  <div className="mt-[22px] w-full py-[14px] px-[24px] rounded-[18px] bg-[#141210] text-center">
                    <p className="text-[24px] font-black tracking-[0.12em] uppercase text-[#FFD200] leading-none">
                      APUNTA CON TU CÁMARA
                    </p>
                  </div>
                  <p className="mt-[12px] text-[18px] font-bold text-stone-500">
                    fluxo-gastro.vercel.app/demo/mi-valle
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* ── SCREENS 1–3: 4 REAL PHOTO PRODUCTS + RECOMENDADO + PROMO/2x1 BANNER ── */
            <div
              key={`${currentScreen.id}-${cycleKey}`}
              data-testid={`tv-slide-${activeSlide}`}
              className="absolute inset-x-0 top-[132px] bottom-[118px] z-10 px-[52px] py-[24px] grid grid-cols-12 gap-[28px] overflow-hidden"
            >
              {/* LEFT 6 COLUMNS: Giant Featured Spotlight Photo Card with ★ RECOMENDADO Ribbon */}
              {currentScreen.hero && (
                <div className="col-span-6 h-full min-h-0 relative rounded-[30px] overflow-hidden bg-[#141210] border-[2px] border-stone-200/90 shadow-[0_20px_56px_-18px_rgba(20,18,16,0.28)]">
                  <img
                    src={`/images/mi-valle/${currentScreen.hero.imageFile}`}
                    alt={currentScreen.hero.name}
                    loading="eager"
                    className={`w-full h-full object-cover object-center brightness-[1.04] saturate-[1.08] mv-tv-ken-burns ${
                      isPaused ? 'mv-paused' : ''
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(11,11,13,0.34) 0%, rgba(11,11,13,0.02) 38%, rgba(11,11,13,0.86) 72%, rgba(11,11,13,0.97) 100%)',
                    }}
                  />

                  {/* High-Contrast ★ RECOMENDADO Badge Top-Left */}
                  <div className="absolute top-[26px] left-[26px]">
                    <span
                      data-testid="tv-hero-recommended-badge"
                      className="inline-flex items-center gap-[10px] px-[22px] py-[10px] rounded-full bg-[#CE1126] text-white text-[20px] font-black uppercase tracking-[0.12em] shadow-[0_10px_28px_rgba(206,17,38,0.45)] border-[2px] border-white/80"
                    >
                      <Star className="w-[20px] h-[20px] text-[#FFD200] fill-[#FFD200]" />
                      <span>{currentScreen.hero.recommendedLabel}</span>
                    </span>
                  </div>

                  {/* Bottom Hero Name + Big Price Tag */}
                  <div className="absolute inset-x-[32px] bottom-[28px] flex items-end justify-between gap-[20px] mv-slide-in">
                    <div className="min-w-0 flex-1">
                      <h1 className="text-[58px] font-black tracking-tight text-white leading-[1.04] mb-[10px]">
                        {currentScreen.hero.name}
                      </h1>
                      <p className="text-[23px] font-medium text-white/85 leading-[1.28] line-clamp-2">
                        {currentScreen.hero.subtitle}
                      </p>
                    </div>

                    <div className="shrink-0 rounded-[22px] bg-[#FFD200] text-[#141210] px-[24px] py-[16px] shadow-[0_12px_34px_rgba(255,210,0,0.35)] border-[3px] border-white text-center">
                      <span className="block text-[48px] font-black tabular-nums tracking-tight leading-none whitespace-nowrap">
                        {currentScreen.hero.price}
                      </span>
                      {currentScreen.hero.priceUnit && (
                        <span className="block text-[18px] font-black uppercase tracking-[0.08em] text-[#141210]/80 mt-[4px]">
                          {currentScreen.hero.priceUnit}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* RIGHT 6 COLUMNS: 3 Real Photo Product Cards + Prominent Promo / 2x1 Card (Mathematically locked to 782px) */}
              <div className="col-span-6 h-full min-h-0 flex flex-col gap-[16px] mv-slide-in overflow-hidden">
                {/* 3 Equal-Height Visual Product Cards with Real Photos */}
                <div className="flex-1 min-h-0 grid grid-rows-3 gap-[14px]">
                  {(currentScreen.products ?? []).map((item) => (
                    <div
                      key={item.name}
                      className="h-full min-h-0 rounded-[24px] bg-white border border-stone-200/90 shadow-[0_8px_24px_-10px_rgba(20,18,16,0.09)] p-[14px] flex items-center gap-[20px] overflow-hidden"
                    >
                      {/* Real Dish Thumbnail */}
                      <div className="relative w-[176px] h-full rounded-[16px] overflow-hidden bg-stone-100 shrink-0">
                        <img
                          src={`/images/mi-valle/${item.imageFile}`}
                          alt={item.name}
                          loading="eager"
                          className="w-full h-full object-cover object-center"
                        />
                        {item.recommended && (
                          <span className="absolute top-[8px] left-[8px] inline-flex items-center gap-[5px] px-[10px] py-[4px] rounded-full bg-[#CE1126] text-white text-[12px] font-black uppercase tracking-wider shadow-sm">
                            <Star className="w-[11px] h-[11px] text-[#FFD200] fill-[#FFD200]" />
                            <span>Top</span>
                          </span>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="min-w-0 flex-1">
                        <h2 className="text-[28px] font-black tracking-tight text-[#141210] leading-tight truncate mb-[4px]">
                          {item.name}
                        </h2>
                        {item.recommended && (
                          <span className="inline-flex items-center gap-[5px] px-[10px] py-[2px] rounded-md bg-amber-100 text-[#9A6700] text-[13px] font-extrabold uppercase tracking-wider mb-[5px]">
                            ★ Recomendado de la casa
                          </span>
                        )}
                        <p className="text-[19px] font-medium text-stone-500 leading-snug line-clamp-2">
                          {item.detail}
                        </p>
                      </div>

                      {/* Price Pill */}
                      <div className="shrink-0 text-right pl-[6px]">
                        <div className="px-[20px] py-[12px] rounded-[16px] bg-[#FAF9F6] border border-stone-200">
                          <span className="block text-[32px] font-black text-[#141210] tabular-nums leading-none whitespace-nowrap">
                            {item.price}
                          </span>
                          {item.priceUnit && (
                            <span className="block text-[14px] font-bold text-[#9A6700] mt-[3px]">
                              {item.priceUnit}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dedicated High-Impact Promo / 2x1 Banner (Fixed 142px height, zero clipping) */}
                {currentScreen.promo && (
                  <div
                    data-testid="tv-promo-banner"
                    className="h-[142px] shrink-0 relative rounded-[24px] bg-[#141210] text-white px-[28px] py-[18px] overflow-hidden shadow-[0_14px_34px_-12px_rgba(20,18,16,0.35)] flex items-center justify-between gap-[20px]"
                  >
                    {/* Left Tricolor Accent Bar */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[10px] mv-tricolor-bar"
                    />

                    <div className="min-w-0 flex-1 pl-[8px]">
                      <div className="flex items-center gap-[12px] mb-[6px]">
                        <span className="inline-flex items-center gap-[6px] px-[14px] py-[4px] rounded-full bg-[#FFD200] text-[#141210] text-[15px] font-black uppercase tracking-[0.12em]">
                          <Flame className="w-[15px] h-[15px] fill-current" />
                          <span>{currentScreen.promo.tag}</span>
                        </span>
                        <span className="text-[14px] font-semibold text-white/55">
                          {currentScreen.promo.editableNote}
                        </span>
                      </div>
                      <p className="text-[28px] font-black tracking-tight text-white leading-tight truncate">
                        {currentScreen.promo.headline}
                      </p>
                      <p className="text-[18px] font-medium text-[#E5B53B] mt-[4px] truncate">
                        {currentScreen.promo.subline}
                      </p>
                    </div>

                    <Sparkles className="w-[34px] h-[34px] text-[#FFD200] shrink-0 opacity-90" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* BOTTOM VISUAL TIMELINE RAIL: ANTERIOR · EN PANTALLA · A CONTINUACIÓN */}
          <div
            data-testid="tv-prev-next-rail"
            className="absolute bottom-0 inset-x-0 h-[118px] z-20 px-[52px] bg-white border-t border-stone-200/90 flex items-center justify-between gap-[28px]"
          >
            {/* PREVIOUS CATEGORY PREVIEW */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                jumpToSlide(prevIndex, true);
              }}
              data-testid="tv-rail-prev"
              className="w-[460px] flex items-center gap-[16px] p-[12px] rounded-[20px] bg-[#FAF9F6] border border-stone-200/80 opacity-70 hover:opacity-100 transition-opacity text-left cursor-pointer shrink-0"
            >
              <img
                src={`/images/mi-valle/${prevScreen.previewImageFile}`}
                alt={prevScreen.categoryTitle}
                loading="eager"
                className="w-[66px] h-[66px] rounded-[14px] object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <span className="block text-[14px] font-extrabold uppercase tracking-[0.14em] text-stone-400 leading-none">
                  ← Anterior
                </span>
                <p className="text-[22px] font-black text-stone-700 truncate mt-[4px] leading-tight">
                  {prevScreen.categoryTitle}
                </p>
                <p className="text-[15px] font-medium text-stone-400 truncate">
                  {prevScreen.previewDishName}
                </p>
              </div>
            </button>

            {/* CENTER: ACTIVE SCREEN PROGRESS BAR */}
            <div className="flex-1 flex flex-col items-center justify-center gap-[12px] min-w-0">
              <div className="flex items-center gap-[12px]">
                <span className="text-[18px] font-extrabold uppercase tracking-[0.16em] text-[#B47B09]">
                  En pantalla
                </span>
                <span className="text-[22px] font-black text-[#141210]">
                  {currentScreen.categoryTitle}
                </span>
                <span className="px-[12px] py-[3px] rounded-full bg-stone-100 text-[16px] font-extrabold text-stone-600 tabular-nums">
                  {activeSlide + 1} / {totalSlides}
                </span>
              </div>

              <div className="w-full max-w-[540px] flex items-center gap-[10px]">
                {MI_VALLE_TV_SHOWCASE_SCREENS.map((screen, idx) => {
                  const isPast = idx < activeSlide;
                  const isActive = idx === activeSlide;
                  return (
                    <div
                      key={screen.id}
                      className="flex-1 h-[8px] rounded-full bg-stone-200 overflow-hidden"
                    >
                      {isPast ? (
                        <div className="w-full h-full bg-[#141210] rounded-full" />
                      ) : isActive ? (
                        <div
                          key={`bar-${activeSlide}-${cycleKey}`}
                          className={`w-full h-full bg-[#D99B16] rounded-full mv-tv-progress-fill ${
                            isPaused ? 'mv-paused' : ''
                          }`}
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* UP NEXT CATEGORY PREVIEW */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                jumpToSlide(nextIndex, true);
              }}
              data-testid="tv-rail-next"
              className="w-[460px] flex items-center justify-between gap-[16px] p-[12px] pl-[20px] rounded-[20px] bg-[#141210] text-white hover:bg-[#23201C] transition-colors text-left cursor-pointer shrink-0 shadow-md"
            >
              <div className="min-w-0 flex-1">
                <span className="block text-[14px] font-extrabold uppercase tracking-[0.14em] text-[#FFD200] leading-none">
                  A continuación →
                </span>
                <p className="text-[22px] font-black text-white truncate mt-[4px] leading-tight">
                  {nextScreen.categoryTitle}
                </p>
                <p className="text-[15px] font-medium text-white/65 truncate">
                  {nextScreen.previewDishName}
                </p>
              </div>
              <img
                src={`/images/mi-valle/${nextScreen.previewImageFile}`}
                alt={nextScreen.categoryTitle}
                loading="eager"
                className="w-[66px] h-[66px] rounded-[14px] object-cover border border-[#FFD200]/50 shrink-0"
              />
            </button>
          </div>

          {/* ANIMATED MI VALLE LOGO TRANSITION BUMPER (Plays on every category switch!) */}
          {showBumper && (
            <div
              key={`bumper-${bumperKey}`}
              data-testid="tv-logo-bumper"
              className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#FAF9F6] mv-bumper-curtain"
              style={{
                backgroundImage:
                  'radial-gradient(50% 50% at 50% 48%, rgba(255,210,0,0.20) 0%, rgba(250,249,246,0) 75%)',
              }}
            >
              <div className="absolute top-0 inset-x-0 h-[10px] mv-tricolor-bar" />
              <div className="w-[240px] h-[240px] rounded-full bg-[#0B0B0D] border-[6px] border-[#E5B53B] p-[16px] shadow-[0_24px_70px_rgba(20,18,16,0.28)] flex items-center justify-center mv-bumper-logo">
                <img
                  src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                  alt={MI_VALLE_BRAND.name}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-center mt-[34px] mv-bumper-text">
                <p className="text-[24px] font-extrabold uppercase tracking-[0.22em] text-[#B47B09]">
                  {MI_VALLE_BRAND.name}
                </p>
                <p className="text-[76px] font-black tracking-tight text-[#141210] leading-none mt-[10px]">
                  {currentScreen.categoryTitle}
                </p>
              </div>
              <div className="absolute bottom-0 inset-x-0 h-[10px] mv-tricolor-bar" />
            </div>
          )}
        </div>
      </div>

      {/* Discreet Auto-Hiding Touch HUD */}
      <div
        onClick={(event) => event.stopPropagation()}
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-50 transition-opacity duration-300 ${
          hudVisible
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#141210]/92 border border-white/15 shadow-2xl">
          <Link
            href="/demo/mi-valle"
            data-testid="tv-back-menu"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#FFD200]" />
            <span>Carta QR</span>
          </Link>

          <button
            type="button"
            onClick={() => jumpToSlide(activeSlide - 1, true)}
            aria-label="Categoría anterior"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? 'Reanudar bucle' : 'Pausar bucle'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFD200] text-[#141210] text-xs font-black cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Reanudar</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pausar</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => jumpToSlide(activeSlide + 1, true)}
            aria-label="Categoría siguiente"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
