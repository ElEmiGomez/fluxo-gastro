import React from 'react';
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  MI_VALLE_BRAND,
  MI_VALLE_TV_SLIDES,
  type MiValleTvSlide,
} from '../../data/mi-valle-demo';
import { CutTransitionWrapper } from '../components/CutTransitionWrapper';
import { SoundEffects, type SoundCue } from '../components/SoundEffects';
import { MASTER_SPRING_CONFIG } from '../constants';

const SLIDE_DURATION = 420; // 7.00s @ 60fps = 14 beats @ 120 BPM
const TOTAL_TV_FRAMES = SLIDE_DURATION * 3; // 1260 frames = 21.00s

const TV_CUT_FRAMES = [SLIDE_DURATION, SLIDE_DURATION * 2]; // [420, 840]

const TV_SFX_CUES: SoundCue[] = [
  { frame: 420, type: 'whoosh', volume: 0.45 },
  { frame: 840, type: 'whoosh', volume: 0.45 },
  { frame: 870, type: 'chime', volume: 0.35 },
];

const { palette } = MI_VALLE_BRAND;

const FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

interface DishTvSlideProps {
  slide: MiValleTvSlide;
  slideNumber: number;
  scaleFrom: number;
  scaleTo: number;
  panXFrom: number;
  panXTo: number;
  panYFrom?: number;
  panYTo?: number;
  objectPosition?: string;
}

const DishTvSlide: React.FC<DishTvSlideProps> = ({
  slide,
  slideNumber,
  scaleFrom,
  scaleTo,
  panXFrom,
  panXTo,
  panYFrom = 0,
  panYTo = 0,
  objectPosition = 'center center',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered organic spring entrances aligned to 120 BPM (0 / 15 / 30 / 45 frames)
  const eyebrowSpring = spring({
    frame,
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const headlineSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const subtitleSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const priceSpring = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const frameCardSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: MASTER_SPRING_CONFIG,
  });

  const eyebrowOpacity = Math.max(
    0,
    interpolate(eyebrowSpring, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const eyebrowY = interpolate(eyebrowSpring, [0, 1], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const headlineOpacity = Math.max(
    0,
    interpolate(headlineSpring, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const headlineY = interpolate(headlineSpring, [0, 1], [36, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subtitleOpacity = Math.max(
    0,
    interpolate(subtitleSpring, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const subtitleY = interpolate(subtitleSpring, [0, 1], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const priceBaseScale = Math.max(
    0,
    interpolate(priceSpring, [0, 1], [0.86, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const priceBreath =
    frame > 75 ? Math.sin((frame - 75) / 34) * 0.012 : 0;
  const priceScale = Math.max(0, priceBaseScale + priceBreath);
  const priceOpacity = Math.max(
    0,
    interpolate(priceSpring, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const photoCardScale = Math.max(
    0,
    interpolate(frameCardSpring, [0, 1], [0.95, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const photoCardOpacity = Math.max(
    0,
    interpolate(frameCardSpring, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Continuous smooth Ken Burns motion (Golden Rule: nothing fully stops)
  const imgScale = Math.max(
    0,
    interpolate(frame, [0, SLIDE_DURATION], [scaleFrom, scaleTo], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const imgPanX = interpolate(frame, [0, SLIDE_DURATION], [panXFrom, panXTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const imgPanY = interpolate(frame, [0, SLIDE_DURATION], [panYFrom, panYTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      {/* Subtle warm radial ambient lighting (no blur filters on elements) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 20% 28%, rgba(229, 181, 59, 0.13) 0%, transparent 50%), radial-gradient(circle at 78% 52%, rgba(229, 181, 59, 0.15) 0%, transparent 52%)',
        }}
      />

      {/* Main Split Editorial Layout: Left 54% Copy + Price | Right 46% Dish Photo */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'stretch',
          paddingTop: 64,
          paddingBottom: 78,
          paddingLeft: 92,
          paddingRight: 84,
          boxSizing: 'border-box',
        }}
      >
        {/* LEFT COLUMN (54%) */}
        <div
          style={{
            width: '54%',
            paddingRight: 56,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
            minWidth: 0,
          }}
        >
          {/* Brand Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 22,
            }}
          >
            <Img
              src={staticFile(`images/mi-valle/${MI_VALLE_BRAND.logoFile}`)}
              style={{
                width: 120,
                height: 120,
                objectFit: 'contain',
                filter: 'drop-shadow(0 8px 22px rgba(0, 0, 0, 0.65))',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  color: palette.textPrimary,
                  textTransform: 'uppercase',
                }}
              >
                {MI_VALLE_BRAND.name}
              </span>
              <span
                style={{
                  fontSize: 19,
                  fontWeight: 600,
                  color: palette.goldSoft,
                  letterSpacing: '0.02em',
                }}
              >
                {MI_VALLE_BRAND.tagline}
              </span>
            </div>
          </div>

          {/* Central Hero Copy (Legible at 4 meters) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              marginTop: -8,
            }}
          >
            {/* Eyebrow Pill */}
            <div
              style={{
                opacity: eyebrowOpacity,
                transform: `translate3d(0, ${eyebrowY.toFixed(2)}px, 0)`,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(229, 181, 59, 0.12)',
                border: '1.5px solid rgba(229, 181, 59, 0.5)',
                borderRadius: 999,
                padding: '10px 26px',
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: palette.gold,
                  display: 'inline-block',
                }}
              />
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '0.2em',
                  color: palette.goldSoft,
                  textTransform: 'uppercase',
                }}
              >
                {slide.eyebrow}
              </span>
            </div>

            {/* Giant 88px Bold Dish Headline */}
            <h1
              className="leading-snug tracking-tight text-balance"
              style={{
                opacity: headlineOpacity,
                transform: `translate3d(0, ${headlineY.toFixed(2)}px, 0)`,
                fontSize: 88,
                fontWeight: 900,
                lineHeight: 1.04,
                letterSpacing: '-0.028em',
                color: palette.textPrimary,
                margin: 0,
                maxWidth: 920,
              }}
            >
              {slide.headline}
            </h1>

            {/* Appetizing 34px Subtitle */}
            <p
              className="leading-snug text-balance"
              style={{
                opacity: subtitleOpacity,
                transform: `translate3d(0, ${subtitleY.toFixed(2)}px, 0)`,
                fontSize: 34,
                fontWeight: 500,
                lineHeight: 1.35,
                color: palette.textSecondary,
                margin: '24px 0 0 0',
                maxWidth: 820,
              }}
            >
              {slide.subtitle}
            </p>
          </div>

          {/* Bottom Giant Gold Price Pill + Discreet Slide Tag */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            {slide.priceHighlight && (
              <div
                style={{
                  opacity: priceOpacity,
                  transform: `scale(${priceScale.toFixed(4)})`,
                  transformOrigin: 'left center',
                  display: 'inline-flex',
                  alignItems: 'baseline',
                  gap: 16,
                  padding: '24px 48px',
                  borderRadius: 34,
                  background:
                    'linear-gradient(135deg, #F6D36B 0%, #E5B53B 55%, #CC9924 100%)',
                  boxShadow:
                    '0 22px 60px rgba(229, 181, 59, 0.28), inset 0 2px 0 rgba(255, 255, 255, 0.45)',
                }}
              >
                <span
                  className="tabular-nums"
                  style={{
                    fontSize: 104,
                    fontWeight: 900,
                    lineHeight: 0.96,
                    letterSpacing: '-0.035em',
                    color: palette.bg,
                  }}
                >
                  {slide.priceHighlight}
                </span>
                {slide.priceUnit && (
                  <span
                    style={{
                      fontSize: 42,
                      fontWeight: 800,
                      color: 'rgba(11, 11, 13, 0.8)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {slide.priceUnit}
                  </span>
                )}
              </div>
            )}

            <span
              className="tabular-nums"
              style={{
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.18em',
                color: 'rgba(181, 174, 166, 0.65)',
                paddingBottom: 12,
              }}
            >
              {`0${slideNumber} / 03`}
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN (46%): Single Star Dish Frame with Smooth Ken Burns */}
        <div
          style={{
            width: '46%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              opacity: photoCardOpacity,
              transform: `scale(${photoCardScale.toFixed(4)})`,
              width: '100%',
              height: 896,
              borderRadius: 42,
              overflow: 'hidden',
              position: 'relative',
              backgroundColor: palette.surface,
              border: '2px solid rgba(229, 181, 59, 0.42)',
              boxShadow:
                '0 34px 86px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(255, 255, 255, 0.06)',
            }}
          >
            <Img
              src={staticFile(`images/mi-valle/${slide.imageFile}`)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition,
                transform: `translate3d(${imgPanX.toFixed(2)}px, ${imgPanY.toFixed(2)}px, 0) scale(${imgScale.toFixed(4)})`,
              }}
            />

            {/* Subtle editorial warm edge vignette */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(11, 11, 13, 0.14) 0%, transparent 25%, transparent 74%, rgba(11, 11, 13, 0.42) 100%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

interface QrBridgeTvSlideProps {
  slide: MiValleTvSlide;
}

const QrBridgeTvSlide: React.FC<QrBridgeTvSlideProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Atmospheric background zoom (1.03 -> 1.08)
  const bgScale = Math.max(
    0,
    interpolate(frame, [0, SLIDE_DURATION], [1.03, 1.08], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Left editorial copy entrance
  const leftSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const leftOpacity = Math.max(
    0,
    interpolate(leftSpring, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const leftY = interpolate(leftSpring, [0, 1], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // White QR card enters cleanly at local frame 30 (= global 870, synced to chime SFX)
  const qrSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const qrOpacity = Math.max(
    0,
    interpolate(qrSpring, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const qrScale = Math.max(
    0,
    interpolate(qrSpring, [0, 1], [0.82, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const qrFloatY = frame > 60 ? Math.sin((frame - 60) / 36) * 5 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      {/* Full-bleed atmospheric breakfast background */}
      <Img
        src={staticFile(`images/mi-valle/${slide.imageFile}`)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          transform: `scale(${bgScale.toFixed(4)})`,
        }}
      />

      {/* Dark editorial scrim (~0.82 opacity) with warm left contrast */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(108deg, rgba(11, 11, 13, 0.90) 0%, rgba(11, 11, 13, 0.82) 56%, rgba(11, 11, 13, 0.78) 100%)',
        }}
      />

      {/* Subtle gold radial highlight behind the QR card */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 75% 50%, rgba(229, 181, 59, 0.18) 0%, transparent 45%)',
        }}
      />

      {/* Content Row */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 64,
          paddingBottom: 78,
          paddingLeft: 96,
          paddingRight: 96,
          boxSizing: 'border-box',
          gap: 56,
        }}
      >
        {/* LEFT COLUMN (56%): Brand + Giant Headline + Subtitle + Fluxo Signature */}
        <div
          style={{
            width: '56%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            opacity: leftOpacity,
            transform: `translate3d(0, ${leftY.toFixed(2)}px, 0)`,
            minWidth: 0,
          }}
        >
          {/* Logo + Eyebrow */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              marginBottom: 34,
            }}
          >
            <Img
              src={staticFile(`images/mi-valle/${MI_VALLE_BRAND.logoFile}`)}
              style={{
                width: 128,
                height: 128,
                objectFit: 'contain',
                filter: 'drop-shadow(0 10px 28px rgba(0, 0, 0, 0.7))',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span
                style={{
                  fontSize: 21,
                  fontWeight: 800,
                  letterSpacing: '0.2em',
                  color: palette.goldSoft,
                  textTransform: 'uppercase',
                }}
              >
                {slide.eyebrow}
              </span>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: palette.textSecondary,
                }}
              >
                {MI_VALLE_BRAND.address}
              </span>
            </div>
          </div>

          {/* Giant 84px Headline */}
          <h1
            className="leading-snug tracking-tight text-balance"
            style={{
              fontSize: 84,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.028em',
              color: palette.textPrimary,
              margin: 0,
              maxWidth: 960,
            }}
          >
            {slide.headline}
          </h1>

          {/* 32px Categories Subtitle */}
          <p
            className="leading-snug text-balance"
            style={{
              fontSize: 32,
              fontWeight: 500,
              lineHeight: 1.38,
              color: '#DDD6CC',
              margin: '28px 0 0 0',
              maxWidth: 880,
            }}
          >
            {slide.subtitle}
          </p>

          {/* Demo interactiva · by Fluxo Pill */}
          <div
            style={{
              marginTop: 42,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              backgroundColor: 'rgba(20, 20, 24, 0.92)',
              border: '1.5px solid rgba(229, 181, 59, 0.45)',
              borderRadius: 999,
              padding: '14px 28px',
            }}
          >
            <Img
              src={staticFile('icon.svg')}
              style={{ width: 30, height: 30, display: 'block' }}
            />
            <span
              style={{
                fontSize: 23,
                fontWeight: 800,
                color: palette.textPrimary,
                letterSpacing: '0.02em',
              }}
            >
              {MI_VALLE_BRAND.demoBadge}
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN (42%): Pure-White Scannable QR Card */}
        <div
          style={{
            width: '42%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              opacity: qrOpacity,
              transform: `translate3d(0, ${qrFloatY.toFixed(2)}px, 0) scale(${qrScale.toFixed(4)})`,
              backgroundColor: '#FFFFFF',
              padding: 32,
              borderRadius: 36,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow:
                '0 36px 96px rgba(0, 0, 0, 0.78), 0 0 0 4px rgba(229, 181, 59, 0.65)',
            }}
          >
            <Img
              src={staticFile(`images/mi-valle/${MI_VALLE_BRAND.qrFile}`)}
              style={{
                width: 400,
                height: 400,
                display: 'block',
                imageRendering: 'pixelated',
              }}
            />

            <div
              style={{
                marginTop: 22,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: palette.bg,
                  borderRadius: 999,
                  padding: '10px 24px',
                }}
              >
                {/* Crisp inline camera viewfinder icon */}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={palette.gold}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                  <circle cx="12" cy="13" r="3" />
                </svg>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    letterSpacing: '0.13em',
                    color: '#FFFFFF',
                  }}
                >
                  APUNTA CON TU CÁMARA
                </span>
              </div>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: '#52525B',
                  marginTop: 4,
                }}
              >
                Carta digital interactiva · Sin descargas
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene_MiValleTV16x9: React.FC = () => {
  const frame = useCurrentFrame();

  const slide1 = MI_VALLE_TV_SLIDES[0];
  const slide2 = MI_VALLE_TV_SLIDES[1];
  const slide3 = MI_VALLE_TV_SLIDES[2];

  const activeSlideIndex = Math.min(2, Math.floor(frame / SLIDE_DURATION));
  const localSlideFrame = frame - activeSlideIndex * SLIDE_DURATION;
  const activeSlideProgress = Math.max(
    0,
    Math.min(1, localSlideFrame / SLIDE_DURATION)
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        overflow: 'hidden',
      }}
    >
      {/* Explicit Mi Valle SFX Cues (Zero Jara Tusas fallback) */}
      <SoundEffects enableSfx cues={TV_SFX_CUES} />

      {/* Root Optical Cut Transition Wrapper */}
      <CutTransitionWrapper cutFrames={TV_CUT_FRAMES} windowSeconds={0.14}>
        {/* Slide 1 (0 - 420): Empanadas Colombianas */}
        <Sequence from={0} durationInFrames={SLIDE_DURATION}>
          <DishTvSlide
            slide={slide1}
            slideNumber={1}
            scaleFrom={1.02}
            scaleTo={1.11}
            panXFrom={-14}
            panXTo={14}
            objectPosition="center center"
          />
        </Sequence>

        {/* Slide 2 (420 - 840): Salchipapas Especiales */}
        <Sequence from={SLIDE_DURATION} durationInFrames={SLIDE_DURATION}>
          <DishTvSlide
            slide={slide2}
            slideNumber={2}
            scaleFrom={1.0}
            scaleTo={1.09}
            panXFrom={10}
            panXTo={-10}
            panYFrom={6}
            panYTo={-6}
            objectPosition="center 56%"
          />
        </Sequence>

        {/* Slide 3 (840 - 1260): Closing QR Bridge */}
        <Sequence from={SLIDE_DURATION * 2} durationInFrames={SLIDE_DURATION}>
          <QrBridgeTvSlide slide={slide3} />
        </Sequence>

        {/* Persistent Top 6px Tricolor Colombia Strip */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            display: 'flex',
            zIndex: 30,
          }}
        >
          <div style={{ flex: 2, backgroundColor: palette.tricolorYellow }} />
          <div style={{ flex: 1, backgroundColor: palette.tricolorBlue }} />
          <div style={{ flex: 1, backgroundColor: palette.tricolorRed }} />
        </div>

        {/* Persistent Bottom 3-Segment Gold Progress Bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            left: 92,
            right: 84,
            height: 7,
            display: 'flex',
            gap: 18,
            zIndex: 30,
          }}
        >
          {[0, 1, 2].map((segIdx) => {
            const fillRatio =
              segIdx < activeSlideIndex
                ? 1
                : segIdx === activeSlideIndex
                  ? activeSlideProgress
                  : 0;
            return (
              <div
                key={`tv-progress-${segIdx}`}
                style={{
                  flex: 1,
                  height: '100%',
                  borderRadius: 999,
                  backgroundColor: 'rgba(250, 247, 242, 0.14)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${(fillRatio * 100).toFixed(2)}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${palette.gold} 0%, ${palette.goldSoft} 100%)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </CutTransitionWrapper>
    </AbsoluteFill>
  );
};

export const MI_VALLE_TV_DURATION_FRAMES = TOTAL_TV_FRAMES;
