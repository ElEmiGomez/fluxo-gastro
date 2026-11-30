# Demo Comercial Interactiva + TV 16:9 — Mi Valle Café Bar (Fluxo)

> **For agentic workers:** Ejecutar en 2 fases ágiles (Fase 1 secuencial `assets-data`, Fase 2 paralela `web-demo` + `remotion-videos`, cierre `verifier`) usando `/swarm` respetando estrictamente el Doble Gate de `AGENTS.md` §4.

**Goal:** Entregar en menos de 1 hora una demo comercial personalizada para **Mi Valle Café Bar Colombiano** (Santiago de Compostela) compuesta por:
1. **Entregable A (`/demo/mi-valle`):** Carta QR móvil interactiva (`390x844` iPhone) con identidad real, hero animado en movimiento, 4 categorías reales, tarjetas con movimiento GPU en los 4 platos destacados y vista detalle vertical estilo Reel/TikTok.
2. **Entregable B (`/demo/mi-valle/tv`):** Pantalla promocional horizontal `16:9` en bucle infinito de **24 segundos** (`3 × 8s`) con escenario virtual `1920×1080` escalado uniformemente (idéntico en TV y al girar el iPhone en horizontal `844×390`) y QR escaneable hacia `https://fluxo-gastro.vercel.app/demo/mi-valle`.
3. **Respaldo Offline MP4 (Remotion v4):** Dos archivos `.mp4` renderizados a 60 FPS @ 120 BPM (`MiValle_TV_16x9_21s.mp4` y `MiValle_CartaQR_9x16.mp4`) listos para llevar en el iPhone el jueves.

**Architecture:** Activos reales extraídos de `@mivallecafebar` y su carta impresa (`C:\Users\mima7\.gemini\antigravity\brain\51b9e82c-8266-4700-b6e1-f3bc7670e8d7\scratch\mivalle_ig\`) procesados con Python Pillow 12.2.0 + `qrcode` 1.5.4 hacia `public/images/mi-valle/`. Un módulo único puro de TypeScript (`src/data/mi-valle-demo.ts`, sin clases de Tailwind ni imports de Next.js/browser) provee datos, paleta HEX y nombres canónicos `imageFile` a las rutas Next.js (usando `<img>` plano `loading="eager"`) y a las composiciones Remotion (importado por ruta relativa `../../data/mi-valle-demo` y renderizado con `<Img src={staticFile(...)} />`).

**Tech Stack:** Next.js 14.2.23 (App Router), React 18.3, TypeScript 5.7, Tailwind CSS 3.4, Lucide React, `qrcode` 1.5.4, Python Pillow 12.2.0, Remotion 4.0.542 (`--gl=angle`), Playwright (`@playwright/test`).

---

## Global Constraints & Invariants (Auditados por EGM `zoom-out` + `implementation-readiness`)

1. **Cero invención de datos ni precios (`AGENTS.md` §2):**
   - Solo platos y fotos reales de `@mivallecafebar` y precios verificados de su carta impresa (`rg_menu.jpg`):
     - *Empanadas Colombianas*: `2,00 €` (`priceUnit: '/ ud.'`) — **Destacado**
     - *Salchipapas Especiales*: `5,50 €` — **Destacado**
     - *Plátano Maduro Relleno*: `4,10 €` (`priceNote: 'Ref. Aborrajado con Queso'`) — **Destacado**
     - *Desayuno Colombiano*: `Desde 1,50 €` (`priceNote: 'Café 1,50 € · Pandebono 1,50 € · Chocolate con queso 4,50 €'`) — **Destacado**
     - *Papas Rellenas y Antojitos*: `2,30 €` (`priceUnit: '/ ud.'`)
     - *Chicharrón con Patacones*: `Precio en barra`
     - *Sobrebarriga en Salsa Criolla*: `Precio en barra`
     - *Mojarra Frita con Frijoles*: `Precio en barra`
     - *Jugos Naturales en Leche o Agua*: `Precio en barra`
2. **Modalidad Carta Fija / Demo Visual (`AGENTS.md` §2):** Sin carrito, sin botones de añadir pedido, sin llamadas al camarero ni selector de mesa.
3. **Colisiones de Root Layout resueltas explícitamente:**
   - `src/components/legal/CookieConsentBanner.tsx`: añadir `pathname?.startsWith('/demo/mi-valle') ||` a `isMenuOrStaffRoute`.
   - `src/components/common/SecurityProtection.tsx`: omitir la sobreescritura de `document.title = 'Fluxo - Gastronomic System'` cuando `window.location.pathname.startsWith('/demo/mi-valle')`.
   - `src/app/demo/mi-valle/layout.tsx`: exportar `viewport: Viewport = { themeColor: '#0B0B0D', viewportFit: 'cover', width: 'device-width', initialScale: 1, maximumScale: 1, userScalable: false }` y envolver con `min-h-dvh bg-[#0B0B0D] text-[#FAF7F2]` para eliminar barras blancas en iPhone Safari.
4. **Logo Oficial sin Halos (EGM P0):**
   - Origen exacto: `C:\Users\mima7\.gemini\antigravity\brain\51b9e82c-8266-4700-b6e1-f3bc7670e8d7\scratch\mivalle_ig\ig_01.jpg` (corazón tricolor en alta resolución y sin marca de terceros).
   - Recorte cuadrado centrado limpio del emblema (`512x512` `public/images/mi-valle/logo-mi-valle.png`) presentado siempre dentro de un medallón oscuro con anillo dorado (`rounded-full border border-[#E5B53B]/70 bg-[#0B0B0D] overflow-hidden`), eliminando halos JPEG y el riesgo de perforar el negro interior del corazón.
5. **Escenario Virtual 16:9 Uniforme para `/demo/mi-valle/tv` (EGM P0):**
   - Contenedor raíz `fixed inset-0 h-dvh w-screen overflow-hidden bg-[#0B0B0D]` con safe-area padding lateral para Dynamic Island (`env(safe-area-inset-left)` / `env(safe-area-inset-right)`).
   - Dentro, un único lienzo lógico `1920×1080` escalado uniformemente con `transform: scale(s)` (calculado con `ResizeObserver` como `Math.min(availW / 1920, availH / 1080)`). Garantiza **0 desbordamiento** tanto en iPhone horizontal (`844x390`) como en TV `1920x1080`, con encuadre idéntico al vídeo MP4.
   - **1 plato por slide, tipografía gigante legible a 4 metros (`≥ 84px` titular, `≥ 96px` precio oro)** — sin tarjetas flotantes secundarias. Slide 3 con bloque QR blanco de **`420×420px`** y zona tranquila mínima de `28px`.
   - Soporte `?slide=0|1|2&paused=1` para verificación determinista en Playwright.
6. **Imágenes y Gestos Móviles (`globals.css` + `next.config.mjs`):**
   - En Next.js `/demo/mi-valle/*`: usar siempre `<img>` plano (`loading="eager"` en Hero, destacados, TV y QR) para evitar re-compresión `/_next/image` y desenfoque del QR.
   - Como `globals.css` aplica `img { pointer-events: none }`, todos los eventos `onClick`/`onTouch*` y `data-testid` van exclusivamente en contenedores `<button>` / `<div>` externos.
   - En `MiValleReelModal.tsx`: zonas táctiles izquierda/derecha + botones visibles anterior/siguiente estilo Stories nativas (cero conflictos con `overscroll-behavior-x: none` en iOS Safari).
   - Sin `backdrop-blur` en tarjetas con scroll ni en escenas Remotion.
7. **Invariantes Remotion v4 (`AGENTS.md` §4 & EGM P0):**
   - Imports **relativos** (`../../data/mi-valle-demo`), nunca `@/`.
   - Sin `tailwind` utility classes dentro de `src/data/mi-valle-demo.ts` (solo tokens/hex).
   - Imágenes siempre con `<Img src={staticFile('images/mi-valle/...')} />`.
   - `<CutTransitionWrapper>` envolviendo la raíz de cada composición (nunca dentro de un `<Sequence>`).
   - `<SoundEffects cues={...} />` recibiendo siempre `cues` explícitos (jamás dejar el default de Jara Tusas).
   - Sin `PhoneFrame916` (tiene barras blancas `bg-white`); `MiValle-CartaQR-9x16` usa lienzo full-bleed oscuro `1080×1920` respetando `SAFE_MARGIN_Y = 120` y `SAFE_MARGIN_X = 80`.
   - En `remotion still` pasar siempre `--image-format=png --gl=angle` (porque `remotion.config.ts` usa `jpeg` por defecto).
   - **Hard Gate de Despliegue QR:** Confirmar deploy en `https://fluxo-gastro.vercel.app/demo/mi-valle` (HTTP 200) para que el QR del Slide 3 y del MP4 sea 100 % escaneable el jueves.
8. **Windows PowerShell (`AGENTS.md` §3):** Siempre `npm.cmd`, `npx.cmd`, separador `;` (nunca `&&`).

---

## Contrato Tipado Fijo (`src/data/mi-valle-demo.ts`)

```ts
export type MiValleCategoryId = 'destacados' | 'antojitos' | 'platos-desayunos' | 'bebidas';

export type MiValleMotionPreset = 'zoom-in' | 'pan-right' | 'drift-up';

export interface MiValleDish {
  id: string;
  name: string;
  category: Exclude<MiValleCategoryId, 'destacados'>;
  featured: boolean;
  imageFile: string; // e.g. 'empanadas.jpg' -> Next: /images/mi-valle/${imageFile}, Remotion: staticFile(`images/mi-valle/${imageFile}`)
  priceLabel: string; // e.g. '2,00 €' | 'Desde 1,50 €' | 'Precio en barra'
  priceUnit?: string; // e.g. '/ ud.'
  priceNote?: string;
  shortDescription: string; // 1-2 líneas apetitosas
  badge?: string;
  allergens: string[];
  motionPreset: MiValleMotionPreset;
}

export interface MiValleTvSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  priceHighlight?: string;
  imageFile: string;
  showQr: boolean;
}

export const MI_VALLE_DEMO_URL = 'https://fluxo-gastro.vercel.app/demo/mi-valle';
```

---

## Gate 1 — Storyboards Exactos de los 2 Vídeos Remotion (60 FPS @ 120 BPM)

> **Recomendación de modelo (PASO 0):** Mantener **Gemini 4 Argon / Neon** para diseño de escenas, físicas de resorte y auditoría visual de los PNGs en Gate 2; para el render final `.mp4` se puede cambiar a **Gemini 3.8 Flash** para ahorrar cuota.

### Vídeo 1: `MiValle-TV-16x9` — Pantalla Promocional Horizontal (`1920×1080` · 21,00 s · 1.260 frames · 42 beats)
*(Cumple exactamente la regla del brief: bucle 20–30s con 3 bloques de 7–10s cada uno: 3 × 7s = 21s; la versión web `/demo/mi-valle/tv` corre en bucle infinito de 24s = 3 × 8s).*
- **Audio (`SoundEffects` cues explícitos):** `whoosh` en frames `420` y `840` (`volume: 0.45`), `chime` suave en frame `870` al entrar la tarjeta QR (`volume: 0.35`).
- **Estilo visual:** Fondo `#0B0B0D`, ribete superior tricolor Colombia (6px), logo corazón Mi Valle arriba a la izquierda, 1 plato por slide, 0 `backdrop-blur`, lectura cristalina a 4 metros.

| Bloque | Segundos | Frames @ 60fps | Beats | Contenido y Textos Exactos | Cámara y Movimiento | Precio |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Slide 1: Impacto Visual** | `0,0s – 7,0s` | `0 – 420` | 14 beats | Badge `"ESPECIALIDAD DE LA CASA"` · Titular `"Empanadas Colombianas"` · Subtítulo `"Crujientes, recién hechas y con ají casero"` · Foto real `empanadas.jpg` | Ken Burns continuo (`scale 1.02 -> 1.11`, paneo X `-14 -> +14px`), textos con `MASTER_SPRING_CONFIG` | **`2,00 € / ud.`** |
| **Slide 2: Estrella en Barra** | `7,0s – 14,0s` | `420 – 840` | 14 beats | Corte óptico (`420`) · Badge `"FAVORITO EN BARRA"` · Titular `"Salchipapas Especiales"` · Subtítulo `"Plátano maduro, salsas caseras y fosforito"` · Foto real `salchipapas.jpg` | Push-in continuo (`scale 1.00 -> 1.09`), aparición escalonada del precio oro | **`5,50 €`** |
| **Slide 3: Cierre + Puente QR** | `14,0s – 21,0s` | `840 – 1260` | 14 beats | Corte óptico (`840`) · Fondo `desayuno-colombiano.jpg` con velo oscuro · Titular `"Escanea nuestra carta en movimiento"` · Subtítulo `"Desayunos · Antojitos · Platos · Jugos naturales"` · Tarjeta blanca con **QR `420×420px`** (`qr-carta-mi-valle.png`) · Firma `"Demo interactiva · by Fluxo"` | Zoom atmosférico (`1.03 -> 1.08`), tarjeta QR entra con resorte en frame `870` | CTA QR |

### Vídeo 2: `MiValle-CartaQR-9x16` — Demo Carta QR Móvil Vertical (`1080×1920` · 15,00 s · 900 frames · 30 beats)
- **Audio (`SoundEffects` cues explícitos):** `tap` (`240`), `whoosh` (`270`, `540`, `750`), `pop` (`300`, `570`), `chime` (`780`).
- **Safe Margins estrictos:** `120px` arriba/abajo, `80px` laterales. Lienzo oscuro full-bleed `#0B0B0D` (sin marco iPhone blanco).

| Escena | Segundos | Frames @ 60fps | Beats | Contenido y Textos Exactos | Cámara y Movimiento | Precio |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Escena 1: Cabecera + Carta Viva** | `0,0s – 4,5s` | `0 – 270` | 9 beats | Cabecera real **Mi Valle Café Bar** + badge `"Demo interactiva · by Fluxo"` · Hero animado de *Empanadas Colombianas* · Pills (`Destacados`, `Antojitos`, `Platos`, `Bebidas`) · 2 tarjetas reales (`Empanadas 2,00 €`, `Salchipapas 5,50 €`) · `TouchCursor` en arco Bezier toca la tarjeta en frame `240` | Empuje suave continuo (`0.98 -> 1.03`) con `smoothstep` | `2,00 €` / `5,50 €` |
| **Escena 2: Vista Reel 1** | `4,5s – 9,0s` | `270 – 540` | 9 beats | Corte óptico (`270`) · Modal vertical estilo Reel a pantalla completa de *Empanadas Colombianas* (`empanadas.jpg`), barra de progreso superior, descripción apetitosa, alérgenos y precio destacado | Ken Burns vertical (`1.02 -> 1.10`) + barra de progreso lineal | **`2,00 € / ud.`** |
| **Escena 3: Vista Reel 2** | `9,0s – 12,5s` | `540 – 750` | 7 beats | Corte óptico (`540`) · Vista Reel de *Salchipapas Especiales* (`salchipapas.jpg`) con descripción, alérgenos y precio | Ken Burns suave (`1.02 -> 1.09`) sin detenerse jamás | **`5,50 €`** |
| **Escena 4: Cierre Marca** | `12,5s – 15,0s` | `750 – 900` | 5 beats | Corte óptico (`750`) · Medallón logo **Mi Valle Café Bar** + `"Carta QR interactiva + Pantalla TV"` + `"Rúa de Frei Rosendo Salvado, 6 · Santiago"` + badge `"by Fluxo"` | Entrada resorte `MASTER_SPRING_CONFIG` + brillo dorado suave | N/A |

---

## Ejecución en 2 Fases Ágiles (`/swarm`)

### Fase 1 (Secuencial — `assets-data`, ~5 min)
- [ ] **1.1:** Ejecutar `scratch/prepare_mivalle_assets.py` (Python Pillow 12.2.0) + `scratch/generate_mivalle_qr.mjs` (`qrcode` 1.5.4):
  - Origen: `C:\Users\mima7\.gemini\antigravity\brain\51b9e82c-8266-4700-b6e1-f3bc7670e8d7\scratch\mivalle_ig\`
  - Destino: `public/images/mi-valle/` (`logo-mi-valle.png` 512x512 recortado de `ig_01.jpg`, 9 fotos JPG optimizadas max 1080px / calidad 82 / <90 KB, y `qr-carta-mi-valle.png` 512x512 ECC-H apuntando a `https://fluxo-gastro.vercel.app/demo/mi-valle`).
  - Verificar `logo-mi-valle.png` y `qr-carta-mi-valle.png` con `read_file`.
- [ ] **1.2:** Crear `src/data/mi-valle-demo.ts` (contrato tipado puro TS + 9 platos reales + 3 slides TV).
- [ ] **1.3:** Actualizar `src/components/legal/CookieConsentBanner.tsx` (excluir `/demo/mi-valle`) y `src/components/common/SecurityProtection.tsx` (no pisar `document.title` en `/demo/mi-valle`).

### Fase 2 (Paralela — `web-demo` y `remotion-videos`, ~15 min)
- [ ] **2A (`web-demo`):**
  - `src/components/demo/mi-valle/mi-valle-motion.css` (keyframes GPU `mvKenBurnsZoom`, `mvKenBurnsPan`, `mvKenBurnsDrift`, `prefers-reduced-motion`).
  - `src/app/demo/mi-valle/layout.tsx` (metadata Mi Valle + `viewport.themeColor = '#0B0B0D'`).
  - `src/components/demo/mi-valle/MiValleMenuClient.tsx` + `MiValleReelModal.tsx` + `src/app/demo/mi-valle/page.tsx`.
  - `src/components/demo/mi-valle/MiValleTvClient.tsx` + `src/app/demo/mi-valle/tv/page.tsx` (escenario virtual `1920x1080` escalado uniforme con `ResizeObserver`, loop 24s = 3 × 8s, `?slide=&paused=1`).
- [ ] **2B (`remotion-videos`):**
  - `src/remotion/scenes/Scene_MiValleTV16x9.tsx` (`1920x1080`, 1260f, 60fps, `<CutTransitionWrapper>` raíz, `<SoundEffects cues={...} />`, `<Img src={staticFile(...)} />`).
  - `src/remotion/scenes/Scene_MiValleCarta9x16.tsx` (`1080x1920`, 900f, 60fps, Safe Margins `120px`/`80px`, `TouchCursor` local-frame exacto).
  - Registrar ambas composiciones en `src/remotion/Root.tsx` bajo `<Folder name="MiValle-Demo">`.

### Fase 3 (Verificación E2E + Gate 2 PNG Stills + Render MP4 Final)
- [ ] **3.1:** `npx.cmd tsc --noEmit` (0 errores) y `npm.cmd run build` (0 errores).
- [ ] **3.2:** Script Playwright aislado en `scratch/verify_mi_valle.mjs` (arranca `next start -p 3099` y lo cierra en `finally`):
  - Espera `>= 1500ms` y comprueba 0 banners de cookies, 0 `console.error`, 0 `pageerror`, 0 HTTP >= 400 y título de Mi Valle intacto.
  - Captura e inspecciona con `read_file`:
    1. `390x844` `/demo/mi-valle` (cabecera + hero + tarjetas) + modal Reel abierto.
    2. `844x390` `/demo/mi-valle/tv?slide=2&paused=1` (iPhone horizontal sin overflow).
    3. `1920x1080` `/demo/mi-valle/tv?slide=0|1|2&paused=1` (legibilidad 4m + QR nítido).
- [ ] **3.3 (GATE 2 — Stills Remotion):** Renderizar 4 PNGs con `--image-format=png --gl=angle`:
  - `npx.cmd remotion still src/remotion/index.ts MiValle-TV-16x9 out/audit-mivalle-tv-s1.png --frame=180 --image-format=png --gl=angle`
  - `npx.cmd remotion still src/remotion/index.ts MiValle-TV-16x9 out/audit-mivalle-tv-s2.png --frame=600 --image-format=png --gl=angle`
  - `npx.cmd remotion still src/remotion/index.ts MiValle-TV-16x9 out/audit-mivalle-tv-s3.png --frame=1020 --image-format=png --gl=angle`
  - `npx.cmd remotion still src/remotion/index.ts MiValle-CartaQR-9x16 out/audit-mivalle-carta-reel.png --frame=390 --image-format=png --gl=angle`
  - Inspeccionar los 4 PNGs con `read_file` y presentar al usuario para el **OK visual del Gate 2**.
- [ ] **3.4 (Tras OK Gate 2):** Crear `docs/entregables_clientes/mi-valle-demo/`, renderizar `MiValle_TV_16x9_21s.mp4` y `MiValle_CartaQR_9x16.mp4` con `--gl=angle`, copiarlos a `C:\Users\mima7\Downloads\`, y desplegar a `origin/main` (tras confirmación) para que el QR en vivo responda HTTP 200 el jueves.
