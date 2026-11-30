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
  MI_VALLE_MENU,
  type MiValleDish,
} from '../../data/mi-valle-demo';
import {
  CutTransitionWrapper,
  seededRandom,
  smoothstep,
} from '../components/CutTransitionWrapper';
import { SoundEffects, type SoundCue } from '../components/SoundEffects';
import { TouchCursor, interpolateCursorArc } from '../components/TouchCursor';
import {
  MASTER_SPRING_CONFIG,
  SAFE_MARGIN_X,
  SAFE_MARGIN_Y,
  TAP_SPRING_CONFIG,
} from '../constants';

const SCENE_1_FRAMES = 270; // 0 - 270 (4.5s | 9 beats)
const SCENE_2_FRAMES = 270; // 270 - 540 (4.5s | 9 beats)
const SCENE_3_FRAMES = 210; // 540 - 750 (3.5s | 7 beats)
const SCENE_4_FRAMES = 150; // 750 - 900 (2.5s | 5 beats)
const TOTAL_CARTA_FRAMES =
  SCENE_1_FRAMES + SCENE_2_FRAMES + SCENE_3_FRAMES + SCENE_4_FRAMES; // 900 frames = 15.00s

const CARTA_CUT_FRAMES = [270, 540, 750];

const CARTA_SFX_CUES: SoundCue[] = [
  { frame: 240, type: 'tap', volume: 0.5 },
  { frame: 270, type: 'whoosh', volume: 0.45 },
  { frame: 300, type: 'pop', volume: 0.35 },
  { frame: 540, type: 'whoosh', volume: 0.45 },
  { frame: 570, type: 'pop', volume: 0.35 },
  { frame: 750, type: 'whoosh', volume: 0.45 },
  { frame: 780, type: 'chime', volume: 0.4 },
];

const { palette } = MI_VALLE_BRAND;

const FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

const COMPACT_CATEGORY_PILLS = [
  'Destacados',
  'Antojitos',
  'Platos',
  'Bebidas',
] as const;

// Deterministic golden dust particles for Closing Lockup (ZERO Math.random)
const CLOSING_PARTICLES = (() => {
  const rng = seededRandom(20261130);
  return Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: 110 + rng() * 860,
    y: 180 + rng() * 1540,
    size: 4 + rng() * 6,
    speedY: 0.25 + rng() * 0.45,
    phase: rng() * Math.PI * 2,
    alpha: 0.16 + rng() * 0.26,
  }));
})();

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 1 (0 - 270): Full-bleed Dark Mobile Carta UI + Bezier TouchCursor
 * ─────────────────────────────────────────────────────────────────────────── */
const CartaHomeScene: React.FC<{
  empanadas: MiValleDish;
  salchipapas: MiValleDish;
}> = ({ empanadas, salchipapas }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous gentle camera push-in (Golden Rule: nothing fully stops)
  const camProgress = smoothstep(frame / SCENE_1_FRAMES);
  const camScale = Math.max(0, 0.99 + camProgress * 0.03);

  // Staggered spring entrances (0 / 15 / 30 / 45 / 60 frames)
  const headerSpring = spring({ frame, fps, config: MASTER_SPRING_CONFIG });
  const heroSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const pillsSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const card1Spring = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const card2Spring = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: MASTER_SPRING_CONFIG,
  });

  // Hero photo Ken Burns
  const heroImgScale = Math.max(
    0,
    interpolate(frame, [0, SCENE_1_FRAMES], [1.03, 1.11], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const heroImgPanX = interpolate(frame, [0, SCENE_1_FRAMES], [-10, 10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card thumbnails gentle Ken Burns
  const thumbScale = Math.max(
    0,
    interpolate(frame, [0, SCENE_1_FRAMES], [1.02, 1.09], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Tap reaction on Card 1 (Empanadas) cleanly at frame 240
  const tapActive = frame >= 240;
  const card1TapSpring = spring({
    frame: Math.max(0, frame - 240),
    fps,
    config: TAP_SPRING_CONFIG,
  });
  const card1TapScale = tapActive
    ? Math.max(
        0,
        interpolate(card1TapSpring, [0, 0.35, 1], [1, 0.96, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      )
    : 1;

  // TouchCursor quadratic Bezier arc into Empanadas Card 1 center-right (x=640, y=1175)
  const cursorOpacity = Math.max(
    0,
    interpolate(frame, [150, 168], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const cursorPos = interpolateCursorArc(
    frame,
    165,
    234,
    { x: 860, y: 1590 },
    { x: 640, y: 1175 },
    0.16
  );

  const card1Scale = Math.max(
    0,
    interpolate(card1Spring, [0, 1], [0.92, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) * card1TapScale
  );
  const card2Scale = Math.max(
    0,
    interpolate(card2Spring, [0, 1], [0.92, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      {/* Subtle warm radial background lighting */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 18%, rgba(229, 181, 59, 0.12) 0%, transparent 48%), radial-gradient(circle at 50% 88%, rgba(229, 181, 59, 0.08) 0%, transparent 44%)',
        }}
      />

      {/* Camera-transformed 1080x1920 layer containing BOTH UI and TouchCursor in identical coordinate space */}
      <div
        style={{
          position: 'relative',
          width: 1080,
          height: 1920,
          transform: `scale(${camScale.toFixed(4)})`,
          transformOrigin: '50% 60%',
        }}
      >
        {/* Top 6px Tricolor Accent Strip */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            display: 'flex',
          }}
        >
          <div style={{ flex: 2, backgroundColor: palette.tricolorYellow }} />
          <div style={{ flex: 1, backgroundColor: palette.tricolorBlue }} />
          <div style={{ flex: 1, backgroundColor: palette.tricolorRed }} />
        </div>

        {/* SAFE-MARGIN CONTENT WRAPPER (top/bottom >= 120px, left/right >= 80px) */}
        <div
          style={{
            position: 'absolute',
            top: SAFE_MARGIN_Y,
            bottom: SAFE_MARGIN_Y,
            left: SAFE_MARGIN_X,
            right: SAFE_MARGIN_X,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* 1. HEADER ROW (height: 120px) */}
          <div
            style={{
              height: 120,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              opacity: Math.max(0, headerSpring),
              transform: `translate3d(0, ${interpolate(headerSpring, [0, 1], [18, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }).toFixed(2)}px, 0)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, minWidth: 0 }}>
              <Img
                src={staticFile(`images/mi-valle/${MI_VALLE_BRAND.logoFile}`)}
                style={{
                  width: 108,
                  height: 108,
                  objectFit: 'contain',
                  flexShrink: 0,
                  filter: 'drop-shadow(0 6px 16px rgba(0, 0, 0, 0.65))',
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                <span
                  className="tracking-tight"
                  style={{
                    fontSize: 38,
                    fontWeight: 900,
                    color: palette.textPrimary,
                    lineHeight: 1.08,
                  }}
                >
                  {MI_VALLE_BRAND.name}
                </span>
                <span
                  style={{
                    fontSize: 21,
                    fontWeight: 600,
                    color: palette.goldSoft,
                  }}
                >
                  {MI_VALLE_BRAND.tagline}
                </span>
              </div>
            </div>

            {/* Fluxo Demo Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                backgroundColor: palette.surface,
                border: '1.5px solid rgba(229, 181, 59, 0.45)',
                borderRadius: 999,
                padding: '10px 18px',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile('icon.svg')}
                style={{ width: 22, height: 22, display: 'block' }}
              />
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: palette.textPrimary,
                  whiteSpace: 'nowrap',
                }}
              >
                {MI_VALLE_BRAND.demoBadge}
              </span>
            </div>
          </div>

          {/* 2. HERO CARD: Empanadas Colombianas (height: 500px) */}
          <div
            style={{
              marginTop: 26,
              height: 500,
              borderRadius: 36,
              overflow: 'hidden',
              position: 'relative',
              backgroundColor: palette.surface,
              border: '2px solid rgba(229, 181, 59, 0.36)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.68)',
              opacity: Math.max(0, heroSpring),
              transform: `scale(${Math.max(0, interpolate(heroSpring, [0, 1], [0.94, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })).toFixed(4)})`,
            }}
          >
            <Img
              src={staticFile(`images/mi-valle/${empanadas.imageFile}`)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
                transform: `translate3d(${heroImgPanX.toFixed(2)}px, 0, 0) scale(${heroImgScale.toFixed(4)})`,
              }}
            />

            {/* Editorial Dark Bottom Scrim */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(11, 11, 13, 0.35) 0%, rgba(11, 11, 13, 0.1) 42%, rgba(11, 11, 13, 0.92) 100%)',
              }}
            />

            {/* Top Hero Badges */}
            <div
              style={{
                position: 'absolute',
                top: 24,
                left: 26,
                right: 26,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  backgroundColor: palette.gold,
                  color: palette.bg,
                  fontSize: 19,
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '9px 20px',
                  borderRadius: 999,
                }}
              >
                ★ {empanadas.badge}
              </span>
              <span
                style={{
                  backgroundColor: 'rgba(11, 11, 13, 0.86)',
                  border: '1.5px solid rgba(250, 247, 242, 0.24)',
                  color: palette.textPrimary,
                  fontSize: 18,
                  fontWeight: 700,
                  padding: '9px 18px',
                  borderRadius: 999,
                }}
              >
                Carta en movimiento
              </span>
            </div>

            {/* Bottom Hero Overlay Copy */}
            <div
              style={{
                position: 'absolute',
                bottom: 26,
                left: 28,
                right: 28,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
                <span
                  className="leading-snug tracking-tight"
                  style={{
                    fontSize: 46,
                    fontWeight: 900,
                    color: palette.textPrimary,
                    lineHeight: 1.06,
                  }}
                >
                  {empanadas.name}
                </span>
                <span
                  style={{
                    fontSize: 23,
                    fontWeight: 500,
                    color: '#DFD9D0',
                  }}
                >
                  Crujientes de maíz recién hechas con ají casero
                </span>
              </div>

              <div
                style={{
                  backgroundColor: palette.gold,
                  color: palette.bg,
                  borderRadius: 22,
                  padding: '12px 22px',
                  display: 'inline-flex',
                  alignItems: 'baseline',
                  gap: 6,
                  flexShrink: 0,
                }}
              >
                <span
                  className="tabular-nums"
                  style={{ fontSize: 38, fontWeight: 900, lineHeight: 1 }}
                >
                  {empanadas.priceLabel}
                </span>
                <span style={{ fontSize: 20, fontWeight: 800 }}>
                  {empanadas.priceUnit}
                </span>
              </div>
            </div>
          </div>

          {/* 3. CATEGORY PILLS ROW (height: 70px) */}
          <div
            style={{
              marginTop: 28,
              height: 70,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              opacity: Math.max(0, pillsSpring),
              transform: `translate3d(0, ${interpolate(pillsSpring, [0, 1], [16, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }).toFixed(2)}px, 0)`,
            }}
          >
            {COMPACT_CATEGORY_PILLS.map((label, idx) => {
              const isActive = idx === 0;
              return (
                <div
                  key={label}
                  style={{
                    flex: isActive ? 1.25 : 1,
                    height: 62,
                    borderRadius: 999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: isActive ? palette.gold : palette.surface,
                    border: isActive
                      ? `2px solid ${palette.goldSoft}`
                      : '1.5px solid rgba(250, 247, 242, 0.14)',
                    color: isActive ? palette.bg : palette.textSecondary,
                    fontSize: 24,
                    fontWeight: isActive ? 900 : 700,
                  }}
                >
                  {label}
                </div>
              );
            })}
          </div>

          {/* 4. SECTION TITLE */}
          <div
            style={{
              marginTop: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: '0.16em',
                color: palette.goldSoft,
                textTransform: 'uppercase',
              }}
            >
              DESTACADOS EN BARRA
            </span>
            <span
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: palette.textSecondary,
              }}
            >
              Toca un plato para abrir Reel
            </span>
          </div>

          {/* 5. TWO CRISP REAL DISH CARDS */}
          <div
            style={{
              marginTop: 22,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {/* CARD 1: Empanadas Colombianas (y = ~980..1336 in 1080x1920 canvas -> tap target 640, 1175) */}
            <div
              style={{
                height: 356,
                borderRadius: 32,
                backgroundColor: tapActive ? '#1F1D18' : palette.surface,
                border: tapActive
                  ? `2.5px solid ${palette.goldSoft}`
                  : '1.5px solid rgba(229, 181, 59, 0.34)',
                boxShadow: tapActive
                  ? '0 22px 54px rgba(229, 181, 59, 0.25)'
                  : '0 16px 40px rgba(0, 0, 0, 0.5)',
                padding: 22,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'stretch',
                gap: 26,
                boxSizing: 'border-box',
                opacity: Math.max(0, card1Spring),
                transform: `scale(${card1Scale.toFixed(4)})`,
              }}
            >
              <div
                style={{
                  width: 304,
                  height: '100%',
                  borderRadius: 24,
                  overflow: 'hidden',
                  flexShrink: 0,
                  backgroundColor: palette.surfaceElevated,
                }}
              >
                <Img
                  src={staticFile(`images/mi-valle/${empanadas.imageFile}`)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${thumbScale.toFixed(4)})`,
                  }}
                />
              </div>

              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  paddingTop: 6,
                  paddingBottom: 6,
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 18,
                      fontWeight: 800,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: palette.goldSoft,
                      marginBottom: 10,
                    }}
                  >
                    {empanadas.badge}
                  </span>
                  <h2
                    className="leading-snug tracking-tight"
                    style={{
                      fontSize: 38,
                      fontWeight: 900,
                      color: palette.textPrimary,
                      lineHeight: 1.1,
                      margin: 0,
                    }}
                  >
                    {empanadas.name}
                  </h2>
                  <p
                    className="line-clamp-2 leading-snug"
                    style={{
                      fontSize: 23,
                      fontWeight: 500,
                      color: palette.textSecondary,
                      lineHeight: 1.35,
                      margin: '12px 0 0 0',
                    }}
                  >
                    {empanadas.shortDescription}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <span
                      className="tabular-nums"
                      style={{
                        fontSize: 44,
                        fontWeight: 900,
                        color: palette.gold,
                        lineHeight: 1,
                      }}
                    >
                      {empanadas.priceLabel}
                    </span>
                    <span
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        color: palette.textSecondary,
                      }}
                    >
                      {empanadas.priceUnit}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: palette.goldSoft,
                      backgroundColor: 'rgba(229, 181, 59, 0.14)',
                      border: '1.5px solid rgba(229, 181, 59, 0.45)',
                      borderRadius: 999,
                      padding: '10px 20px',
                    }}
                  >
                    Ver Reel →
                  </span>
                </div>
              </div>
            </div>

            {/* CARD 2: Salchipapas Especiales */}
            <div
              style={{
                height: 356,
                borderRadius: 32,
                backgroundColor: palette.surface,
                border: '1.5px solid rgba(250, 247, 242, 0.12)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)',
                padding: 22,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'stretch',
                gap: 26,
                boxSizing: 'border-box',
                opacity: Math.max(0, card2Spring),
                transform: `scale(${card2Scale.toFixed(4)})`,
              }}
            >
              <div
                style={{
                  width: 304,
                  height: '100%',
                  borderRadius: 24,
                  overflow: 'hidden',
                  flexShrink: 0,
                  backgroundColor: palette.surfaceElevated,
                }}
              >
                <Img
                  src={staticFile(`images/mi-valle/${salchipapas.imageFile}`)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 56%',
                    transform: `scale(${thumbScale.toFixed(4)})`,
                  }}
                />
              </div>

              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  paddingTop: 6,
                  paddingBottom: 6,
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 18,
                      fontWeight: 800,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: palette.goldSoft,
                      marginBottom: 10,
                    }}
                  >
                    {salchipapas.badge}
                  </span>
                  <h2
                    className="leading-snug tracking-tight"
                    style={{
                      fontSize: 38,
                      fontWeight: 900,
                      color: palette.textPrimary,
                      lineHeight: 1.1,
                      margin: 0,
                    }}
                  >
                    {salchipapas.name}
                  </h2>
                  <p
                    className="line-clamp-2 leading-snug"
                    style={{
                      fontSize: 23,
                      fontWeight: 500,
                      color: palette.textSecondary,
                      lineHeight: 1.35,
                      margin: '12px 0 0 0',
                    }}
                  >
                    {salchipapas.shortDescription}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    className="tabular-nums"
                    style={{
                      fontSize: 44,
                      fontWeight: 900,
                      color: palette.gold,
                      lineHeight: 1,
                    }}
                  >
                    {salchipapas.priceLabel}
                  </span>

                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: palette.textSecondary,
                      backgroundColor: palette.surfaceElevated,
                      border: '1.5px solid rgba(250, 247, 242, 0.14)',
                      borderRadius: 999,
                      padding: '10px 20px',
                    }}
                  >
                    Ver Reel →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TouchCursor in exact same coordinate space & timeline, tapping at frame 240 */}
        <TouchCursor
          x={cursorPos.x}
          y={cursorPos.y}
          tapFrame={240}
          opacity={cursorOpacity}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────────────────────────────────────────────────────────
 * SCENES 2 & 3: Full-Screen Vertical Reel Detail View (Empanadas & Salchipapas)
 * ─────────────────────────────────────────────────────────────────────────── */
interface DishReelSceneProps {
  dish: MiValleDish;
  segmentIndex: 0 | 1;
  durationFrames: number;
  scaleTo: number;
  objectPosition: string;
}

const DishReelScene: React.FC<DishReelSceneProps> = ({
  dish,
  segmentIndex,
  durationFrames,
  scaleTo,
  objectPosition,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous vertical Ken Burns (never stops)
  const bgScale = Math.max(
    0,
    interpolate(frame, [0, durationFrames], [1.02, scaleTo], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const bgPanY = interpolate(frame, [0, durationFrames], [16, -18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Staggered entrances: badge(0), title+desc(15), price+allergens(30 -> synced with pop SFX!)
  const badgeSpring = spring({ frame, fps, config: MASTER_SPRING_CONFIG });
  const titleSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const priceSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: MASTER_SPRING_CONFIG,
  });

  const badgeOpacity = Math.max(0, badgeSpring);
  const badgeY = interpolate(badgeSpring, [0, 1], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleOpacity = Math.max(0, titleSpring);
  const titleY = interpolate(titleSpring, [0, 1], [34, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const priceOpacity = Math.max(0, priceSpring);
  const priceScale = Math.max(
    0,
    interpolate(priceSpring, [0, 1], [0.85, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) + (frame > 60 ? Math.sin((frame - 60) / 30) * 0.012 : 0)
  );

  const segmentProgress = Math.max(0, Math.min(1, frame / durationFrames));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      {/* Full-bleed vertical dish photo with continuous Ken Burns */}
      <Img
        src={staticFile(`images/mi-valle/${dish.imageFile}`)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          transform: `translate3d(0, ${bgPanY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)})`,
        }}
      />

      {/* Top Scrim for Reel Progress Bar & Brand HUD */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 440,
          background:
            'linear-gradient(180deg, rgba(11, 11, 13, 0.90) 0%, rgba(11, 11, 13, 0.52) 55%, rgba(11, 11, 13, 0) 100%)',
        }}
      />

      {/* Bottom Editorial Scrim for Crisp Typography & Price */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 1060,
          background:
            'linear-gradient(0deg, rgba(11, 11, 13, 0.98) 0%, rgba(11, 11, 13, 0.92) 48%, rgba(11, 11, 13, 0.54) 76%, rgba(11, 11, 13, 0) 100%)',
        }}
      />

      {/* Top 6px Tricolor Accent Strip */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          display: 'flex',
          zIndex: 25,
        }}
      >
        <div style={{ flex: 2, backgroundColor: palette.tricolorYellow }} />
        <div style={{ flex: 1, backgroundColor: palette.tricolorBlue }} />
        <div style={{ flex: 1, backgroundColor: palette.tricolorRed }} />
      </div>

      {/* TOP SAFE-ZONE REEL HUD (strictly >= 120px top, >= 80px sides) */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_MARGIN_Y,
          left: SAFE_MARGIN_X,
          right: SAFE_MARGIN_X,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          zIndex: 20,
        }}
      >
        {/* 2-Segment Reel Progress Bar */}
        <div style={{ display: 'flex', gap: 14, width: '100%' }}>
          {[0, 1].map((idx) => {
            const fill =
              idx < segmentIndex ? 1 : idx === segmentIndex ? segmentProgress : 0;
            return (
              <div
                key={`reel-seg-${idx}`}
                style={{
                  flex: 1,
                  height: 7,
                  borderRadius: 999,
                  backgroundColor: 'rgba(250, 247, 242, 0.26)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${(fill * 100).toFixed(2)}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${palette.gold} 0%, ${palette.goldSoft} 100%)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Mini Brand Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Img
              src={staticFile(`images/mi-valle/${MI_VALLE_BRAND.logoFile}`)}
              style={{
                width: 72,
                height: 72,
                objectFit: 'contain',
                filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.7))',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 900,
                  color: palette.textPrimary,
                  lineHeight: 1.1,
                }}
              >
                {MI_VALLE_BRAND.name}
              </span>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: palette.goldSoft,
                }}
              >
                Carta QR en movimiento
              </span>
            </div>
          </div>

          <div
            className="tabular-nums"
            style={{
              backgroundColor: 'rgba(11, 11, 13, 0.84)',
              border: '1.5px solid rgba(250, 247, 242, 0.24)',
              borderRadius: 999,
              padding: '10px 22px',
              fontSize: 22,
              fontWeight: 800,
              color: palette.textPrimary,
            }}
          >
            {`${segmentIndex + 1} / 2`}
          </div>
        </div>
      </div>

      {/* BOTTOM SAFE-ZONE DISH DETAILS (strictly >= 120px bottom, >= 80px sides) */}
      <div
        style={{
          position: 'absolute',
          bottom: SAFE_MARGIN_Y,
          left: SAFE_MARGIN_X,
          right: SAFE_MARGIN_X,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          zIndex: 20,
        }}
      >
        {/* Gold Star Badge */}
        {dish.badge && (
          <div
            style={{
              opacity: badgeOpacity,
              transform: `translate3d(0, ${badgeY.toFixed(2)}px, 0)`,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              backgroundColor: palette.gold,
              color: palette.bg,
              borderRadius: 999,
              padding: '12px 26px',
              marginBottom: 22,
              boxShadow: '0 10px 28px rgba(229, 181, 59, 0.35)',
            }}
          >
            <span
              style={{
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              ★ {dish.badge}
            </span>
          </div>
        )}

        {/* Dish Headline + 2-Line Appetizing Description */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translate3d(0, ${titleY.toFixed(2)}px, 0)`,
            width: '100%',
          }}
        >
          <h1
            className="leading-snug tracking-tight text-balance"
            style={{
              fontSize: 76,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.026em',
              color: palette.textPrimary,
              margin: 0,
            }}
          >
            {dish.name}
          </h1>

          <p
            className="leading-snug text-balance"
            style={{
              fontSize: 31,
              fontWeight: 500,
              lineHeight: 1.38,
              color: '#E6E0D7',
              margin: '20px 0 0 0',
              maxWidth: 880,
            }}
          >
            {dish.shortDescription}
          </p>
        </div>

        {/* Gold Divider + Allergen Pill + Bold Gold Price */}
        <div
          style={{
            width: '100%',
            marginTop: 30,
            paddingTop: 28,
            borderTop: '1.5px solid rgba(229, 181, 59, 0.34)',
            opacity: priceOpacity,
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
          }}
        >
          {/* Allergen Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
              gap: 12,
              backgroundColor: 'rgba(28, 28, 34, 0.94)',
              border: '1.5px solid rgba(250, 247, 242, 0.18)',
              borderRadius: 18,
              padding: '12px 24px',
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke={palette.goldSoft}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span
              style={{
                fontSize: 23,
                fontWeight: 600,
                color: palette.textSecondary,
              }}
            >
              Alérgenos:
            </span>
            <span
              style={{
                fontSize: 23,
                fontWeight: 800,
                color: palette.textPrimary,
              }}
            >
              {dish.allergens.join(' · ')}
            </span>
          </div>

          {/* Price Highlight Pill + Fluxo Tag */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div
              style={{
                transform: `scale(${priceScale.toFixed(4)})`,
                transformOrigin: 'left center',
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: 12,
                padding: '22px 42px',
                borderRadius: 28,
                background:
                  'linear-gradient(135deg, #F6D36B 0%, #E5B53B 55%, #CC9924 100%)',
                boxShadow:
                  '0 18px 48px rgba(229, 181, 59, 0.34), inset 0 2px 0 rgba(255, 255, 255, 0.45)',
              }}
            >
              <span
                className="tabular-nums"
                style={{
                  fontSize: 78,
                  fontWeight: 900,
                  lineHeight: 0.98,
                  letterSpacing: '-0.03em',
                  color: palette.bg,
                }}
              >
                {dish.priceLabel}
              </span>
              {dish.priceUnit && (
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: 'rgba(11, 11, 13, 0.82)',
                  }}
                >
                  {dish.priceUnit}
                </span>
              )}
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                backgroundColor: 'rgba(20, 20, 24, 0.92)',
                border: '1.5px solid rgba(250, 247, 242, 0.16)',
                borderRadius: 999,
                padding: '12px 22px',
              }}
            >
              <Img
                src={staticFile('icon.svg')}
                style={{ width: 24, height: 24, display: 'block' }}
              />
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: palette.textPrimary,
                }}
              >
                by Fluxo
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 4 (750 - 900): Closing Brand Lockup on #0B0B0D with Radial Gold Glow
 * ─────────────────────────────────────────────────────────────────────────── */
const ClosingLockupScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({ frame, fps, config: MASTER_SPRING_CONFIG });
  const textSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: MASTER_SPRING_CONFIG,
  });
  const footerSpring = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: MASTER_SPRING_CONFIG,
  });

  const logoScale = Math.max(
    0,
    interpolate(logoSpring, [0, 1], [0.74, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const logoFloatY = Math.sin(frame / 22) * 6;

  const textOpacity = Math.max(0, textSpring);
  const textY = interpolate(textSpring, [0, 1], [28, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const footerOpacity = Math.max(0, footerSpring);
  const footerScale = Math.max(
    0,
    interpolate(footerSpring, [0, 1], [0.9, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      {/* Subtle Radial Gold Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 42%, rgba(229, 181, 59, 0.24) 0%, rgba(229, 181, 59, 0.08) 34%, transparent 66%)',
        }}
      />

      {/* Deterministic subtle golden ambient particles */}
      {CLOSING_PARTICLES.map((p) => {
        const yPos = p.y - frame * p.speedY;
        const xOffset = Math.sin(frame / 28 + p.phase) * 8;
        return (
          <div
            key={`closing-p-${p.id}`}
            style={{
              position: 'absolute',
              left: p.x + xOffset,
              top: yPos,
              width: p.size,
              height: p.size,
              borderRadius: 999,
              backgroundColor: palette.goldSoft,
              opacity: p.alpha,
            }}
          />
        );
      })}

      {/* Top 6px Tricolor Accent Strip */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          display: 'flex',
        }}
      >
        <div style={{ flex: 2, backgroundColor: palette.tricolorYellow }} />
        <div style={{ flex: 1, backgroundColor: palette.tricolorBlue }} />
        <div style={{ flex: 1, backgroundColor: palette.tricolorRed }} />
      </div>

      {/* Safe-Zone Centered Brand Lockup */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_MARGIN_Y,
          bottom: SAFE_MARGIN_Y,
          left: SAFE_MARGIN_X,
          right: SAFE_MARGIN_X,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        {/* Crisp Transparent Heart Logo (280px) inside subtle luminous halo */}
        <div
          style={{
            position: 'relative',
            width: 344,
            height: 344,
            borderRadius: 999,
            border: '2px solid rgba(229, 181, 59, 0.36)',
            backgroundColor: 'rgba(20, 20, 24, 0.65)',
            boxShadow: '0 24px 72px rgba(229, 181, 59, 0.22)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: Math.max(0, logoSpring),
            transform: `translate3d(0, ${logoFloatY.toFixed(2)}px, 0) scale(${logoScale.toFixed(4)})`,
          }}
        >
          <Img
            src={staticFile(`images/mi-valle/${MI_VALLE_BRAND.logoFile}`)}
            style={{
              width: 280,
              height: 280,
              objectFit: 'contain',
              filter: 'drop-shadow(0 12px 28px rgba(0, 0, 0, 0.65))',
            }}
          />
        </div>

        {/* Value Prop Headline + Address */}
        <div
          style={{
            marginTop: 54,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: textOpacity,
            transform: `translate3d(0, ${textY.toFixed(2)}px, 0)`,
          }}
        >
          <h1
            className="leading-snug tracking-tight text-balance"
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: palette.textPrimary,
              margin: 0,
              maxWidth: 840,
            }}
          >
            Carta QR interactiva + Pantalla TV
          </h1>

          {/* Mini Colombia Tricolor Accent Divider */}
          <div
            style={{
              marginTop: 34,
              marginBottom: 34,
              width: 140,
              height: 5,
              borderRadius: 999,
              overflow: 'hidden',
              display: 'flex',
            }}
          >
            <div style={{ flex: 2, backgroundColor: palette.tricolorYellow }} />
            <div style={{ flex: 1, backgroundColor: palette.tricolorBlue }} />
            <div style={{ flex: 1, backgroundColor: palette.tricolorRed }} />
          </div>

          <p
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: palette.goldSoft,
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            Rúa de Frei Rosendo Salvado, 6 · Santiago
          </p>
          <p
            style={{
              fontSize: 25,
              fontWeight: 500,
              color: palette.textSecondary,
              margin: '14px 0 0 0',
            }}
          >
            {MI_VALLE_BRAND.tagline} · {MI_VALLE_BRAND.instagramHandle}
          </p>
        </div>

        {/* Fluxo Signature Pill */}
        <div
          style={{
            marginTop: 72,
            opacity: footerOpacity,
            transform: `scale(${footerScale.toFixed(4)})`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            backgroundColor: palette.surface,
            border: '1.5px solid rgba(37, 99, 235, 0.55)',
            borderRadius: 999,
            padding: '18px 36px',
            boxShadow: '0 14px 36px rgba(37, 99, 235, 0.22)',
          }}
        >
          <Img
            src={staticFile('icon.svg')}
            style={{ width: 34, height: 34, display: 'block' }}
          />
          <span
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: palette.textPrimary,
              letterSpacing: '0.02em',
            }}
          >
            {MI_VALLE_BRAND.demoBadge}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene_MiValleCarta9x16: React.FC = () => {
  const empanadas = MI_VALLE_MENU[0];
  const salchipapas = MI_VALLE_MENU[1];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        overflow: 'hidden',
      }}
    >
      {/* Explicit Mi Valle SFX Cues (Zero Jara Tusas fallback) */}
      <SoundEffects enableSfx cues={CARTA_SFX_CUES} />

      {/* Root Optical Cut Transition Wrapper */}
      <CutTransitionWrapper cutFrames={CARTA_CUT_FRAMES} windowSeconds={0.14}>
        {/* Scene 1 (0 - 270): Full-bleed Dark Mobile Carta UI + TouchCursor */}
        <Sequence from={0} durationInFrames={SCENE_1_FRAMES}>
          <CartaHomeScene empanadas={empanadas} salchipapas={salchipapas} />
        </Sequence>

        {/* Scene 2 (270 - 540): Vertical Reel Detail — Empanadas Colombianas */}
        <Sequence from={270} durationInFrames={SCENE_2_FRAMES}>
          <DishReelScene
            dish={empanadas}
            segmentIndex={0}
            durationFrames={SCENE_2_FRAMES}
            scaleTo={1.1}
            objectPosition="center 40%"
          />
        </Sequence>

        {/* Scene 3 (540 - 750): Vertical Reel Detail — Salchipapas Especiales */}
        <Sequence from={540} durationInFrames={SCENE_3_FRAMES}>
          <DishReelScene
            dish={salchipapas}
            segmentIndex={1}
            durationFrames={SCENE_3_FRAMES}
            scaleTo={1.09}
            objectPosition="center 52%"
          />
        </Sequence>

        {/* Scene 4 (750 - 900): Closing Brand Lockup */}
        <Sequence from={750} durationInFrames={SCENE_4_FRAMES}>
          <ClosingLockupScene />
        </Sequence>
      </CutTransitionWrapper>
    </AbsoluteFill>
  );
};

export const MI_VALLE_CARTA_DURATION_FRAMES = TOTAL_CARTA_FRAMES;
