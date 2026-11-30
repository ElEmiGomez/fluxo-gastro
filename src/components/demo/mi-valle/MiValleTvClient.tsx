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
  Pause,
  Play,
  Sparkles,
  Star,
} from 'lucide-react';
import { MI_VALLE_BRAND, MI_VALLE_TV_BOARDS } from '@/data/mi-valle-demo';

const VIRTUAL_WIDTH = 1920;
const VIRTUAL_HEIGHT = 1080;
const SLIDE_DURATION_MS = 8000;
const HUD_AUTOHIDE_MS = 2500;

function parseSlideIndex(raw: string | null): number {
  if (raw === null) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(0, Math.min(parsed, MI_VALLE_TV_BOARDS.length - 1));
}

function parsePausedParam(raw: string | null): boolean {
  return raw === '1' || raw === 'true';
}

export function MiValleTvClient() {
  const searchParams = useSearchParams();
  const initialSlide = useMemo(
    () => parseSlideIndex(searchParams.get('slide')),
    [searchParams]
  );
  const initialPaused = useMemo(
    () => parsePausedParam(searchParams.get('paused')),
    [searchParams]
  );

  const [activeSlide, setActiveSlide] = useState<number>(initialSlide);
  const [isPaused, setIsPaused] = useState<boolean>(initialPaused);
  const [cycleKey, setCycleKey] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);
  const [hudVisible, setHudVisible] = useState<boolean>(() => !initialPaused);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const remainingMsRef = useRef<number>(SLIDE_DURATION_MS);
  const startedAtRef = useRef<number>(Date.now());
  const hudTimerRef = useRef<number | null>(null);

  const totalSlides = MI_VALLE_TV_BOARDS.length;
  const currentBoard =
    MI_VALLE_TV_BOARDS[activeSlide] ?? MI_VALLE_TV_BOARDS[0];

  // Keep query-param driven state deterministic when params change
  useEffect(() => {
    setActiveSlide(initialSlide);
    setIsPaused(initialPaused);
    remainingMsRef.current = SLIDE_DURATION_MS;
    setCycleKey((prev) => prev + 1);
    setHudVisible(!initialPaused);
  }, [initialSlide, initialPaused]);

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

  // Auto-advance 24s infinite loop (3 boards x 8s)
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
    }, remainingMsRef.current);

    return () => window.clearTimeout(timer);
  }, [isPaused, activeSlide, totalSlides, cycleKey]);

  const jumpToSlide = useCallback(
    (nextIndex: number) => {
      const normalized =
        ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      remainingMsRef.current = SLIDE_DURATION_MS;
      startedAtRef.current = Date.now();
      setActiveSlide(normalized);
      setCycleKey((prev) => prev + 1);
      revealHud();
    },
    [totalSlides, revealHud]
  );

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
    revealHud();
  }, [revealHud]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        jumpToSlide(activeSlide + 1);
      } else if (event.key === 'ArrowLeft') {
        jumpToSlide(activeSlide - 1);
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
      className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#0B0B0D] text-[#FAF7F2] select-none flex items-center justify-center"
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
        {/* Fixed Virtual 1920x1080 Overhead Digital Menu Board Stage (Foto 1 Style) */}
        <div
          data-testid="tv-virtual-stage"
          style={{
            width: VIRTUAL_WIDTH,
            height: VIRTUAL_HEIGHT,
            transform: `scale(${scale})`,
          }}
          className="relative shrink-0 origin-center overflow-hidden bg-[#0B0B0D]"
        >
          {/* Top 6px Colombia Tricolor Stripe */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[6px] z-30 mv-tricolor-bar"
          />

          {/* Top Bar Digital Signage Header (116px) */}
          <div className="absolute top-[6px] inset-x-0 h-[112px] z-20 px-[64px] bg-[#0F0F13] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-[22px]">
              <img
                src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                alt={MI_VALLE_BRAND.name}
                loading="eager"
                className="w-[82px] h-[82px] object-contain"
              />
              <div>
                <p className="text-[32px] font-black tracking-[0.06em] uppercase text-white leading-none">
                  {MI_VALLE_BRAND.name}
                </p>
                <p className="text-[20px] font-semibold text-[#E5B53B] mt-[6px] leading-none">
                  {MI_VALLE_BRAND.tagline} · {MI_VALLE_BRAND.city}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-[20px]">
              <span className="px-[22px] py-[10px] rounded-[14px] bg-[#FFD200] text-[#0B0B0D] text-[20px] font-black uppercase tracking-[0.12em]">
                {currentBoard.boardTag}
              </span>
              <span className="inline-flex items-center gap-[10px] px-[20px] py-[10px] rounded-[14px] bg-[#18181F] border border-white/10 text-[20px] font-extrabold text-white">
                <Star className="w-[22px] h-[22px] text-[#FFD200] fill-[#FFD200]" />
                <span>{MI_VALLE_BRAND.googleRating} GOOGLE</span>
              </span>
            </div>
          </div>

          {/* MAIN BOARD BODY (between top 118px header and bottom 46px progress bar) */}
          {currentBoard.showQr ? (
            /* ── BOARD 3: DIGITAL MENU BRIDGE + BIG SCANNABLE QR ── */
            <div
              key={`${currentBoard.id}-${cycleKey}`}
              data-testid={`tv-slide-${activeSlide}`}
              className="absolute inset-x-0 top-[118px] bottom-0 overflow-hidden"
            >
              {/* Atmospheric Background Dish Photo */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={`/images/mi-valle/${currentBoard.imageFile}`}
                  alt={currentBoard.headline}
                  loading="eager"
                  className={`w-full h-full object-cover object-center mv-tv-ken-burns ${
                    isPaused ? 'mv-paused' : ''
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(100deg, rgba(11,11,13,0.93) 0%, rgba(11,11,13,0.84) 52%, rgba(11,11,13,0.72) 100%)',
                  }}
                />
              </div>

              <div className="relative z-10 h-full px-[76px] pt-[56px] pb-[76px] flex items-center justify-between gap-[64px]">
                {/* Left Copy Block */}
                <div className="flex-1 min-w-0 mv-slide-in">
                  <div className="inline-flex items-center gap-[12px] px-[20px] py-[10px] rounded-full bg-[#FFD200]/15 border border-[#FFD200]/40 mb-[26px]">
                    <span className="w-[10px] h-[10px] rounded-full bg-[#FFD200]" />
                    <span className="text-[22px] font-extrabold uppercase tracking-[0.16em] text-[#FFD200]">
                      {currentBoard.eyebrow}
                    </span>
                  </div>

                  <h1 className="text-[84px] font-black tracking-tight text-white leading-[1.03] mb-[26px] max-w-[980px]">
                    {currentBoard.headline}
                  </h1>

                  <p className="text-[32px] font-medium text-[#E5E0D8] leading-[1.32] mb-[36px] max-w-[920px]">
                    {currentBoard.subtitle}
                  </p>

                  {/* Category Chips */}
                  <div className="flex flex-wrap items-center gap-[14px] mb-[44px]">
                    {['Antojitos', 'Desayunos', 'Platos del día', 'Jugos naturales'].map(
                      (cat) => (
                        <span
                          key={cat}
                          className="px-[22px] py-[12px] rounded-[16px] bg-white/10 border border-white/15 text-[24px] font-extrabold text-white"
                        >
                          {cat}
                        </span>
                      )
                    )}
                  </div>

                  {/* Subtle Fluxo Signature */}
                  <div className="inline-flex items-center gap-[14px] px-[24px] py-[12px] rounded-full bg-[#141418] border border-[#E5B53B]/40">
                    <Sparkles className="w-[24px] h-[24px] text-[#FFD200]" />
                    <span className="text-[22px] font-bold text-[#F6D36B]">
                      {MI_VALLE_BRAND.demoBadge}
                    </span>
                  </div>
                </div>

                {/* Right Pure White High-Contrast QR Card */}
                <div className="shrink-0 mv-slide-in">
                  <div className="bg-white p-[36px] rounded-[40px] shadow-[0_28px_80px_rgba(0,0,0,0.65)] border-[4px] border-[#FFD200] flex flex-col items-center">
                    <img
                      src={`/images/mi-valle/${MI_VALLE_BRAND.qrFile}`}
                      alt="Código QR Carta Digital Mi Valle"
                      loading="eager"
                      className="w-[410px] h-[410px] block mv-qr-crisp"
                    />
                    <div className="mt-[22px] w-full py-[14px] px-[24px] rounded-[18px] bg-[#0B0B0D] text-center">
                      <p className="text-[24px] font-black tracking-[0.14em] uppercase text-[#FFD200] leading-none">
                        APUNTA CON TU CÁMARA
                      </p>
                    </div>
                    <p className="mt-[12px] text-[18px] font-bold text-[#524C44]">
                      fluxo-gastro.vercel.app/demo/mi-valle
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ── BOARDS 1 & 2: QSR DIGITAL MENU BOARD SPLIT (FOTO 1 STYLE) ── */
            <div
              key={`${currentBoard.id}-${cycleKey}`}
              data-testid={`tv-slide-${activeSlide}`}
              className="absolute inset-x-0 top-[118px] bottom-0 px-[48px] pt-[34px] pb-[58px] grid grid-cols-12 gap-[36px] overflow-hidden"
              style={{
                background:
                  'radial-gradient(62% 75% at 28% 50%, rgba(229,181,59,0.16) 0%, rgba(11,11,13,0) 70%)',
              }}
            >
              {/* LEFT 7 COLUMNS: Giant Studio-Lit Hero Dish Panel + High-Contrast QSR Price Box */}
              <div className="col-span-7 relative rounded-[34px] overflow-hidden border-[3px] border-[#E5B53B]/45 bg-[#141418] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                <img
                  src={`/images/mi-valle/${currentBoard.imageFile}`}
                  alt={currentBoard.headline}
                  loading="eager"
                  className={`w-full h-full object-cover object-center brightness-[1.06] saturate-[1.12] mv-tv-ken-burns ${
                    isPaused ? 'mv-paused' : ''
                  }`}
                />

                {/* Dramatic Bottom Scrim for 4m Typography Legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,11,13,0.34) 0%, rgba(11,11,13,0.02) 38%, rgba(11,11,13,0.88) 76%, rgba(11,11,13,0.97) 100%)',
                  }}
                />

                {/* Top Left Eyebrow Ribbon */}
                <div className="absolute top-[28px] left-[32px]">
                  <span className="inline-flex items-center gap-[10px] px-[22px] py-[10px] rounded-[14px] bg-[#0B0B0D]/85 border border-[#FFD200]/60 text-[20px] font-black uppercase tracking-[0.14em] text-[#FFD200]">
                    <span className="w-[10px] h-[10px] rounded-full bg-[#FFD200]" />
                    <span>{currentBoard.eyebrow}</span>
                  </span>
                </div>

                {/* Bottom Overlay: Huge Dish Name + Bold High-Contrast QSR Price Box */}
                <div className="absolute inset-x-[36px] bottom-[34px] flex items-end justify-between gap-[24px] mv-slide-in">
                  <div className="min-w-0 flex-1">
                    <h1 className="text-[74px] font-black tracking-tight text-white leading-[1.01] mb-[12px]">
                      {currentBoard.headline}
                    </h1>
                    <p className="text-[28px] font-semibold text-[#E5E0D8] leading-[1.25] max-w-[680px]">
                      {currentBoard.subtitle}
                    </p>
                  </div>

                  {currentBoard.priceHighlight && (
                    <div className="shrink-0 rounded-[24px] bg-[#FFD200] text-[#0B0B0D] px-[32px] py-[20px] shadow-[0_14px_40px_rgba(255,210,0,0.32)] border-[3px] border-white/80 text-center">
                      <div className="flex items-baseline justify-center gap-[6px]">
                        <span className="text-[84px] font-black tabular-nums tracking-tight leading-none">
                          {currentBoard.priceHighlight}
                        </span>
                      </div>
                      {currentBoard.priceUnit && (
                        <span className="block text-[22px] font-black uppercase tracking-[0.08em] text-[#141210]/80 mt-[4px]">
                          {currentBoard.priceUnit}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT 5 COLUMNS: Structured QSR Menu Price Rail (4m Readable) */}
              <div className="col-span-5 rounded-[34px] bg-[#131318] border-[2px] border-white/12 p-[42px] flex flex-col justify-between shadow-[0_20px_60px_rgba(0,0,0,0.55)] mv-slide-in">
                <div>
                  {/* Rail Header */}
                  <div className="pb-[24px] border-b-[2px] border-[#E5B53B]/35 mb-[28px]">
                    <div className="w-[64px] h-[5px] rounded-full mv-tricolor-bar mb-[16px]" />
                    <h2 className="text-[46px] font-black tracking-tight text-white uppercase leading-none">
                      {currentBoard.railTitle}
                    </h2>
                    {currentBoard.railSubtitle && (
                      <p className="text-[22px] font-semibold text-[#B5AEA6] mt-[10px]">
                        {currentBoard.railSubtitle}
                      </p>
                    )}
                  </div>

                  {/* Real Verified Menu Items + Big Gold Prices */}
                  <div className="space-y-[26px]">
                    {(currentBoard.railItems ?? []).map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between gap-[20px] pb-[22px] border-b border-white/10 last:border-b-0 last:pb-0"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-[12px]">
                            <p className="text-[32px] font-extrabold text-white leading-tight truncate">
                              {item.name}
                            </p>
                            {item.badge && (
                              <span className="px-[10px] py-[4px] rounded-[8px] bg-[#CE1126] text-white text-[15px] font-black uppercase tracking-wider shrink-0">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          {item.detail && (
                            <p className="text-[20px] font-medium text-[#A8A29E] mt-[6px] truncate">
                              {item.detail}
                            </p>
                          )}
                        </div>

                        <div className="shrink-0 px-[20px] py-[10px] rounded-[16px] bg-[#1D1D24] border border-[#E5B53B]/45">
                          <span className="text-[38px] font-black text-[#FFD200] tabular-nums leading-none">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Rail Info Strip */}
                <div className="pt-[24px] border-t border-white/10 flex items-center justify-between gap-[16px]">
                  <span className="text-[20px] font-bold text-[#B5AEA6]">
                    {MI_VALLE_BRAND.address}
                  </span>
                  <span className="text-[19px] font-extrabold text-[#E5B53B] shrink-0">
                    {MI_VALLE_BRAND.demoBadge}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Bottom 3-Segment Digital Signage Progress Bar */}
          <div className="absolute bottom-[18px] inset-x-[48px] z-30 flex items-center gap-[14px]">
            {MI_VALLE_TV_BOARDS.map((board, idx) => {
              const isPast = idx < activeSlide;
              const isActive = idx === activeSlide;
              return (
                <div
                  key={board.id}
                  className="flex-1 h-[8px] rounded-full bg-white/15 overflow-hidden"
                >
                  {isPast ? (
                    <div className="w-full h-full bg-[#FFD200] rounded-full" />
                  ) : isActive ? (
                    <div
                      key={`bar-${activeSlide}-${cycleKey}`}
                      className={`w-full h-full bg-[#FFD200] rounded-full mv-tv-progress-fill ${
                        isPaused ? 'mv-paused' : ''
                      }`}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Discreet Auto-Hiding Touch HUD */}
      <div
        onClick={(event) => event.stopPropagation()}
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-opacity duration-300 ${
          hudVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-black/85 border border-white/20 shadow-2xl">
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
            onClick={() => jumpToSlide(activeSlide - 1)}
            aria-label="Bloque anterior"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? 'Reanudar bucle' : 'Pausar bucle'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFD200] text-[#0B0B0D] text-xs font-black cursor-pointer"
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
            onClick={() => jumpToSlide(activeSlide + 1)}
            aria-label="Bloque siguiente"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="px-2 text-[11px] font-bold text-white/75 tabular-nums">
            {activeSlide + 1}/{totalSlides}
          </span>
        </div>
      </div>
    </div>
  );
}
