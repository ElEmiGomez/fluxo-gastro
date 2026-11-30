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
} from 'lucide-react';
import { MI_VALLE_BRAND, MI_VALLE_TV_SLIDES } from '@/data/mi-valle-demo';

const VIRTUAL_WIDTH = 1920;
const VIRTUAL_HEIGHT = 1080;
const SLIDE_DURATION_MS = 8000;
const HUD_AUTOHIDE_MS = 2500;

function parseSlideIndex(raw: string | null): number {
  if (raw === null) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(0, Math.min(parsed, MI_VALLE_TV_SLIDES.length - 1));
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

  const totalSlides = MI_VALLE_TV_SLIDES.length;
  const currentSlide = MI_VALLE_TV_SLIDES[activeSlide] ?? MI_VALLE_TV_SLIDES[0];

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

  // Auto-hide HUD after 2.5s whenever shown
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

  const goNext = useCallback(() => {
    remainingMsRef.current = SLIDE_DURATION_MS;
    setActiveSlide((prev) => (prev + 1) % totalSlides);
    setCycleKey((prev) => prev + 1);
    revealHud();
  }, [revealHud, totalSlides]);

  const goPrev = useCallback(() => {
    remainingMsRef.current = SLIDE_DURATION_MS;
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setCycleKey((prev) => prev + 1);
    revealHud();
  }, [revealHud, totalSlides]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => {
      if (!prev) {
        const elapsed = Date.now() - startedAtRef.current;
        remainingMsRef.current = Math.max(250, remainingMsRef.current - elapsed);
      }
      return !prev;
    });
    revealHud();
  }, [revealHud]);

  // Infinite 24s loop (3 slides x 8.0s)
  useEffect(() => {
    if (isPaused) return;

    startedAtRef.current = Date.now();
    const timerId = window.setTimeout(() => {
      remainingMsRef.current = SLIDE_DURATION_MS;
      setActiveSlide((prev) => (prev + 1) % totalSlides);
      setCycleKey((prev) => prev + 1);
    }, remainingMsRef.current);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [activeSlide, cycleKey, isPaused, totalSlides]);

  // Keyboard support for TV remotes / laptops
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === ' ') {
        event.preventDefault();
        togglePause();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, togglePause]);

  return (
    <div
      data-testid="mi-valle-tv-root"
      className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#0B0B0D] flex items-center justify-center pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] select-none"
    >
      {/* Hidden eager preloader so all slide photos, logo & QR switch with 0 flicker */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute opacity-0 w-px h-px overflow-hidden"
      >
        <img
          src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
          alt=""
          loading="eager"
        />
        <img
          src={`/images/mi-valle/${MI_VALLE_BRAND.qrFile}`}
          alt=""
          loading="eager"
        />
        {MI_VALLE_TV_SLIDES.map((slide) => (
          <img
            key={slide.id}
            src={`/images/mi-valle/${slide.imageFile}`}
            alt=""
            loading="eager"
          />
        ))}
      </div>

      {/* Measured Safe-Area Viewport Wrapper */}
      <div
        ref={viewportRef}
        onClick={revealHud}
        className="relative w-full h-full flex items-center justify-center overflow-hidden cursor-pointer"
      >
        {/* Uniform Virtual 1920x1080 Stage */}
        <div
          data-testid="tv-virtual-stage"
          style={{ transform: `scale(${scale})` }}
          className="w-[1920px] h-[1080px] shrink-0 origin-center relative overflow-hidden bg-[#0B0B0D]"
        >
          {/* Top 6px Colombia Tricolor Gradient Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-[6px] z-30 mv-tricolor-strip" />

          {/* Subtle Radial Warm Obsidian Ambience */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 60% at 18% 22%, rgba(229,181,59,0.09) 0%, rgba(11,11,13,0) 70%), radial-gradient(ellipse 50% 50% at 85% 80%, rgba(229,181,59,0.06) 0%, rgba(11,11,13,0) 70%)',
            }}
          />

          {/* Active Slide Content */}
          {!currentSlide.showQr ? (
            /* Slides 1 & 2: Ultra-clean 1-Dish 4m-Legible Split Layout */
            <div
              key={`${currentSlide.id}-${cycleKey}`}
              data-testid="tv-active-slide"
              data-slide-id={currentSlide.id}
              className={`relative z-10 flex w-full h-full px-[84px] pt-[70px] pb-[78px] gap-[56px] items-center ${
                isPaused ? '' : 'mv-slide-enter'
              }`}
            >
              {/* Left Column (54%) */}
              <div className="w-[946px] shrink-0 h-full flex flex-col justify-between py-[12px]">
                {/* Brand Lockup */}
                <div className="flex items-center gap-[24px]">
                  <img
                    src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                    alt={MI_VALLE_BRAND.name}
                    loading="eager"
                    className="w-[112px] h-[112px] object-contain shrink-0 drop-shadow-[0_10px_28px_rgba(0,0,0,0.75)]"
                  />
                  <div>
                    <p className="text-[28px] font-black tracking-[0.08em] uppercase text-[#FAF7F2] leading-tight">
                      {MI_VALLE_BRAND.name}
                    </p>
                    <p className="mt-[4px] text-[22px] font-medium text-[#B5AEA6]">
                      {MI_VALLE_BRAND.tagline}
                    </p>
                  </div>
                </div>

                {/* Dish Eyebrow + 92px Headline + 34px Subtitle */}
                <div>
                  <div className="inline-flex items-center gap-[14px]">
                    <span className="h-[4px] w-[42px] rounded-full bg-[#E5B53B]" />
                    <span className="text-[26px] font-extrabold tracking-[0.18em] uppercase text-[#E5B53B]">
                      {currentSlide.eyebrow}
                    </span>
                  </div>

                  <h1 className="mt-[22px] text-[92px] font-black leading-[1.03] tracking-[-0.025em] text-[#FAF7F2]">
                    {currentSlide.headline}
                  </h1>

                  <p className="mt-[26px] text-[34px] leading-[1.35] font-medium text-[#D4CEC6] max-w-[880px]">
                    {currentSlide.subtitle}
                  </p>
                </div>

                {/* Giant 108px Gold Price Badge + Clean Footer Line */}
                <div>
                  {currentSlide.priceHighlight && (
                    <div className="inline-flex items-baseline gap-[18px] rounded-[28px] bg-[#161513] border-2 border-[#E5B53B]/75 px-[42px] py-[22px] shadow-[0_24px_60px_rgba(229,181,59,0.16)]">
                      <span className="text-[108px] font-black leading-none tabular-nums text-[#F6D36B]">
                        {currentSlide.priceHighlight}
                      </span>
                      {currentSlide.priceUnit && (
                        <span className="text-[44px] font-extrabold leading-none text-[#E5B53B]">
                          {currentSlide.priceUnit}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="mt-[24px] flex items-center gap-[18px] text-[20px] font-medium text-[#9A938B]">
                    <span>{MI_VALLE_BRAND.address}</span>
                    <span className="text-white/25">·</span>
                    <span className="font-semibold text-[#E5B53B]">
                      {MI_VALLE_BRAND.demoBadge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column (46%): Full-Height Real Dish Photo with Ken Burns */}
              <div className="flex-1 h-full relative rounded-[40px] overflow-hidden border-2 border-[#E5B53B]/45 bg-[#141418] shadow-[0_32px_90px_rgba(0,0,0,0.8)]">
                <img
                  key={`${currentSlide.imageFile}-${cycleKey}`}
                  src={`/images/mi-valle/${currentSlide.imageFile}`}
                  alt={currentSlide.headline}
                  loading="eager"
                  className={`w-full h-full object-cover object-center brightness-[1.04] saturate-[1.08] mv-ken-burns-tv ${
                    isPaused ? 'mv-paused' : ''
                  }`}
                />
                {/* Subtle Editorial Rim Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,11,13,0.18) 0%, rgba(11,11,13,0) 35%, rgba(11,11,13,0.34) 100%)',
                  }}
                />
              </div>
            </div>
          ) : (
            /* Slide 3: Full-Bleed Atmospheric Desayuno + Crisp White 400px QR Card */
            <div
              key={`${currentSlide.id}-${cycleKey}`}
              data-testid="tv-active-slide"
              data-slide-id={currentSlide.id}
              className={`relative z-10 w-full h-full ${
                isPaused ? '' : 'mv-slide-enter'
              }`}
            >
              {/* Atmospheric Background Photo */}
              <img
                key={`${currentSlide.imageFile}-${cycleKey}`}
                src={`/images/mi-valle/${currentSlide.imageFile}`}
                alt={currentSlide.headline}
                loading="eager"
                className={`absolute inset-0 w-full h-full object-cover object-center mv-ken-burns-tv ${
                  isPaused ? 'mv-paused' : ''
                }`}
              />

              {/* Dark Editorial Scrim (rgba(11,11,13,0.80) base) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(100deg, rgba(11,11,13,0.92) 0%, rgba(11,11,13,0.82) 56%, rgba(11,11,13,0.76) 100%)',
                }}
              />

              {/* Foreground Split Content */}
              <div className="relative z-10 flex w-full h-full px-[92px] pt-[74px] pb-[84px] items-center justify-between gap-[72px]">
                {/* Left Copy Block */}
                <div className="flex-1 min-w-0 h-full flex flex-col justify-between py-[18px]">
                  <div className="flex items-center gap-[24px]">
                    <img
                      src={`/images/mi-valle/${MI_VALLE_BRAND.logoFile}`}
                      alt={MI_VALLE_BRAND.name}
                      loading="eager"
                      className="w-[116px] h-[116px] object-contain shrink-0 drop-shadow-[0_10px_28px_rgba(0,0,0,0.8)]"
                    />
                    <div>
                      <p className="text-[28px] font-black tracking-[0.08em] uppercase text-[#FAF7F2]">
                        {MI_VALLE_BRAND.name}
                      </p>
                      <p className="mt-[4px] text-[22px] font-medium text-[#D4CEC6]">
                        {MI_VALLE_BRAND.address}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-[14px]">
                      <span className="h-[4px] w-[42px] rounded-full bg-[#E5B53B]" />
                      <span className="text-[26px] font-extrabold tracking-[0.18em] uppercase text-[#E5B53B]">
                        {currentSlide.eyebrow}
                      </span>
                    </div>

                    <h1 className="mt-[20px] text-[86px] font-black leading-[1.06] tracking-[-0.025em] text-[#FAF7F2]">
                      {currentSlide.headline}
                    </h1>

                    <p className="mt-[26px] text-[34px] leading-[1.38] font-medium text-[#E5DFD7] max-w-[980px]">
                      {currentSlide.subtitle}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-[12px] self-start rounded-full bg-[#141418]/90 border border-[#E5B53B]/45 px-[28px] py-[12px] text-[24px] font-bold text-[#F6D36B]">
                    <Sparkles className="w-[24px] h-[24px]" />
                    <span>{MI_VALLE_BRAND.demoBadge}</span>
                  </div>
                </div>

                {/* Right Pure-White QR Card */}
                <div className="shrink-0 flex flex-col items-center justify-center">
                  <div
                    data-testid="tv-qr-card"
                    className="bg-white p-[32px] rounded-[36px] shadow-[0_32px_90px_rgba(0,0,0,0.8)] flex flex-col items-center"
                  >
                    <img
                      src={`/images/mi-valle/${MI_VALLE_BRAND.qrFile}`}
                      alt="Escanea el código QR de Mi Valle Café Bar"
                      loading="eager"
                      className="w-[400px] h-[400px] block"
                    />
                    <p className="mt-[22px] text-[24px] font-black tracking-[0.14em] uppercase text-[#141418]">
                      APUNTA CON TU CÁMARA
                    </p>
                    <p className="mt-[6px] text-[16px] font-semibold text-[#52525B]">
                      fluxo-gastro.vercel.app/demo/mi-valle
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom 3-Segment Progress Bar (8px tall) */}
          <div
            aria-label="Progreso de presentación"
            className="absolute bottom-[28px] left-[84px] right-[84px] z-20 flex items-center gap-[16px]"
          >
            {MI_VALLE_TV_SLIDES.map((slide, idx) => {
              const isPast = idx < activeSlide;
              const isCurrent = idx === activeSlide;
              return (
                <div
                  key={slide.id}
                  className="h-[8px] flex-1 rounded-full bg-white/15 overflow-hidden"
                >
                  {isPast ? (
                    <div className="w-full h-full bg-[#E5B53B]" />
                  ) : isCurrent ? (
                    <div
                      key={`${slide.id}-${cycleKey}`}
                      className={`w-full h-full bg-[#F6D36B] mv-tv-progress ${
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

      {/* Discreet Tap-to-Reveal HUD (native viewport scale so tappable on iPhone landscape & TV) */}
      <div
        data-testid="tv-hud"
        aria-hidden={!hudVisible}
        onClick={(event) => event.stopPropagation()}
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-opacity duration-200 ${
          hudVisible
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#141418]/95 border border-white/15 px-2.5 py-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.75)]">
          <button
            type="button"
            onClick={goPrev}
            data-testid="tv-prev"
            aria-label="Slide anterior"
            className="w-9 h-9 rounded-full bg-[#1C1C22] border border-white/10 text-[#FAF7F2] flex items-center justify-center hover:border-[#E5B53B]/60 active:scale-95 transition-transform"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePause}
            data-testid="tv-play-pause"
            aria-label={isPaused ? 'Reanudar bucle TV' : 'Pausar bucle TV'}
            className="w-9 h-9 rounded-full bg-[#E5B53B] text-[#0B0B0D] flex items-center justify-center hover:bg-[#F6D36B] active:scale-95 transition-transform"
          >
            {isPaused ? (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            ) : (
              <Pause className="w-4 h-4 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={goNext}
            data-testid="tv-next"
            aria-label="Siguiente slide"
            className="w-9 h-9 rounded-full bg-[#1C1C22] border border-white/10 text-[#FAF7F2] flex items-center justify-center hover:border-[#E5B53B]/60 active:scale-95 transition-transform"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="px-2 text-[11.5px] font-bold tabular-nums text-[#D4CEC6]">
            {activeSlide + 1} / {totalSlides}
          </span>

          <Link
            href="/demo/mi-valle"
            data-testid="tv-back-link"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1C22] border border-[#E5B53B]/45 px-3 py-1.5 text-[11.5px] font-bold text-[#F6D36B] hover:bg-[#E5B53B] hover:text-[#0B0B0D] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver a Carta QR
          </Link>
        </div>
      </div>
    </div>
  );
}
