# Plan de Rediseño v2 — Demo Mi Valle Café Bar (Estilo Fluxo + Historias IG + Tablero TV 16:9)

**Objetivo:** Elevar `/demo/mi-valle` y `/demo/mi-valle/tv` integrando el feedback directo tras la primera revisión en vivo:
1. **Carta QR (`/demo/mi-valle`) con dirección de diseño Fluxo + esencia Mi Valle:** Fondo claro luminoso (`#FAF9F6`), tarjetas blancas con sombra ambiental (`.ambient-card`), tipografía carbón (`#141210`), acentos dorados (`#C98E10` / `#E5B53B`), detalle tricolor Colombia integrado limpiamente e isotipo invertido de Fluxo (`AGENTS.md` §2).
2. **Categorías → Historias de Instagram (`MiValleStoriesModal.tsx`):** Aros circulares arriba (estilo *Destacados* de Instagram: *Estrella*, *Antojitos*, *Platos y Desayunos*, *Bebidas*) con anillo tricolor/dorado de Mi Valle. Al tocar cualquier aro se lanza el reproductor de Historias a pantalla completa (oscuro inmersivo) con los productos de esa categoría avanzando en secuencia automática (6,5 s por producto), barra segmentada superior, pausa al mantener/tocar y salto rápido a la siguiente categoría al terminar. Debajo de los aros, catálogo limpio Fluxo en 2 columnas filtrable donde tocar cualquier plato abre directamente su Historia.
3. **Cajón deslizable `"Ver info y opiniones ↑"` dentro de cada Historia:** Al abrirse pausa automáticamente la Historia y muestra ficha completa (descripción, ingredientes clave, alérgenos, precio real y nota de carta) + **extractos verificados de reseñas reales de Google (4,9★)** de Mi Valle Café Bar (sin inventar opiniones).
4. **Rediseño limpio de la tarjeta inferior (Foto 2):** Tarjeta blanca estilo Fluxo con borde suave (`border-stone-200/90`), acento tricolor contenido dentro del propio contenedor con `overflow-hidden` (cero esquinas recortadas), layout compacto de datos del local, CTA refinado oscuro/dorado hacia la TV 16:9 y firma oficial con isotipo invertido de Fluxo (`/icon-inverted.svg`).
5. **Pantalla TV 16:9 (`/demo/mi-valle/tv`) estilo tablero digital de barra (Foto 1):** Mantiene el escenario virtual `1920×1080` escalado uniformemente (cero overflow en iPhone horizontal `844×390` y TV Full HD), ahora con estética publicitaria de tablero gastronómico de barra:
   - **Bloque 1 (0–8s) — Antojitos en Barra:** Foto gigante iluminada de *Empanadas Colombianas* con caja de precio de alto contraste (`2,00 € / ud.`) + panel lateral/inferior de tablero con precios reales (*Salchipapas Especiales `5,50 €`*, *Aborrajado con Queso `4,10 €`*, *Papas Rellenas `2,30 €`*, *Dedos de Queso `1,20 €`*).
   - **Bloque 2 (8–16s) — Favorito en Barra & Desayunos:** Foto gigante de *Salchipapas Especiales* (`5,50 €`) con luz cálida dramática + panel de desayunos y bebidas reales de carta (*Café Solo / con Leche `1,50 €`*, *Pandebono / Buñuelo `1,50 €`*, *Chocolate con Queso `4,50 €`*, *Zumo Natural `1,80 €`*).
   - **Bloque 3 (16–24s) — Puente Carta QR en Movimiento:** Fondo atmosférico de *Desayuno Colombiano* + titular gigante `"Escanea nuestra carta en movimiento"` + lista rápida de categorías + tarjeta QR blanca `400×400 px` apuntando a `https://fluxo-gastro.vercel.app/demo/mi-valle`.

---

## Alcance Estricto de Archivos

1. `src/data/mi-valle-demo.ts`
   - Enriquecer `MiValleDish` con `ingredients: string[]`, `googleReview?: { author: string; rating: number; quote: string; source: string }`, manteniendo compatibilidad 100 % con las composiciones Remotion existentes (todos los campos nuevos opcionales o aditivos, cero cambios destructivos).
   - Añadir `MI_VALLE_STORY_HIGHLIGHTS` (4 aros: `destacados`, `antojitos`, `platos-desayunos`, `bebidas` con foto de portada real) y `MI_VALLE_TV_BOARDS` (los 3 tableros digitales estilo Foto 1 con `menuRailItems` de precios reales verificados en `rg_menu.jpg`).
2. `src/app/demo/mi-valle/layout.tsx`
   - Actualizar `themeColor` a `#FAF9F6` y fondo base `bg-[#FAF9F6] text-[#141210]` para la Carta QR estilo Fluxo (la ruta `/tv` sigue fijando su propio lienzo oscuro `fixed inset-0 bg-[#0B0B0D]`).
3. `src/components/demo/mi-valle/mi-valle-motion.css`
   - Añadir utilidades de anillo tricolor para aros de Historias, animación lineal de barra de progreso de Historia (`6.5s`, pausable con `animation-play-state: paused`) y transición suave del cajón inferior `"Ver info y opiniones"`.
4. `src/components/demo/mi-valle/MiValleMenuClient.tsx`
   - Rediseño completo con la dirección de diseño Fluxo (cabecera blanca limpia sticky con corazón Mi Valle + pill `"Carta Digital"` + acceso `"TV 16:9"`, fila de **Aros de Historias de Instagram** por categoría arriba, tarjeta hero cinematográfica interactiva, pills de filtro + cuadrícula limpia 2 columnas estilo `MenuGridCatalog`, y **tarjeta de pie de página rediseñada** sin línea recortada y con `/icon-inverted.svg`).
5. `src/components/demo/mi-valle/MiValleReelModal.tsx`
   - Evolucionar a reproductor completo de **Historias de Instagram por categoría**: barra superior segmentada con auto-avance temporizado (`6,5s` por plato), indicador de categoría activa + botón siguiente categoría al terminar, zonas táctiles izq/der + pausa, y cajón desplegable `"Ver info y opiniones ↑"` que pausa la historia y muestra ingredientes, alérgenos, precio y reseñas reales de Google (`4,9★`).
6. `src/components/demo/mi-valle/MiValleTvClient.tsx`
   - Evolucionar al estilo **tablero digital de barra (Foto 1)** dentro del escenario virtual `1920×1080` escalado con `ResizeObserver`: foto gigante con iluminación cálida + badge de precio estilo tablero QSR de alto contraste + rail lateral de precios reales de carta en los bloques 1 y 2 + QR gigante escaneable en el bloque 3.

---

## Verificación Obligatoria Antes de Push

1. `npx.cmd tsc --noEmit` (0 errores — incluyendo las escenas Remotion que importan `mi-valle-demo.ts`).
2. `npm.cmd run build` (0 errores).
3. Verificación Playwright real (`scratch/verify_mi_valle_v2.mjs`) en servidor de producción local (`3099`):
   - `390×844` `/demo/mi-valle`: cabecera Fluxo clara, aros de Historias, cuadrícula 2 columnas y pie de página rediseñado (scroll al pie).
   - `390×844` Historia de categoría abierta (`Antojitos`) + cajón `"Ver info y opiniones ↑"` desplegado mostrando alérgenos y reseña real de Google.
   - `844×390` y `1920×1080` `/demo/mi-valle/tv?slide=0|1|2&paused=1`: tablero digital estilo Foto 1 sin overflow, 0 imágenes rotas, 0 errores de consola y 0 banners de cookies.
   - Inspección visual de todas las capturas con `read_file` antes de hacer `git push origin main`.
