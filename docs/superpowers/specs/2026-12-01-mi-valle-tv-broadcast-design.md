# Mi Valle Café Bar — Diseño TV Broadcast (Opción A)

**Objetivo:** Transformar `/demo/mi-valle/tv` de una tarjeta web flotante a un sistema de cartelería digital broadcast a sangre (`1920x1080`, escalado uniforme por `ResizeObserver`, `cursor: none`) inspirado en los 4 referentes reales (`qgxWwoHPzVQ`, `K5Ng4FnEMT8`, `FQ_a9vySVDA`, `TTQcgHqCM_4`).

## Arquitectura de Escenas (Bucle Continuo por Categoría)
Para cada categoría de `MI_VALLE_TV_STORY_CATEGORIES`:
1. **Spotlight Comercial por Plato (100 % a sangre):**
   - Columna izquierda `608x1080` (`9:16` exacto): video IA sin pérdida en doble búfer (`TvVideoCrossfade`, `fillFrame`, avance por `onEnded >= 7s`, tope `12s`, crossfade GPU `600ms`). Cero barras negras, cero recortes.
   - Separador vertical dorado `#F5B800` (`10px`).
   - Lienzo gráfico derecho `1302x1080`: alterna tema **Obsidiana Oscuro (`#0C0C0F`)** y **Blanco Editorial (`#FAF9F6`)** entre platos pares e impares, con tipografía display gigante (`96px+`), texto contorno fantasma de categoría en el fondo, sello `★ RECOMENDADO` solo en los 3 platos `isFeatured`, descripción de 1–2 líneas sin truncar y sello de precio grande (omitido por completo cuando `price === null`).
2. **Lámina Tablero de Carta (`TvMenuBoard`, `7.5 s` al cerrar la categoría):**
   - Banda izquierda de marca (`540x1080`, obsidiana + acento dorado + tricolor) con logo Mi Valle y nombre gigante de categoría.
   - Panel derecho (`1380x1080`, `#FAF9F6`) con lista/cuadrícula de todos los platos de la categoría (foto cuadrada nítida, nombre grande, descripción limpia, línea punteada y precio grande solo si `price !== null`). Para `Jugos y Bebidas` (1 ítem), muestra los 6 sabores tropicales reales en cuadrícula visual.
3. **Cortinilla Cinética Dorada (`TvCategoryIntro`, `1.6 s` entre categorías):**
   - Cortinilla a sangre en oro Mi Valle (`#F5B800`) con contorno fantasma `MI VALLE`, logo corazón centrado y titular gigante de la siguiente categoría con fade suave de `500ms`.

## Restricciones Inmutables
- Cero textos B2B (`Demo interactiva · by Fluxo`, `Promo editable en 1 clic`), cero `Precio en barra`, cero `IVA incluido`, cero `Ref. Aborrajado`, cero barras de progreso tipo Instagram.
- `cursor: none` en toda la ruta `/demo/mi-valle/tv`.
- Query params deterministas (`?cat=0&dish=0&board=1&bumper=1&paused=1`) y atajos silenciosos (`ArrowLeft`, `ArrowRight`, `Space`).
