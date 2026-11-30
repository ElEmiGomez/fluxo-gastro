# Mi Valle Café Bar (Carta QR + Modo TV) Refactor & Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or active `/swarm` workers (`data-qr`, `tv-engine`, `verifier`) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the Mi Valle Café Bar QR Menu (`/demo/mi-valle`) and 16:9 TV Broadcast (`/demo/mi-valle/tv`) to eliminate internal notes and commercial noise, fix category taxonomy and null-price handling, optimize 9:16 AI video framing across mobile and TV, and replace rigid TV timers with a double-buffered `onEnded` 600 ms crossfade playback engine.

**Architecture:** Preserve the existing Fluxo monorepo routes (`/demo/mi-valle` and `/demo/mi-valle/tv`) and keep `src/data/mi-valle-demo.ts` backward-compatible with Remotion scenes (`Scene_MiValleCarta9x16.tsx`, `Scene_MiValleTV16x9.tsx`). Upgrade the data schema with strict typed pricing (`price: number | null`), `internalNotes` separation, clean category relations, and `9/16` media metadata; split QR info drawer into a compact 50-60% bottom sheet with gastronomic copy; rebuild TV into a full-bleed `100vw x 100vh` split layout (65% video / 35% high-contrast card) driven by a dual-`<video>` double-buffer crossfade engine with `cursor: none`.

**Tech Stack:** Next.js 14.2.23 (App Router), React 18.3.1, TypeScript 5.7.3, Tailwind CSS 3.4.17, native HTML5 `<video>`, Playwright for end-to-end verification.

**Spec:** User brief + Prompt Gap Analysis (2026-12-01, reconciled against actual 9:16 Google Flow MP4 assets in `public/videos/mi-valle/`).

## Global Constraints

- Routes MUST remain `/demo/mi-valle` (public QR menu) and `/demo/mi-valle/tv` (private TV broadcast). Never overwrite `/`.
- Preserve backward compatibility for `src/remotion/scenes/Scene_MiValleCarta9x16.tsx` and `src/remotion/scenes/Scene_MiValleTV16x9.tsx`.
- Never delete existing media files in `public/images/mi-valle/` or `public/videos/mi-valle/`.
- Never invent prices: dishes without verified published prices MUST use `price: null` and hide the entire price + IVA block in UI.
- Never render `internalNotes` (including `"Ref. Aborrajado con Queso en carta"`) anywhere in QR or TV UI.
- Maximum 2 to 3 dishes with `isFeatured: true` across the entire catalog (`empanadas-colombianas`, `salchipapas-especiales`, `desayuno-colombiano`).
- Zero `<video>` elements rendered inside the initial 6-category grid on `/demo/mi-valle`.
- All 9 clips in `public/videos/mi-valle/*.mp4` are native `720x1280` (`9/16`, ~5.02 s). Respect their real `9/16` aspect ratio without over-scaling or aggressively cropping food in TV.
- TV playback advances on `<video onEnded>` with a minimum display duration of `7000 ms` (completing a second clean loop if clip < 7 s) and a safety maximum of `12000 ms`, using GPU opacity crossfade (`600 ms`, `ease-in-out`).
- TV hides the pointer (`cursor: none`) across `/demo/mi-valle/tv`.
- Windows PowerShell commands use `npm.cmd`, `npx.cmd`, and `;`.

## Review Focus

- `price === null` dishes (`chicharron-patacones`, `sobrebarriga-salsa-criolla`, `mojarra-frita-frijoles`, `jugos-naturales`) must not render `"Precio en barra"`, empty pills, or `"IVA incluido"` in TV or QR.
- `Jugos y Bebidas` category must contain only real drinks (`jugos-naturales`, count `1 bebida`), never `papas-rellenas-antojitos`.
- Autoplay blocked or slow buffering on `<video>` in TV must never freeze the playlist: safety timer (`12000 ms`) must still advance cleanly and release double-buffer slots.
- Opening `DishInfoSheet` on a 390x844 mobile viewport must stay within 50%-60% height so the top portion of the playing dish video stays visible.
- `Scene_MiValleCarta9x16.tsx` and `Scene_MiValleTV16x9.tsx` must still pass `npx.cmd tsc --noEmit` and `npm.cmd run build` with zero errors.

---

### Task 1: Data Schema Sanitization & Strict Taxonomy (`src/data/mi-valle-demo.ts`)

**Files:**
- Modify: `src/data/mi-valle-demo.ts`
- Verify: `src/remotion/scenes/Scene_MiValleCarta9x16.tsx`, `src/remotion/scenes/Scene_MiValleTV16x9.tsx`

**Interfaces:**
- Produces updated `MiValleDish` fields:
  - `price: number | null`
  - `unitLabel: string | null`
  - `tvDescription: string` (<= 90 chars, single clean line for TV, no truncation)
  - `isFeatured: boolean` (exactly 3 true: `empanadas-colombianas`, `salchipapas-especiales`, `desayuno-colombiano`)
  - `media: { videoUrl: string; posterUrl: string; aspectRatio: '9/16'; focalPoint?: string }`
  - `internalNotes?: string` (strictly non-rendered)
- Keeps legacy `priceLabel`, `imageFile`, `videoFile`, `MI_VALLE_TV_SLIDES`, `MI_VALLE_BRAND` intact for Remotion compatibility.
- Produces helper `formatMiVallePrice(price: number | null, unitLabel?: string | null): string | null` returning e.g. `"2,00 €"` or `null`.

- [ ] **Step 1:** Update `MiValleDish` and `MI_VALLE_MENU` in `src/data/mi-valle-demo.ts`:
  - Move `"Ref. Aborrajado con Queso en carta"` from `priceNote` to `internalNotes` on `platano-maduro-relleno`.
  - Set `price: 2.0` (`unitLabel: '/ ud.'`), `5.5` (`null`), `4.1` (`null`), `1.5` (`null`, with `pricePrefix: 'Desde'`), `2.3` (`'/ ud.'`), and `price: null` for `chicharron-patacones`, `sobrebarriga-salsa-criolla`, `mojarra-frita-frijoles`, `jugos-naturales`.
  - Cap `isFeatured: true` to `empanadas-colombianas`, `salchipapas-especiales`, `desayuno-colombiano` only (and sync `recommendedDishIds` in `MI_VALLE_TV_STORY_CATEGORIES` to those exact 3 IDs).
  - Remove `'papas-rellenas-antojitos'` from the `bebidas` tile in `MI_VALLE_CATEGORY_TILES` (`dishIds: ['jugos-naturales']`).
  - Standardize `allergens` (`[]` when none declared, explicit list otherwise) and review authors (`"Jenny Q."`, `"Filipe D."`, `"Jose M."`, `"Megan L."`, `"Cliente verificado"`).
  - Add concise `tvDescription` (<= 85 characters, 1 clean line) for every dish.
- [ ] **Step 2:** Run `npx.cmd tsc --noEmit` to confirm zero type errors across Next.js and Remotion.

---

### Task 2: Carta QR Polish, Gastronomic Copy & Compact Bottom Sheet (`/demo/mi-valle`)

**Files:**
- Create: `src/components/demo/mi-valle/DishInfoSheet.tsx`
- Modify: `src/components/demo/mi-valle/MiValleMenuClient.tsx`
- Modify: `src/components/demo/mi-valle/MiValleReelModal.tsx`

**Interfaces:**
- Consumes `MI_VALLE_MENU`, `MI_VALLE_CATEGORY_TILES`, `formatMiVallePrice` from `src/data/mi-valle-demo.ts`, and `MiValleDishVideo` from `src/components/demo/mi-valle/MiValleDishVideo.tsx`.
- Produces `DishInfoSheet({ dish, categoryLabel, onClose })` constrained to `max-h-[56dvh]`.

- [ ] **Step 1:** Update `MiValleMenuClient.tsx`:
  - Replace `"historia" / "historias"` with gastronomic copy (`"plato" / "platos"`, or `"bebida" / "bebidas"` for `bebidas`).
  - Remove the visible `"Modo TV"` link from the public footer (keep IG icon, address, phone, subtle inverted Fluxo credit).
  - Keep static high-res `<img>` covers in the 6-category grid (0 `<video>` elements in grid).
- [ ] **Step 2:** Create `DishInfoSheet.tsx` with `max-h-[56dvh]` so the dish video remains visible above the sheet, hiding price pill if `dish.price === null`, never rendering `internalNotes`, standardizing allergens display, and using CTA `"Seguir viendo la carta"`.
- [ ] **Step 3:** Update `MiValleReelModal.tsx`:
  - Use `DishInfoSheet` for the info drawer.
  - Hide price readout when `dish.price === null` (no `"Precio en barra"`).
  - Limit `"★ Recomendado"` badge to `dish.isFeatured === true`.
  - Keep native `9:16` full-clarity `<video>` playback (1 active playing video, preload only `next`) without upscaling distortion.
- [ ] **Step 4:** Run `npx.cmd tsc --noEmit`.

---

### Task 3: Cinematic TV Split Stage & Double-Buffer Crossfade Engine (`/demo/mi-valle/tv`)

**Files:**
- Create: `src/components/demo/mi-valle/TvVideoCrossfade.tsx`
- Create: `src/components/demo/mi-valle/TvCategoryIntro.tsx`
- Modify: `src/components/demo/mi-valle/MiValleTvClient.tsx`
- Modify: `src/components/demo/mi-valle/mi-valle-motion.css`

**Interfaces:**
- Consumes `MI_VALLE_MENU`, `MI_VALLE_TV_STORY_CATEGORIES`, `formatMiVallePrice` from `src/data/mi-valle-demo.ts`.
- `TvVideoCrossfade({ activeDish, nextDish, isPaused, onDishComplete })`: maintains two persistent `<video>` slots (A/B double buffer), preloads `nextDish` silently (`preload="auto"`), advances via `onEnded` once `elapsed >= 7000 ms` (loops cleanly once if clip < 7 s) with a `12000 ms` safety fallback, and crossfades slots with `600 ms ease-in-out` GPU opacity transition.
- `TvCategoryIntro({ visible, categoryTitle, categorySubtitle })`: smooth 2 s category separator (`500-600 ms` fade in/out, Mi Valle heart logo, zero text overlap).

- [ ] **Step 1:** Implement `TvVideoCrossfade.tsx`:
  - Two persistent `<video>` layers (`slotA`, `slotB`) toggled via active slot index (`0 | 1`) with `transition-opacity duration-[600ms] ease-in-out will-change-[opacity]`.
  - Frame native `9:16` videos cleanly inside the 65% left TV stage: crisp uncropped `9:16` video centered at full height over a subtle dark blurred ambient poster backdrop (or user-selected framing option) so food is never zoomed/cropped or pixelated.
  - Handle `onEnded`: if elapsed time since slot became active is `< 7000 ms`, replay once from `0` and set a safety ceiling at `12000 ms`; when `>= 7000 ms` on ended (or at `12000 ms` max), fire `onDishComplete()`.
- [ ] **Step 2:** Implement `TvCategoryIntro.tsx` with clean 2.0 s fade-in/out logo bumper between categories.
- [ ] **Step 3:** Rebuild `MiValleTvClient.tsx` as a `100vw x 100vh overflow-hidden cursor-none` full-bleed split stage (65% `TvVideoCrossfade` left / 35% luminous high-contrast card right):
  - Remove peek cards, bottom black promo bar (unless user elects to keep promos), `"Promo editable en 1 clic"`, `"Demo interactiva · by Fluxo"`, ingredient chips, Google review quotes, `"Precio en barra"`, and `"IVA incluido · Pídelo en barra"`.
  - Render strictly 4 distance-legible elements in the 35% panel:
    1. Category name + live dynamic counter (`index + 1 / categoryDishes.length`) + optional `RECOMENDADO` badge only if `dish.isFeatured`.
    2. Large dish title.
    3. Single-line `dish.tvDescription` (no `...` ellipsis truncation).
    4. Large high-contrast price block ONLY when `dish.price !== null` (otherwise omitted with balanced vertical centering).
  - Keep keyboard shortcuts (`ArrowRight`, `ArrowLeft`, `Space`) for presentation control without showing persistent UI chrome or mouse pointer.
- [ ] **Step 4:** Run `npx.cmd tsc --noEmit`.

---

### Task 4: Full End-to-End Verification & Production Deploy

**Files:**
- Test script: `<artifactDir>/scratch/verify_mi_valle_polish.mjs`

- [ ] **Step 1:** Run `npx.cmd tsc --noEmit` and `npm.cmd run build` (must exit 0).
- [ ] **Step 2:** Start local production server (`npx.cmd next start -p 3125`) and run Playwright verification across:
  - `/demo/mi-valle` (`390x844`): 0 `<video>` on grid, `Jugos y Bebidas` shows `1 bebida` (no papas rellenas), no `"Modo TV"` button in footer, no `"historia"` copy, opening a category plays 1 active `<video>` with `readyState >= 2`, opening `DishInfoSheet` stays `<= 60%` viewport height, zero `"Ref. Aborrajado"` or `"Precio en barra"` rendered, 0 console/network errors.
  - `/demo/mi-valle/tv` (`1920x1080` and `844x390`): `cursor: none`, 0 overflow, 0 peek cards, 0 `"Demo interactiva"`, 0 `"editable en 1 clic"`, 0 `"Precio en barra"`, 0 `"IVA incluido"`, 4 clean panel elements, double-buffer `<video>` playing with `readyState >= 2`, automatic smooth crossfade advance after `onEnded` (>= 7 s), 0 console/network errors.
- [ ] **Step 3:** Inspect captured screenshots visually before declaring completion.
- [ ] **Step 4:** Commit and push to `origin/main` for Vercel deployment.
