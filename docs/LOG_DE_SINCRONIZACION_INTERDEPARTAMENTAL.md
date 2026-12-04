# 📖 LIBRO DIARIO DE SINCRONIZACIÓN INTERDEPARTAMENTAL
> **Sistema Central:** Fluxo Gastronomic System  
> **Propósito:** Registro cronológico de acuerdos, cambios técnicos y estrategias compartidas entre todos los chats/departamentos del proyecto.

---

## 🕒 Registro de Eventos y Actualizaciones

### [2026-12-04 08:50] — Jornada Comercial Santiago (03/12): 1ª Venta Cerrada (Rojas Chan · 20 €), Seguimiento Activo, Reseñas IA y Tarjeta Digital `/contacto`
* **Departamentos Sincronizados:** Organización General (Depto 1), Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3) e Ingeniería & Producto / Program Data (Depto 4).
* **Hitos Comerciales y Balance Económico (03/12/2026 — Santiago de Compostela):**
  1. **Primera Venta Cerrada y Cobrada — Rojas Chan (`Chifa Rojas Chang` · Estado: `Ganado`):**
     - Entrega e instalación sin fricción del expositor físico de reseñas de Google (Solo QR).
     - **Ingreso:** `20,00 €` (pago único). **Costo directo estimado (COGS):** `~4,40 €` (rango `4,00–5,00 €`: soporte `1,90 €` + impresión/papel `~2,10–2,90 €`).
     - **Ganancia bruta (antes de traslados):** `~15,60 €` (rango `15,00–16,00 €`) — **Margen bruto: `78,0 %`** (`75,0 %–80,0 %`).
     - **Criterio de traslados:** Pendiente imputar costo exacto de viaje para neto final; si coincide con partido de básquet actúa como **costo hundido** (neto `~15,60 €`). Si se imputa a la operación, el *break-even* de traslado es `15,00–15,60 €` para 1 unidad y desde la 2ª venta en la misma jornada el margen entra limpio.
     - **Pendiente:** Enviar mensaje corto de cortesía por no haber podido volver a tomar algo antes del partido.
  2. **Demos, Seguimiento Activo y Networking:**
     - **Mi Valle Café Bar Colombiano (`En negociación` / Stand-by):** Demo presencial de Carta QR y Modo TV en vídeo con recepción muy positiva (visualizaron cómo quedaría en pantalla). Aún no consultaron precio y quedaron en llamar. Próximo paso: seguimiento suave en unos días (`WhatsApp`, `@mivallecafebar` o pasada corta) si no contactan primero.
     - **La Taquilla (Black Ball · `Contactado`):** Explicación de la tarjeta de reseñas (`20 €` pago único) a la pareja del dueño (mostró interés). Contacto personal posterior con **Fran** (dueño, `681050160`) en tono relajado como cliente; al escribirle por un café pendiente de pago, asoció directamente el contacto (*«el de la tarjeta de Google»*). Próximo paso: pasar en próxima visita a Santiago a abonar el café y saludar sin presionar, dejando que retome el tema si le interesa.
     - **Café Bar Diplomático (`Contactado` · Diferido):** Helver pospone por temporada baja y cierre vacacional (`18/01`–`08/03/2027`); agendado para retomar el `01/04/2027` (aclarado producto de pago único).
     - **Networking orgánico:** Nuevo contacto en Santiago (perfil financiero/inversiones) generado en La Taquilla con intercambio de Instagram.
  3. **Producto Desplegado y Estrategia Validada (`DEC-43`):**
     - **Tarjeta de contacto digital Fluxo (`/contacto` + `CRMContactCardModal.tsx`, commit `4359aaa`):** Evolucionada desde el concepto inicial a un pase táctil estilo Apple Wallet con QR `vCard` offline escaneable sin NFC, modal de escaneo a pantalla completa, descarga nativa `.vcf` (`/api/contact/vcard`) y firma `Emiliano Gomez`.
     - **Reseñas IA + Cerebro del Local (commit `5655a47`):** Operativo en `/admin/crm` y `/staff/admin/[slug]` con tablas `business_ai_profiles` y `review_responses` en Supabase Cloud y `GEMINI_API_KEY` + `GOOGLE_MAPS_API_KEY` configurados en Vercel.
     - **Estrategia de prospección validada:** *Anclaje y downsell* (entrar con maqueta visual específica por rubro y bajar a la tarjeta de reseñas de `20 €` como puerta de entrada).
* **Estado CRM 100 % Sincronizado (Supabase Cloud + `crm-leads-snapshot.json` + Google Sheets `CRM - Santiago, España`):** `220` locales totales (`161` Santiago + `59` Noia) → **`1` Ganado (`Rojas Chan`, `20 €` único)**, `1` En negociación (`Mi Valle`), `10` Contactados (incl. `La Taquilla (Black Ball)` y `Diplomático`), `6` Perdidos y `202` Por visitar.
* **Próximas Acciones Activas:**
  - **Cortesía Rojas Chan:** Mensaje breve de cortesía por no haber podido pasar antes del partido.
  - **Seguimiento Mi Valle (08/12):** Toque suave por WhatsApp / `@mivallecafebar` o pasada corta si no llaman antes.
  - **La Taquilla (próxima visita Santiago):** Abonar el café pendiente y saludar a Fran sin presionar.
  - **Tarea 2 (Backlog):** Vídeo de Landing Page (Pendiente).

---

### [2026-12-02 13:33] — Cierre de Tarea 10: Seguimiento a Helver (Café Bar Diplomático)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2) y Organización General (Depto 1).
* **Estado:** Marcada como completada `[x]`.

---

### [2026-12-01 16:10] — Cierre Integral Tarea 9 (Mi Valle QR + TV 16:9), Escalera CRM (`Tarjeta Reseñas`) y Arte Final Imprenta Rojas Chan
* **Departamentos Sincronizados:** Organización General (Depto 1), Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3) e Ingeniería & Producto / Program Data (Depto 4).
* **Entregables Completados y Desplegados en Producción (`origin/main`):**
  1. **Tarea 9 — Demo Comercial Mi Valle Café Bar (`[x] COMPLETADA 100 %`):**
     - **Carta QR Móvil (`/demo/mi-valle` — commits `daa59aa`, `d19dfff`):** 9 vídeos de acción culinaria real (`720×1280`, incluido nuevo clip de *Empanadas Colombianas* sirviendo ají con cuchara sin artefactos), 9 pósters `9:16` extraídos del fotograma 0 (`public/images/mi-valle/video-posters/`), reproductor doble capa sin parpadeo ni saltos de altura (`0 px` delta), avance natural por `onEnded` y textos nítidos en panel sólido debajo del vídeo.
     - **Carta TV 16:9 Broadcast (`/demo/mi-valle/tv` — commit `d8174ae`):** Lienzo `1920×1080` a sangre completa con vídeo vertical `9:16` sin recortes, póster alterno oscuro/claro, tableros de carta por categoría (`TvMenuBoard.tsx`, incluidos los 6 sabores reales de jugos sin precios inventados), cortinilla dorada cinética (`TvCategoryIntro.tsx`), cursor oculto y doble búfer A/B con crossfade `600 ms`.
  2. **CRM Fundador (`/admin/crm` — commit `e13db04` + migración Supabase en vivo):**
     - Añadida la opción **Tarjeta Reseñas** (`tarjeta_resenas`, **25 € pago único**) como **Paso 1** de la escalera comercial (`1. Tarjeta Reseñas → 2. Carta QR 15 €/mes → 3. Plan Mozo 47 €/mes → 4. Sistema Completo 97 €/mes` + `Promo Fundador 50 €/mes`) en filtros, ficha de detalle, alta rápida, acuerdo piloto, dossier y mapa.
     - Migración `20261201_crm_plan_tarjeta_resenas.sql` aplicada y verificada en Supabase Cloud (`crm_leads_target_plan_check`).
     - Auditoría de datos CRM: Supabase Cloud, `crm-leads-snapshot.json` y Google Sheet «Negocios a visitar» 100 % sincronizados con `220` locales (`161` Santiago + `59` Noia; `8` en `Contactados`, `4` en `En Negociación`, `6` en `Perdidos`, `202` en `Por Visitar`).
  3. **Paquete Imprenta Rojas Chan listo para imprimir hoy (`Downloads\Rojas_Chan_Imprimir`):**
     - Generado `RojasChan_Expositor_A4_Imprenta_300dpi.pdf` (A4 apaisado exacto `297×210 mm` al 100 %) + los 3 PNG 300 DPI actualizados en `Downloads\` y `docs/entregables_clientes/rojas-chan/`.
     - QR verificado en producción (`https://fluxo-gastro.vercel.app/r/rojas-chan` → `HTTP 200` → `ChIJB60DIXP_Lg0RAoVUsyHvBME`).
* **Verificación Técnica:** `npx.cmd tsc --noEmit`, `npm.cmd run build` y auditorías Playwright (QR móvil/escritorio, TV 16:9 y CRM escalera comercial) completados con `0` errores.
* **Backlog Activo Restante:**
  - **Tarea 2:** Hacer Vídeo de Landing Page (Pendiente).
  - **Tarea 10 [Hoy 01/12]:** Seguimiento a Helver (*Café Bar Diplomático*) — bocetos + vídeo muestra física (25 €).
  - **Tarea 11 [Mañana 02/12]:** Imprimir y plastificar carteles (*Rojas Chan* listo hoy + *Diplomático* si confirma).
  - **Tarea 12 [Mañana 02/12]:** Confirmar citas del jueves con Fran (*Black Ball*) y María (*Café Sar*).
  - **Tarea 13 [Vie 04/12]:** Mensajes de seguimiento post-visita Santiago.

---

### [2026-12-01 16:10] — Registro de Tareas Comerciales Santiago (Tareas 10 a 13)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2) y Organización General (Depto 1).
* **Nuevas Tareas Incorporadas al Backlog:**
  1. **Tarea 10 (Hoy 01/12) — Seguimiento a Helver (Diplomático):** Revisar si mandó el logo; armar bocetos y enviar junto con vídeo corto de la muestra física para cerrar los 25 €.
  2. **Tarea 11 (Mañana 02/12) — Imprimir cartel del Diplomático:** Imprimir y plastificar en mate si Helver confirma el boceto.
  3. **Tarea 12 (Mañana 02/12) — Confirmar visitas con Fran (Black Ball) y María (Café Sar):** Confirmar citas del jueves si respondieron al WhatsApp/mail.
  4. **Tarea 13 (Viernes 04/12) — Mensajes de seguimiento post-visita Santiago:** Enviar mensajes de seguimiento a los locales visitados el jueves en Santiago.

---

### [2026-12-01 16:05] — Cierre Completo de Tarea 9: Demo Comercial Interactiva + TV 16:9 (Mi Valle Café Bar)
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4), Marketing & Ventas (Depto 2) y Organización General (Depto 1).
* **Entregables Cerrados:**
  1. **Entregable A (`/demo/mi-valle`):** Carta QR móvil táctil animada con vista vertical Reel/TikTok `[x]`.
  2. **Entregable B (`/demo/mi-valle/tv`):** Escenario virtual 16:9 en bucle de 24s `[x]`.
  3. **Respaldo Offline MP4 (Remotion v4):** Renders `MiValle_TV_16x9_21s.mp4` y `MiValle_CartaQR_9x16.mp4` listos `[x]`.
* **Backlog Activo Restante:**
  - Únicamente **Tarea 2: Hacer Vídeo de Landing Page** (Pendiente).

---

### [2026-12-01 11:40] — Cierre de Tarea 3 (Plan de Marketing en Campo) y Entregable B de Tarea 9 (TV 16:9 Mi Valle)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Ingeniería & Producto / Program Data (Depto 4) y Organización General (Depto 1).
* **Hitos Completados:**
  1. **Tarea 3 (Accionar Plan de Marketing y Validación en Campo):** Marcada como completada `[x]` tras la salida a calle con Carta QR, Kit de Calle y recogida de feedback real.
  2. **Tarea 9 — Entregable B (`/demo/mi-valle/tv`):** Marcado como completado `[x]` (pantalla horizontal 16:9 en bucle de 24s con escenario virtual `1920x1080` y QR escaneable).
* **Backlog Activo Restante:**
  - Tarea 2: Hacer Vídeo de Landing Page (Pendiente).
  - Tarea 9: Demo Comercial Mi Valle (`[⏳ EN CURSO]` — pendientes Entregable A `/demo/mi-valle` y respaldo MP4 Remotion v4).

---

### [2026-11-30 11:15] — Sincronización Program Data: Ingesta Prospección Santiago y Demo Comercial Mi Valle
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4), Marketing & Ventas (Depto 2) y Organización General (Depto 1).
* **Avances y Tareas Nuevas Registradas:**
  1. **Ingesta Comercial Santiago de Compostela (28/11):**
     - Ingestados 18 nuevos locales prioritarios con datos verificados de contacto, WhatsApp con prefijo +34, notas de dolor y expositor de reseñas a 300 DPI generado para Rojas Chang.
     - Actualización de tarifa suelta del expositor de reseñas a 25 € en el CRM.
  2. **Activación de Tarea 9 (Demo Comercial Interactiva + TV 16:9 — Mi Valle Café Bar):**
     - Plan de ejecución agéntica (`docs/superpowers/plans/2026-11-30-mi-valle-video-demo.md`).
     - Entregable A (`/demo/mi-valle`): Carta QR interactiva (viewport 390x844), datos reales de su carta física (`rg_menu.jpg` y `@mivallecafebar`), medallón oficial y vista vertical Reel/TikTok.
     - Entregable B (`/demo/mi-valle/tv`): Escenario 16:9 escalado uniformemente con rotación cada 8s y QR de alta resolución hacia la demo.
     - Respaldo Remotion v4: Renders MP4 a 60 FPS @ 120 BPM (`MiValle_TV_16x9_21s.mp4` y `MiValle_CartaQR_9x16.mp4`).
* **Estado de Verificación Técnica:** `npx.cmd tsc --noEmit` pasando con 0 errores.
* **Orden de Backlog Activo:**
  - Tarea 2: Hacer Vídeo de Landing Page (Pendiente).
  - Tarea 3: Accionar Plan de Marketing y Validación en Campo (Pendiente).
  - Tarea 9: Demo Comercial Interactiva + TV 16:9 — Mi Valle Café Bar (`[⏳ EN CURSO]`).

---

### [2026-11-27 13:35] — Sincronización Program Data y Diseño de Marca: Expositor NFC+QR y CRM 205 Locales
* **Departamentos Sincronizados:** Diseño de Marca & UI (Depto 3), Ingeniería & Producto / Program Data (Depto 4), Marketing & Ventas (Depto 2) y Dirección General (Depto 1).
* **Entregables Verificados e Integrados:**
  1. **Consolidación de Tarea 6 (Webs Gastronómicas /web/[slug]):**
     - Motor multi-tenant, 5 arquetipos visuales y caso Bar Jara-Tusas totalmente operativo con 12 tests pasando. Marcada como completada `[x]`.
  2. **Incorporación y Cierre de Tarea 7 (Expositor Físico NFC+QR de Reseñas):**
     - Estudio de impresión interactivo (`ReviewStandQrStudio` y `PrintableReviewStand`) integrado en Kit de Calle.
     - Formato 10x15 peana acrílica y placa PVC con frente seductor ("Tu opinión nos ayuda a crecer") y reverso instructivo con chip NFC marcado.
     - Motor Canvas a 300 DPI (`review-stand-canvas.ts`) con descarga de artes finales PNG de alta resolución y PDF A4 para imprenta.
  3. **Incorporación y Cierre de Tarea 8 (CRM 205 Locales y Sync Google Sheets):**
     - Repositorio unificado con snapshot estático de 205 locales prospectados en Noia y Santiago de Compostela con geolocalización.
     - Script de sincronización bidireccional `sync_crm_gsheets.mjs` contra Supabase Cloud SSOT.
* **Orden de Backlog Activo Pendiente:** Únicamente Tarea 2 (Vídeo Landing Page) y Tarea 3 (Accionar Plan de Marketing y Validación en Campo).

---

### [2026-11-23 10:50] — Sincronización Integral: Program Data, Remotion Videos, Organización General y Webs Creator
* **Departamentos Sincronizados:** Organización General (Depto 1), Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3) e Ingeniería & Producto / Program Data (Depto 4).
* **Estado de Integración y Certificación:**
  1. **Webs Creator (`/web/[slug]`):**
     - Motor multi-tenant consolidado y operativo (`src/lib/web-tenants.ts`, `src/app/web/[slug]/page.tsx`).
     - Caso emblemático Bar Jara-Tusas (`/web/bar-jaratusas` y alias `/jaratusas`): 4 pantallas cinemáticas a 60 fps, galería horizontal de ambientes, carrusel de bebidas, integración de Google Maps interactivo, semáforo de apertura en vivo y botón 'Ver Carta' enrutado directamente a Mesa 0 (`/p/jaratusas?mesa=0`).
     - Validado con 12/12 tests unitarios (`opening-hours.test.ts`, `gastronomic-jsonld.test.ts`, `web-tenants.test.ts`).
  2. **Remotion Videos (`src/remotion/`):**
     - Arquitectura de Motion Graphics v4 sincronizada en `src/remotion/` (`Root.tsx`, `WhatsAppPitchComposition.tsx`, 16 componentes modulares y assets de audio estéreo 48kHz en `public/sfx/`).
     - Suite tipada con Zod (`pitchVideoSchema.ts`) para renderizado programático a 60 fps y 1080x1920 (9:16 vertical).
     - Gobernanza blindada en `AGENTS.md` bajo `FLUXO_MOTION_INVARIANTS` con protocolo estricto de 2 Gates antes de render MP4.
  3. **Program Data (Ingeniería de Producto):**
     - Dependencias de Remotion (`remotion@4.0.542`, `@remotion/*`) instaladas y verificadas.
     - `npx.cmd tsc --noEmit` certificado con **0 errores**.
     - `npm.cmd run build` de Next.js generando con éxito las 19 rutas estáticas y dinámicas en producción.
  4. **Organización General & Modelo de Negocio:**
     - Tarifas comerciales armonizadas: Carta QR (15 €), Mozo (47 €), Promo 5 Locales Fundadores (50 €) y Full Oficial (97 €).
     - Biblia y auditoría forense 360° registrada en `docs/FLUXO_AUDIT_AND_BUSINESS_BIBLE.md`.
* **Estado:** Totalmente alineado y sincronizado `[✔ COMPLETADO]`.

---

### [2026-11-12 14:15] — Aprobación y Consolidación del Diseño Definitivo de Webs Gastronómicas (DEC-39)
* **Departamentos Sincronizados:** Dirección & Organización (Depto 1), Diseño de Marca & UI (Depto 3), Marketing & Ventas (Depto 2) e Ingeniería & Producto (Depto 4).
* **Decisiones Clave Implementadas:**
  1. **5 Arquetipos Base Cerrados:** *Urban & Street* (Dark mode, bold), *Alta Mesa & Tradición* (Editorial serif, lonja), *Gastro-Bistró* (Apple Glass, templado), *Daylight & Café* (Luminoso, crema), y *Taberna Rústica Gallega* (Piedra, roble, tradición).
  2. **Estrategia de Precios (Portada Aspiracional + Transparencia a 1 Clic):** 3-4 platos estrella seductores sin precios en portada (evita aspecto de folleto de tarifas y scraping); 100% de precios reales y lonja en el Drawer interactivo.
  3. **Auto-Detección Trilingüe (ES | GAL | EN):** Detección instantánea vía `navigator.language` con selector manual en cabecera y persistencia.
  4. **Semáforo Inteligente de Cocina en Vivo:** Aviso de estado con hora de cierre de cocina e integración de avisos de festivos/vacaciones del panel.
  5. **SSOT con Supabase y Exportador Estático 2-en-1:** Conexión con los mismos platos de `/p/[slug]` y generación automática de bundle `.zip` autónomo para cPanel/Hostinger con `scripts/export_static_web.mjs`.
* **Estado:** Completado y Verificado `[✔ COMPLETADO]`.

---

### [2026-11-12 12:15] — Activación de Nueva Fase: Pulido y Parametrización de Páginas Web para Locales Gastronómicos (`/web/[slug]`)
* **Departamentos Sincronizados:** Dirección & Organización (Depto 1), Diseño de Marca & UI (Depto 3), Marketing & Ventas (Depto 2) e Ingeniería & Producto (Depto 4).
* **Alcance de la Fase:**
  1. Desacoplamiento de la plantilla cinemática `/web/[slug]` actualmente hardcodeada con Casa Mar da Vila, transformándola en un motor dinámico multi-local parametrizado por slug/datos de Supabase y configuración local.
  2. Inyección dinámica de identidad visual: paleta cromática, tipografías, logotipos, carrusel de ambientes Día/Noche y galería de platos de alta resolución.
  3. Formulario de reservas directas por WhatsApp con enrutamiento dinámico al teléfono propio de cada establecimiento hostelero.
  4. Enlace bidireccional fluido con la Carta QR (`/p/[slug]` o `/carta`) y soporte para enrutamiento transparente en dominios propios mediante `middleware.ts`.
* **Estado:** En curso `[⏳ EN CURSO]`.

---

### [2026-11-11 20:35] — Consolidación y Cierre de Tarea 5: Creador de Motion Graphics Fluxo (Remotion) & Google Flow
* **Departamentos Sincronizados:** Diseño de Marca & UI (Depto 3), Marketing & Ventas (Depto 2) e Ingeniería & Producto (Depto 4).
* **Módulo Entregado y Certificado:**
  1. Entorno Remotion v4 integrado en React/Next.js con aceleración GPU (`--gl=angle`), 16 componentes modulares y diseño sonoro estéreo Haas 48kHz.
  2. Rejilla estricta de ritmo a 60 fps @ 120 BPM y física de resortes sin cruces negativos ni rebotes anómalos.
  3. Skill oficial `fluxo-motion-master` y automatización CLI con `google-flow` (v2.0.3) con soporte para generación de escenas B-Roll por IA con Imagen Ancla.
  4. Inclusión en `AGENTS.md` de la sección `FLUXO_MOTION_INVARIANTS` con el protocolo de 2 Gates de aprobación previa al render final de MP4.
* **Estado:** Marcada como completada `[x]`.

---

### [2026-11-11 00:30] — Cierre de Auditoría Forense 360° y Biblia del Modelo de Negocio Fluxo
* **Departamentos Sincronizados:** Dirección General (Depto 1), Marketing & Ventas (Depto 2) e Ingeniería & Producto (Depto 4).
* **Documento Maestro Generado:** `docs/FLUXO_AUDIT_AND_BUSINESS_BIBLE.md`.
* **Conclusiones y Acuerdos:**
  1. Radiografía exhaustiva del estado funcional de todas las pantallas y rutas del repositorio.
  2. Diagnóstico de la dualidad de cartas (`/p/[slug]` monolito estático vs `/menu/[slug]` reactivo con Supabase).
  3. Fijación oficial de la matriz de precios: Plan Carta Fija (39 €/mes), Oferta Socio Fundador (50 €/mes), Plan Sala (69 €/mes), Plan Suite Completa (99 €/mes) y Cláusula de Hibernación (9 €/mes).
  4. Homogeneización de canales de contacto de WhatsApp al número oficial de soporte y ventas (+34 711 573 870).
* **Estado:** Consolidado y archivado en base de conocimiento compartida.

---

### [2026-11-10 23:28] — Registro de Nueva Tarea: Creador de Motion Graphics Fluxo (Remotion) (Tarea 5)
* **Departamentos Sincronizados:** Diseño de Marca & UI (Depto 3), Marketing & Ventas (Depto 2) e Ingeniería & Producto (Depto 4).
* **Alcance de la Tarea:**
  1. Integración del entorno Remotion en React/Next.js para la composición y renderizado programático de motion graphics corporativos de Fluxo.
  2. Creación de plantillas animadas de producto: transiciones de marca, demostraciones de flujo en sala/cocina y piezas audiovisuales para la landing page y campañas de marketing.
  3. Exportación automatizada a formatos estándar (MP4, WebM) y optimización de rendimiento.
* **Orden de Backlog Pendiente:** Tarea 2 (Vídeo Landing Page), Tarea 3 (Accionar Plan de Marketing en Campo) y Tarea 5 (Creador de Motion Graphics Fluxo - Remotion).

---

### [2026-11-10 22:35] — Cierre de Tarea 4: Hacer Carta QR para Jaratusas
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2) e Ingeniería & Producto / Program Data (Depto 4).
* **Módulo Completado:**
  - Carta digital fija y kit físico para Jaratusas finalizados según especificaciones acordadas.
* **Estado:** Marcada como completada `[x]`.

---

### [2026-11-09 16:50] — Especificaciones Técnicas de Tarea 4 (Carta QR Jaratusas) para Program Data
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2) e Ingeniería & Producto / Program Data (Depto 4).
* **Parámetros Acordados para la Carta de Jaratusas:**
  1. **Modalidad de Producto:** Carta Digital Fija (Catálogo informativo). No implementará carrito de compras, llamadas de camarero ni envío de pedidos a cocina (cumplimiento estricto del estándar de Carta Fija Digital de Fluxo).
  2. **Origen de Datos del Catálogo:** El local no dispone de carta física en papel; los productos, categorías y precios se obtendrán exclusivamente del listado de su TPV.
  3. **Identidad Visual:** Identidad y branding del local disponibles para el encabezado de la carta web y la posterior generación del kit físico de peanas QR a 300 DPI.
  4. **Directiva Operativa:** Especificaciones documentadas en backlog a la espera de la extracción del volcado del TPV antes de iniciar la maquetación.

---

### [2026-11-09 16:35] — Registro de Nueva Tarea: Hacer Carta QR para Jaratusas
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2) e Ingeniería & Producto (Depto 4).
* **Alcance de la Tarea:**
  1. Digitalización de la carta y menú de Jaratusas con estructura categorizada, alérgenos y precios oficiales.
  2. Configuración de prototipo interactivo para demostración comercial y pruebas en el local.
  3. Generación y exportación de artes gráficas y QR de alta resolución (300 DPI) para muestras físicas.
* **Orden de Backlog Pendiente:** Tarea 2 (Vídeo Landing Page), Tarea 3 (Accionar Plan de Marketing en Campo) y Tarea 4 (Hacer Carta QR para Jaratusas).

---

### [2026-11-02 10:25] — Cierre de Tarea 4: Smoke Test y Validación en Local (Pruebas de Flujo)
* **Departamentos Sincronizados:** Ingeniería & Producto (Depto 4) y Dirección General (Depto 1).
* **Flujos Verificados:**
  1. Flujo completo en `/activar/[slug]`: cálculo del 21% de IVA, bloqueo de pago manual si no se adjunta archivo de comprobante, y selector de día de cargo recurrente (día 1 a 5).
  2. Inspección del renderizado en `/web/[slug]` a 60 fps en viewport móvil (390x844) y escritorio, con neblinas de fundido activas y fluidez de render en `<canvas>` mediante scroll.
  3. Exportación en CRM a 300 DPI de la lámina física para `/demo` y la tarjeta 9:16 de Casa Mar Da Vila.
* **Estado:** Marcada como completada `[x]`.

---

### [2026-11-01 21:38] — Cierre de Tarea 6: Onboarding «Llave en Mano» con Visión IA
* **Departamentos Sincronizados:** Ingeniería & Producto (Depto 4) y Dirección General (Depto 1).
* **Módulo Completado:**
  - Endpoint `POST /api/onboarding/parse-menu` con visión multimodal y extracción tipada con Zod de los 14 alérgenos obligatorios de la UE.
  - Auto-aprovisionamiento en Supabase con generación instantánea de QR.
* **Estado:** Marcada como completada `[x]`.

---

### [2026-11-01 21:30] — Cierre e Implementación Exitosa: Tareas 5, 7, 8 y 9
* **Departamentos Sincronizados:** Ingeniería & Producto (Depto 4), Dirección General (Depto 1) y Marketing & Ventas (Depto 2).
* **Módulos Entregados y Certificados:**
  1. **Tarea 5 (Enrutamiento Multi-Dominio):**
     - [`src/middleware.ts`]: Detección de host custom vs localhost/vercel.app. Reescritura transparente de dominios de clientes (ej. `casamardavila.es`) hacia `/web/[slug]` para la home y hacia `/carta` para cartas digitales, preservando query params (`table`, `token`) y respetando rutas internas (`/api`, `/_next`, `/staff`, `/admin`).
     - [`src/lib/domain-resolver.ts`]: Caché en memoria (TTL 5 min) de mapeo de host a slug y branding de local.
  2. **Tarea 7 (Comandero Móvil Offline-First & División de Cuentas):**
     - [`src/lib/offline-sync-queue.ts`]: Motor `SyncQueue` sobre IndexedDB con mutaciones optimistas para terraza sin cobertura, auto-reintento con backoff exponencial al detectar `navigator.onLine`.
     - [`src/components/waiter/OfflineStatusBanner.tsx`]: Indicador visual de estado de red (En línea / Sin conexión) con contador de mutaciones pendientes y simulador de desconexión.
     - [`src/components/waiter/TableMoveMergeSheet.tsx`]: Traslado y fusión atómica de mesas en 2 toques.
     - [`src/components/waiter/SplitBillModal.tsx`] y [`src/lib/bill-splitter.ts`]: División de cuentas proporcional (2 a 12 partes) o ítem por ítem con cálculo en vivo de propina (0%, 5%, 10%) e IVA, y liberación automática de mesa al saldo 0,00 €.
  3. **Tarea 8 (Monitor KDS Manos Libres por Hardware):**
     - [`src/components/kds/KdsHandsFreeBar.tsx`] y [`src/lib/kds-hardware-controller.ts`]: Cola FIFO despachada con barra espaciadora o pedal USB, buffer de 10 segundos para deshacer con `Ctrl + Z`.
     - [`src/lib/kds-audio-engine.ts`]: Reconocimiento de voz push-to-talk (`«Oído mesa X»` y `«Listo mesa X»`) con Web Speech Recognition y filtro acústico selectivo (síntesis de voz Web Audio solo para cocina caliente, bebidas enrutadas en silencio).
  4. **Tarea 9 (Motor de Upselling Reactivo en Carta QR):**
     - Cadena reactiva de venta cruzada en carrito (Principal $\rightarrow$ Bebida $\rightarrow$ Entrante $\rightarrow$ Postre) con validación de alérgenos y reapertura contextual del carrusel de café y postres.
* **Verificación de Calidad:** `npx.cmd tsc --noEmit` con 0 errores de TypeScript y pruebas de integración validadas.

---

### [2026-11-01 17:35] — Activación de Tareas a Estado «EN CURSO»: Tareas 5, 7, 8 y 9
* **Departamentos Sincronizados:** Dirección General (Depto 1) e Ingeniería & Producto (Depto 4).
* **Cambio de Estado Operativo:**
  - **Tarea 5 (Enrutamiento Multi-Dominio):** Marcada como `[⏳ EN CURSO]` (configuración de middleware en Next.js para subdominios y dominios propios de restaurantes).
  - **Tarea 7 (Comandero Móvil Offline-First & División de Cuentas):** Marcada como `[⏳ EN CURSO]` (motor SyncQueue IndexedDB, optimista, fusión/traslado y split bill).
  - **Tarea 8 (Monitor KDS Manos Libres por Hardware):** Marcada como `[⏳ EN CURSO]` (cola FIFO por barra espaciadora/pedal USB, Ctrl+Z y filtro sonoro selectivo).
  - **Tarea 9 (Motor de Upselling Reactivo en Carta QR):** Marcada como `[⏳ EN CURSO]` (cadena de upselling en carrito y reapertura contextual tras 22-25 min).
* **Backlog Restante:**
  - Pendientes: Tarea 2 (Vídeo Landing), Tarea 3 (Plan Marketing Calle), Tarea 4 (Smoke Test Local), Tarea 6 (Onboarding Visión IA).
  - Completadas: Tarea 1 (Lógica Mozo/Cocina).

---

### [2026-11-01 02:35] — Reestructuración Integral de Backlog: Cierre Comercial (Fase 1) y Sprint Operativo (Fase 2)
* **Departamentos Sincronizados:** Dirección General (Depto 1), Marketing & Ventas (Depto 2) e Ingeniería & Producto (Depto 4).
* **Ajustes de Tareas Anteriores:**
  - **Eliminadas del backlog:** Antigua Tarea 2 (QR dinámico muestras) y Antigua Tarea 5 (FAQ Landing Page).
  - **Reordenadas:** Hacer Vídeo de Landing Page (pasa a Tarea 2) y Accionar Plan de Marketing y Validación en Campo (pasa a Tarea 3).
* **Nuevas Tareas Incorporadas:**
  - **FASE 1: Cierre del Bloque Comercial y Plataforma**
    - **Tarea 4 (Smoke Test y Validación en Local):** Flujo completo `/activar/[slug]` (IVA 21%, bloqueo de pago manual sin archivo, selector días 1-5); inspección 60 fps de `/web/[slug]` (390x844 móvil y desktop, neblinas y scroll canvas); descarga CRM a 300 DPI de lámina física para `/demo` y tarjeta 9:16 de Casa Mar Da Vila.
    - **Tarea 5 (Enrutamiento Multi-Dominio):** Configuración de `middleware.ts` en Next.js para reescritura de dominios propios de restaurantes (ej. `casamardavila.es` $\rightarrow$ `/web/casa-mar-da-vila`) [Baja urgencia / OpenCode].
  - **FASE 2: Sprint Operativo (Sala, Cocina y Onboarding)**
    - **Tarea 6 (Onboarding «Llave en Mano» con Visión IA - Crítica):** Endpoint `POST /api/onboarding/parse-menu` con visión multimodal, extracción estricta con esquemas Zod de los 14 alérgenos de la UE y auto-aprovisionamiento en Supabase < 30s con QRs listos [OpenCode + Antigravity].
    - **Tarea 7 (Comandero Móvil Offline-First & División de Cuentas - Alta):** Motor SyncQueue (IndexedDB con actualizaciones optimistas para terrazas), fusión/traslado de mesas en 2 toques, división proporcional o táctil de cuentas y liberación automática de QR con saldo 0,00 € [OpenCode].
    - **Tarea 8 (Monitor KDS Manos Libres por Hardware - Media):** Cola FIFO por espacio o pedal USB, buffer de 10s de deshacer (Ctrl+Z), comandos push-to-talk («Oído mesa X» / «Listo mesa X») y filtro acústico selectivo cocina/barra [OpenCode].
    - **Tarea 9 (Motor de Upselling Reactivo en Carta QR - Comercial):** Cadena reactiva de venta cruzada (Principal $\rightarrow$ Bebida $\rightarrow$ Entrante $\rightarrow$ Postre) en carrito con respeto de alérgenos y stock, y reapertura contextual tras 22-25 min de servicio [OpenCode + Antigravity].

---

### [2026-10-27 11:15] — Registro de Nueva Tarea: Implementar FAQ en Landing Page (Tarea 5)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3) e Ingeniería & Producto (Depto 4).
* **Alcance de la Tarea:**
  1. Diseñar e implementar sección interactiva de Preguntas Frecuentes (FAQ / Acordeón) en la landing page principal (`src/app/page.tsx` o componente dedicado).
  2. Abordar y resolver las principales objeciones comerciales detectadas en prospección: coexistencia con TPV existente, 0% comisiones por comanda, tolerancia y reconexión ante caídas de internet, curva de aprendizaje inmediata para el personal, y compatibilidad BYOD (dispositivos móviles/tablets sin hardware propietario).
  3. Accesibilidad semántica y optimización para conversión en visitas comerciales.
* **Orden de Backlog Activo:** Tarea 2 (QR dinámico muestras), Tarea 3 (Vídeo landing), Tarea 4 (Plan marketing y calle), Tarea 5 (FAQ Landing Page). Tarea de QR masivo de mesas archivada en espera.

---


### [2026-10-26 21:55] — Integración del Mapa Interactivo de Prospección en el CRM (/admin/crm)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Dirección General / Fundador (Depto 1) e Ingeniería & Producto (Depto 4).
* **Módulo Implementado:**
  1. **Geolocalización Auditada de Noia:** [`src/lib/crm/geo-utils.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/crm/geo-utils.ts) geocodifica los 34 establecimientos prospectados en Noia con coordenadas reales y dispersión determinista por zonas (Casco Histórico, Alameda, Malecón, Curro, Centro y Periferia).
  2. **Componente de Mapa Leaflet:** [`src/components/crm/CRMMap.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/components/crm/CRMMap.tsx) implementa mapa interactivo con teselas CartoDB Dark Matter / Voyager, marcadores de alto contraste coloreados por estado comercial con badge de puntuación (Score 4.2 a 9.6) y halo luminoso en pilotos activos.
  3. **Ficha Táctica al Seleccionar Ubicación:** Al pulsar cualquier pin del mapa, se despliega una ficha flotante (drawer táctil en móvil) con el nombre del local, ICP, dirección, estado, días de piloto restantes, MRR proyectado, notas de dolor, y botones directos de navegación GPS en Google Maps, WhatsApp, llamada y apertura de ficha completa.
  4. **Conmutador de Vista Triple en Dashboard:** [`src/app/admin/crm/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/admin/crm/page.tsx) incorpora la pestaña **"Mapa"** junto a "Pipeline" y "Tabla", respetando en tiempo real los filtros de búsqueda, zona e ICP.
* **Verificación:** TypeScript (`npx.cmd tsc --noEmit`), test suite y compilación de producción (`npm run build`) completados con 0 errores.

---


### [2026-10-26 21:20] — Blindaje Criptográfico y Anti-Fuerza Bruta del CRM (Solo Fundador)
* **Departamentos Sincronizados:** Dirección General / Fundador (Depto 1), Seguridad & Auditoría e Ingeniería & Producto (Depto 4).
* **Capas de Seguridad Implementadas:**
  1. **Revocación de PINs Secundarios:** Revocado el PIN de prueba `9999`. Único PIN maestro autorizado: `4154928`.
  2. **Inmunidad a Timing Attacks:** Validación con `crypto.timingSafeEqual` sobre digests SHA-256 en tiempo constante.
  3. **Blindaje Anti-Fuerza Bruta:** Rate limiter por IP en `/api/crm/auth` que bloquea el acceso durante 15 minutos tras 5 intentos erróneos (HTTP 429) y añade retardo de 200ms por fallo.
  4. **Ligado Criptográfico a Dispositivo:** El token de sesión HMAC SHA-256 encapsula la huella digital del User-Agent del dispositivo; cookies extraídas o copiadas no son válidas en otros navegadores.
  5. **Cero Fugas en Bundle Cliente:** Eliminado cualquier rastro del PIN del código frontend y de la interfaz visual.
  6. **Bloqueo a Motores de Búsqueda:** [`src/app/robots.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/robots.ts) bloquea `/admin/` y el enlace cuenta con `rel="nofollow noopener"`.
* **Verificación:** Tests automatizados, auditoría RLS y TypeScript (`npx.cmd tsc --noEmit`) completados con 0 errores.

---


### [2026-10-26 21:00] — Botón Dedicado Inferior con Flecha para Acceso al CRM (/admin/crm)
* **Departamentos Sincronizados:** Dirección General / Fundador (Depto 1), Diseño de Marca & UI (Depto 3) e Ingeniería & Producto (Depto 4).
* **Elemento Incorporado:**
  - [`src/app/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/page.tsx): Se añadió un botón táctil destacado abajo del todo en el pie de página con texto **"Acceder al CRM"**, indicador verde pulsante y flechita (`ArrowRight`).
  - **Navegación Robusta en Móvil:** Implementa enlace estándar con fallback imperativo mediante `window.location.assign('/admin/crm')` y `touch-manipulation` a ancho completo (`w-full sm:w-auto`), garantizando que cualquier navegador móvil acceda sin fricción.
* **Verificación:** TypeScript (`npx.cmd tsc --noEmit`) y tests de CRM completados con 0 errores.

---


### [2026-10-26 20:55] — Blindaje Móvil de Acceso al CRM (Hitbox Táctil, SVG WebKit Fix y Dual-Auth Bearer)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3) e Ingeniería & Producto (Depto 4).
* **Problema Resuelto:** En navegadores móviles (iOS Safari / Chrome Android), el toque sobre el isotipo del footer no disparaba la navegación debido a captura de eventos en el SVG y un área táctil reducida (36px). Además, en entornos de red local sin HTTPS, las cookies con flag `secure` eran descartadas por el navegador móvil provocando rebote al modal de autenticación.
* **Soluciones Implementadas:**
  1. **Hitbox y Eventos Táctiles en el Footer:** [`src/app/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/page.tsx) ahora agrupa logo + texto con `p-2.5 -m-2.5` (>48px útiles), `touch-manipulation` y `pointer-events-none` en el SVG para garantizar que todo toque en pantalla móvil dispare la navegación.
  2. **Teclado Táctil + Input Nativo Móvil:** [`src/components/crm/CRMAuthModal.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/components/crm/CRMAuthModal.tsx) cuenta con teclado en pantalla de respuesta inmediata (`active:scale-95`), soporte para teclado numérico nativo del teléfono (`inputMode="numeric"`), opción de pegar el PIN `4154928` y conmutador visual de contraseña.
  3. **Persistencia Dual (Cookie + LocalStorage Bearer):** [`src/app/admin/crm/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/admin/crm/page.tsx) y [`src/app/api/crm/auth/route.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/api/crm/auth/route.ts) propagan el token mediante cabecera `Authorization: Bearer`, asegurando funcionamiento tanto en HTTPS como en pruebas por IP local sin caídas de sesión.
* **Verificación:** Tests y TypeScript (`npx.cmd tsc --noEmit`) completados con 0 errores.

---


### [2026-10-26 19:50] — Acceso Secreto al CRM desde el Isotipo del Footer y PIN Maestro 4154928
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Dirección General / Fundador (Depto 1) e Ingeniería & Producto (Depto 4).
* **Cambios Implementados:**
  1. **Acceso Directo desde el Footer:**
     - [`src/app/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/page.tsx): El isotipo oficial de Fluxo (`<FluxoLogo size="sm" />`) en el pie de página principal ha sido vinculado directamente mediante `<Link href="/admin/crm">` con animación táctil y cursor pointer.
  2. **Configuración del PIN Maestro `4154928`:**
     - [`src/lib/auth/crm-auth.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/auth/crm-auth.ts): PIN maestro prioritario fijado en `4154928`.
     - [`src/components/crm/CRMAuthModal.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/components/crm/CRMAuthModal.tsx): Interfaz de entrada actualizada con 7 indicadores visuales de dígitos, detección automática de 7 dígitos y auto-desbloqueo inmediato al completar el PIN `4154928`.
* **Verificación:** Pruebas automatizadas y TypeScript (`npx.cmd tsc --noEmit`) completados con 0 errores.

---


### [2026-10-26 18:50] — Despliegue del Módulo CRM Comercial del Fundador (/admin/crm) & Protección PIN Maestro
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Dirección General / Fundador (Depto 1) e Ingeniería & Producto (Depto 4).
* **Entregables Implementados:**
  1. **Módulo de CRM Completo en `/admin/crm`:**
     - [`src/app/admin/crm/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/admin/crm/page.tsx): Panel visual móvil/escritorio con KPIs en tiempo real (MRR Ganado, ARR, Pipeline Ponderado, Pilotos Activos, Conversión y Universo de Locales), selector de vista Dual (Kanban horizontal y Tabla detallada), filtros por Zona, ICP y Plan, y exportación de datos en 1 clic a Excel/CSV.
     - [`src/components/crm/CRMAuthModal.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/components/crm/CRMAuthModal.tsx): Teclado numérico táctil móvil con bloqueo por PIN Maestro (`9999` / `MASTER_ADMIN_PIN`) y sesión persistente de 30 días mediante cookie segura HTTP-Only (`fluxo_founder_session`).
     - [`src/components/crm/CRMQuickAddModal.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/components/crm/CRMQuickAddModal.tsx): Formulario optimizado para captura en calle en 30 segundos a pie de local.
     - [`src/components/crm/CRMLeadDetailModal.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/components/crm/CRMLeadDetailModal.tsx): Ficha táctica con botón directo a WhatsApp (mensaje preconfigurado por ICP), llamada telefónica, enlace a Google Maps, barra de progreso del piloto de 14 días ("Día X de 14") y selector de etiquetas rápidas de visita.
  2. **Arquitectura y Backend Resiliente:**
     - [`supabase/migrations/20261026_crm_leads.sql`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/supabase/migrations/20261026_crm_leads.sql): Tabla PostgreSQL `crm_leads` con índices de aceleración y RLS.
     - [`src/lib/supabase/repositories/crm.repository.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/supabase/repositories/crm.repository.ts): Repositorio con SSOT en Supabase y respaldo de memoria local precargado con los 35 locales investigados de Noia (cero caídas en zonas con mala cobertura móvil en el casco histórico).
     - [`src/lib/auth/crm-auth.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/auth/crm-auth.ts) & [`src/app/api/crm/auth/route.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/api/crm/auth/route.ts): Endpoints de autenticación criptográfica HMAC SHA-256 para el fundador.
     - [`src/app/api/crm/route.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/api/crm/route.ts): API REST completa (GET, POST, PATCH, DELETE) con generador de CSV con BOM UTF-8 para Excel en Windows.
     - [`scripts/test_crm_system.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/scripts/test_crm_system.ts): Suite de verificación automatizada ejecutada con 100% de éxito.
* **Verificación:** `npx.cmd tsc --noEmit` completado con 0 errores de compilación.

---

### [2026-10-26 18:15] — Generación del Dossier Ejecutivo PDF de Ventas y Promoción (Fase 1: Noia)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3) e Ingeniería & Producto (Depto 4).
* **Entregables Generados:**
  - [`docs/Dossier_Estrategico_Ventas_Fase_1_Fluxo.pdf`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/Dossier_Estrategico_Ventas_Fase_1_Fluxo.pdf) (Documento PDF de 4 páginas A4 de alta fidelidad, con copias automáticas en el Escritorio y Descargas del usuario).
  - [`scripts/generate_sales_dossier_fase1_pdf.mjs`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/scripts/generate_sales_dossier_fase1_pdf.mjs) (Compilador automatizado con Chromium y maquetación `@media print`).
* **Hitos del Dossier:**
  1. *Estructura Bifolio de 4 Páginas A4:* P1 (Portada y Modelo Service-as-a-Software), P2 (Escalera Modular de 4 Niveles y Comparativa de Mercado), P3 (Guión de 90s y Derribo Quirúrgico de Objeciones) y P4 (CRM Top 6 de Noia & Hoja de Ruta de Conversión del Piloto).
  2. *Cumplimiento Estricto de Marca y Accesibilidad:* Isotipo invertido oficial de Fluxo sobre fondo blanco, tipografías corporativas (Plus Jakarta Sans y Outfit), contraste estricto y terminología culinaria universal accesible.
  3. *Verificación de Paginación:* 0 desbordamientos verticales (`scrollHeight === clientHeight` en las 4 páginas).

---

### [2026-10-26 17:30] — Plan de Desembarco en Calle: Estrategia Caballo de Troya (Carta Digital 39€) y Guía de Campo Noia
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Organización General (Depto 1) e Ingeniería & Producto (Depto 4).
* **Documentos Impactados / Creados:**
  - [`docs/departamentos/2_marketing/plan_desembarco_carta_digital_noia.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/plan_desembarco_carta_digital_noia.md) (Nueva guía de campo operativa).
  - [`docs/departamentos/2_marketing/manual_prospeccion_y_objeciones.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/manual_prospeccion_y_objeciones.md) (Incorporada bifurcación Track A - Carta vs Track B - Sala).
* **Decisiones y Protocolo Aprobado:**
  1. *Foco Prioritario en Carta Digital (39€/mes):* El abordaje en frío arranca 100% centrado en carta rápida + fotos + alérgenos + Google Review Booster para eliminar cualquier miedo o sobrecarga en el hostelero.
  2. *Demostración Pantalla a Pantalla:* Al no disponer aún de QR plastificado impreso, la demo se ejecuta directamente enseñando la carta en el móvil del fundador o proyectando el QR en pantalla para lectura directa del hostelero.
  3. *Duración del Piloto a 14 Días:* Confirmado el periodo de prueba de 2 fines de semana completos para medir reseñas y visitas antes de formalizar la cuota recurrente.
  4. *Ruta de Escalado:* Mes 1 (Carta 39€) $\rightarrow$ Mes 2 (Añadir Llamador y Pedir Cuenta con Datáfono - Plan Sala 69€) $\rightarrow$ Mes 3 (Cocina KDS - Plan Full 99€).

---

### [2026-10-26 17:00] — Adopción Estratégica: Modelo "Service-as-a-Software" (Sequoia / Euge Oller)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Documentos Actualizados:**
  - [`docs/departamentos/1_organizacion/registro_ideas_y_decisiones.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/1_organizacion/registro_ideas_y_decisiones.md) (`DEC-34`).
  - [`docs/departamentos/2_marketing/manual_prospeccion_y_objeciones.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/manual_prospeccion_y_objeciones.md) (Nueva Objeción 14: *"No tengo tiempo para cargar fotos ni configurar nada"*).
* **Decisiones Operativas Consolidadas:**
  1. *De Software Autogestionable a Servicio Empaquetado:* No se vende una herramienta vacía; el equipo de Fluxo entrega el sistema 100% montado en 24h absorbiendo la carga de datos mediante agentes e IA interna.
  2. *Defensa y Retención (Moat Físico):* Se ratifica que la verdadera barrera de retención de Fluxo frente a agencias de marketing o clones de IA radica en el control operativo en vivo de sala y cocina (Comandero reactivo + Monitor KDS por turnos).
  3. *Reencuadre de la Cuota de Setup (149€):* Se comercializa como consultoría de digitalización y puesta a punto, bonificable al 100% como palanca de cierre.

---

### [2026-10-26 18:10] — Nueva Tarea: Activación de Prospección Comercial y Feedback en Calle (Tarea 4)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Dirección General y Producto / Program Data (Depto 4).
* **Definición de la Tarea:**
  - **Acción Operativa:** Salida a calle en locales objetivo (Noia / Barbanza / Santiago) para ofrecer la Carta QR / Plan Carta e iniciar el proceso de validación real.
  - **Objetivo Estratégico:** Recopilar feedback cualitativo y cuantitativo directo de hosteleros y camareros sobre el flujo completo de Fluxo.
  - **Estado en Backlog:** Registrada como **Tarea 4** en la lista activa de prioridades.

---

### [2026-10-26 18:05] — Nueva Tarea: Producción del Vídeo de la Landing Page (Tarea 3)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3) e Ingeniería & Producto / Program Data (Depto 4).
* **Definición de la Tarea:**
  - **Requisito:** Planificar, grabar/capturar y maquetar el vídeo oficial para la Landing Page de Fluxo.
  - **Objetivo Comercial:** Mostrar en <45 segundos el dolor de la terraza (paseos innecesarios, manos levantadas ignoradas), la inmediatez del pedido y la cuenta con tarjeta al instante.
  - **Estado en Backlog:** Registrada como **Tarea 3** en la lista activa de prioridades.

---

### [2026-10-26 16:15] — Consolidación Técnica: Lógica Compleja de Mozo y Cocina Certificada (Tarea 1 Done)
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4), Dirección General y Organización.
* **Hito Alcanzado:**
  - **Tarea 1 marcada como COMPLETADA [x]**.
  - Flujo de sincronización de sala y cocina validado: estados de pedidos, transiciones en comandero y KDS, y cierre de servicio consolidados.
  - **Única tarea activa restante en el backlog prioritario:** Tarea 2 — QR Dinámico y Personalizable para Muestras Comerciales.

---

### [2026-10-19 23:20] — Estrategia de Dominio Oficial: Disponibilidad y Precios (fluxogastro.com y fluxogastro.es)
* **Departamentos Sincronizados:** Diseño de Marca & UI/UX (Depto 3), Dirección General y Organización (Depto 1).
* **Documentos Actualizados / Creados:**
  - [`docs/departamentos/3_diseno_marca/dominio_y_presencia_web.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/3_diseno_marca/dominio_y_presencia_web.md) (Nueva especificación técnica).
  - [`docs/departamentos/1_organizacion/registro_ideas_y_decisiones.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/1_organizacion/registro_ideas_y_decisiones.md) (`DEC-33`).
* **Hitos Consolidados:**
  1. *Disponibilidad de Dominio Principal:* Verificado que **`fluxogastro.com`** está disponible para registro inmediato.
  2. *Benchmark de Precios Mayoristas:* Vercel Domains ahora opera con el programa *Domains at cost* a **11,25 $/año** (~10,35 €/año), igualando prácticamente a registradores mayoristas como Cloudflare (10,44 $/año) y Porkbun (11,08 $/año), con la ventaja añadida de automatización total en 1 clic de DNS y SSL.
  3. *Protección de Marca Nacional:* Confirmado que **`fluxogastro.es`** está disponible a **6,95 €/año** en DonDominio para redirección 301.
  4. *Descarte Definitivo:* `fluxosystem.com` queda descartado por estar ocupado desde 2023 por un tercero.

---

### [2026-10-19 16:45] — Sincronización Program Data: Fidelización Web Base, Wallet en Backlog y Módulo "El Habitual"
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4), Organización General (Depto 1) y Marketing & Ventas (Depto 2).
* **Documentos Impactados:**
  - [`docs/departamentos/1_organizacion/registro_ideas_y_decisiones.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/1_organizacion/registro_ideas_y_decisiones.md) (`DEC-32` y Backlog Priorizado).
  - [`docs/departamentos/1_organizacion/roadmap_y_organigrama.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/1_organizacion/roadmap_y_organigrama.md) (Fase 1 completada en sala/cocina).
* **Acuerdos Registrados:**
  1. *Fidelización Web como SSOT y Base de Lanzamiento (DEC-32):* Se ratifica la solución web actual (cuenta de usuario sin descarga de apps, saldo retenido escrow en Supabase, canje automático en comanda) como el estándar de producción. Cero fricción para comensales y sin costes fijos de cuentas de desarrollador de Apple/Google.
  2. *Pases Apple/Google Wallet a Backlog Suite:* La integración de pases `.pkpass` y notificaciones por geofencing (100m) queda catalogada como módulo avanzado para locales de alta gama o planes superiores.
  3. *Módulo "El Habitual / Lo de Siempre":* Incorporado al backlog técnico: tarjeta en carta web para reordenar en 1 toque y alerta de clientes inactivos (>30 días) en panel admin.
  4. *Efecto Dotación en Demos:* Vinculado a la Tarea 2 de Program Data para precargar cartas reales con fotos al visitar locales en Noia.

---

### [2026-10-19 16:15] — Inteligencia de Marketing B2B y Roadmap de Producto (Colección 76 Reels Instagram)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3) e Ingeniería & Producto (Depto 4).
* **Documento Consolidado:** [`docs/departamentos/2_marketing/analisis_coleccion_instagram_fluxo_ideas.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/analisis_coleccion_instagram_fluxo_ideas.md).
* **Hitos e Incorporaciones Realizadas:**
  1. *Análisis Forense de 76 Reels Guardados:* Clasificados en 4 Ejes Estratégicos (Competencia SaaS Gastro, Neuroventas/Cierre B2B, Creación de Video Marketing Ágil y Confiabilidad/Seguridad como Argumento).
  2. *Definición de 4 Nuevas Features de Marketing y Producto:*
     - **Feature 1: Llamador con Motivo en 1 Toque:** Pedir cuenta (tarjeta/efectivo), pedir otra bebida o ayuda; elimina el 50% de los paseos en vacío del camarero.
     - **Feature 2: Módulo "El Habitual / Memoria de Pedido":** Reordenar "lo de siempre en 1 toque" y detección de clientes inactivos (>30 días) para fidelización y retención.
     - **Feature 3: Efecto Dotación (Endowment Effect) en Demostraciones Presenciales:** Visitar al hostelero con su carta y fotos ya montadas en Fluxo para multiplicar el valor percibido.
     - **Feature 4: Fidelización Digital Nativa en Móvil sin Apps:** Tarjeta monedero/sellos digitales sin descargas de App Store.
  3. *Actualización de Manuales de Campo:*
     - Incorporadas 3 nuevas objeciones (Objeciones 11, 12 y 13) a [`manual_prospeccion_y_objeciones.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/manual_prospeccion_y_objeciones.md) sobre memoria de camareros veteranos, visibilidad en redes vs gestión en sala, y percepción del móvil en sala.
  4. *Banco de 10 Guiones para Reels de Captación:* Estructurados con ganchos visuales (0-3s), agitación del problema, solución en pantalla y llamada a la acción hacia el piloto de 14 días.

---

### [2026-10-18 21:05] — Nueva Tarea Técnica y Comercial: QR Dinámico para Demostraciones de Venta (Tarea 2)
* **Departamentos Sincronizados:** Marketing & Ventas (Depto 2), Diseño de Marca (Depto 3) e Ingeniería & Producto / Program Data (Depto 4).
* **Definición de la Tarea:**
  - **Requisito:** Diseñar un soporte físico/digital de código QR de alta presencia estética ("QR de Demostración Fluxo") que apunte a una URL fija/permanente (ej. `fluxo-system.com/demo` o con parámetro de redirección configurable).
  - **Funcionalidad Dinámica:** Permitir al fundador/comercial conmutar el destino o cargar al vuelo la carta de muestra correspondiente al restaurante que va a visitar (ej. hamburguesería, tapería gallega, pizzería o menú personalizado con el logo del local) sin tener que reimprimir el código QR físico.
  - **Estado en Backlog:** Registrada como **`Tarea 2`** en Program Data y Marketing.

---

### [2026-10-18 09:00] — Vigilancia Diaria de Mercado e Inteligencia B2B (4 Cuadrantes)
* **Departamentos Sincronizados:** Organización General (COO), Marketing & Ventas, Diseño de Marca & UI, Ingeniería & Producto (Program Data) y Learning & Intelligence.
* **Acción Realizada:**
  1. **Marketing & Ventas (Depto 2):**
     - Generado informe diario `docs/departamentos/2_marketing/investigaciones_diarias/2026-10-18_inteligencia_mercado.md` cubriendo los 4 cuadrantes (Competidores, Normativa, Sala/Personal e IA).
     - Actualizado `manual_prospeccion_y_objeciones.md` con 3 nuevas Battle Cards frente a Qamarero, escasez de camareros y calendario Veri*Factu.
     - Focalizadas oportunidades comerciales en Noia (Fase 2), Barbanza (Fase 3) y Santiago (Fase 4).
  2. **Diseño de Marca & UI (Depto 3):**
     - Ratificada la jerarquía visual de alto contraste y botones táctiles industriales (>70px) para cocina KDS y visibilidad solar en cartas QR de terraza.
  3. **Organización General & COO (Depto 1):**
     - Auditoría y confirmación de la matriz canónica de precios DEC-06: Carta (39€), Sala (69€), Full (99€), Suite (139€) y Setup (149€ bonificable 100%).
  4. **Ingeniería & Producto / Program Data (Depto 4):**
     - Ejecución automatizada del motor de inteligencia de mercado (`scripts/daily_market_intelligence.mjs`).
     - Verificación de 0 errores en compilación Next.js 14 (`npm run build` PASS).
  5. **Learning & Intelligence (Depto 5):**
     - Consolidación de la lección didáctica matutina con la analogía del "Pase de Cocina y el Mozo Gatekeeper".
     - Compilado y actualizado el documento didáctico PDF en la raíz del workspace (`Lecciones_Fluxo_18_10_2026.pdf`).
* **Impacto Operativo:** Alineación estratégica integral y disponibilidad de argumentario comercial actualizado para prospección a pie de calle en Galicia.
* **Verificación del Sistema:** Pipeline automatizado ejecutado con éxito (0 errores).


---

### [2026-10-17 17:45] — Base de Datos Maestra CRM de Noia (35 Locales Activos + 5 Exclusiones) y Ruta Táctica
* **Departamentos Sincronizados:** Marketing & Ventas ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Dirección General y Organización.
* **Documento Consolidado:** [`docs/departamentos/2_marketing/prospeccion_locales_noia.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/prospeccion_locales_noia.md).
* **Hitos y Decisiones del Análisis DeepResearch:**
  1. *Censo Completo de 40 Locales en Noia:* Estructurados los **35 locales activos** por puntuación (Tier 1, Tier 2 y Tier 3) y perfil (`[ICP-CARLOS]`, `[ICP-MARTIN]`, `[ICP-LUCIA]`), más la **lista negra de 5 exclusiones** (*A Casa da Maiana* cerrado, *Telepizza* franquicia, *Kebabs*, *O Lar* pub nocturno y bares <8 mesas).
  2. *Correcciones Críticas de Campo:*
     - Prohibido mencionar *"RestoBar Noia en Rúa do Curro"* como si fuera un bar real vecino (en Noia todos los hosteleros se conocen y detectarían que es ficticio); se presenta como *Simulación Financiera Estándar*.
     - Detectada sinergia de grupo empresarial **2x1 (*Hostelería Rosende*)**: propietarios tanto de **Casa Mar da Vila** (Porta da Vila, 6) como de **Don Juan Gastrofusión** (Alameda / Xenaro Carrero, 25).
     - Ascendidos **Casa Mar da Vila** (3 zonas ciegas + visor pasivo Ágora POS) y **Babilonia Brunch** (sin reservas + carta visual + 8 sellos) al grupo de ataque prioritario.
  3. *Ruta de Calle Top 6 (Menos de 4 min a pie):* 1. Casa Mar da Vila $\rightarrow$ 2. Babilonia Brunch $\rightarrow$ 3. Tapería Adega do Pazo (Score 9.6, 3 terrazas en distintas plantas) $\rightarrow$ 4. La Parra Tapería (columnas de soportales) $\rightarrow$ 5. Cervexería Equs $\rightarrow$ 6. Pizzería Mamma Mía (20 mesas + web rota).

---

### [2026-10-16 20:25] — Fichas de Prospección Real en Noia (Casa Mar da Vila & Babilonia Brunch) y Benchmark de Fidelización/Personal
* **Departamentos Sincronizados:** Marketing & Ventas ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Dirección General y Organización.
* **Documento Actualizado:** [`docs/departamentos/2_marketing/prospeccion_locales_noia.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/prospeccion_locales_noia.md).
* **Acciones y Hallazgos Consolidados:**
  1. *Ficha Lead 1 — Casa Mar da Vila (`@casamardavilanoia` | Porta da Vila, 6, Noia):*
     - Distribución con **"mesas ciegas"** (terraza exterior, terraza acristalada y jardín).
     - Actualmente utiliza visor pasivo de *Ágora POS* (`smartmenu.agorapos.com`) y enlace `mailto:` para reservas. Nota Google: 4,1 ⭐ (quejas por demoras cuando se llenan las zonas).
     - **Abordaje Fluxo:** Piloto de 4-5 QRs en jardín/terraza acristalada para avisos directos al camarero y petición de cuenta con tarjeta + embudo para subir nota en Google Maps (Plan Sala 69€ / Full 99€).
  2. *Ficha Lead 2 — Babilonia Brunch (`@babilonia.brunch` | Rúa Cantón, 8, Noia):*
     - Cafetería de especialidad y *brunch* de espacio reducido que **no admite reservas** (cierra los miércoles). Nota Google: 4,4 ⭐.
     - **Abordaje Fluxo:** Carta visual de alto impacto para subir ticket medio por antojo + botón de pedir cuenta rápida para liberar mesas cuando hay cola + tarjeta de **8 sellos digitales** para clientes recurrentes de Noia (Plan Carta 39€ / Sala 69€).
  3. *Benchmark Complementario (`@comeback_loyalty` y `@unusualcrew.eu`):*
     - Frente a soluciones sueltas de fidelización de 21 días (*Comeback*), Fluxo unifica operativa de sala + sellos + reseñas Google en 14 días (2 fines de semana).
     - Se incorpora el argumento de escasez de personal (*Unusual Crew*): hacer que 2 camareros rindan como 3 sin quemarse.

---

### [2026-10-14 18:15] — Consolidación Técnica: Purga del Reporte Mensual y Estadísticas (Tarea 2 Check)
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4), Dirección General y Organización.
* **Hito Alcanzado:**
  - Estructura del **Reporte Mensual y Estadísticas** purgada, limpia y consolidada en base.
  - Se adopta la directiva estratégica de congelar esta versión base y posponer ajustes finos de métricas para la fase de validación empírica con clientes reales en sala, evitando sobreingeniería teórica.
  - **Tarea 2 marcada como COMPLETADA [x]**.
  - **Única tarea activa restante en Program Data:** `Tarea 1 — Fixear Lógica Compleja de Mozo y Cocina`.

---

### [2026-10-14 16:55] — Reestructuración de Tareas Técnicas Activas de Program Data
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4) y Organización General (Depto 1).
* **Actualización del Backlog Prioritario:**
  1. **Tarea de Generación de Códigos QR:** Pasa formalmente a estado `[STANDBY]` (oculta del listado activo hasta agotar el resto de tareas).
  2. **Unificación de Tareas (Antiguas Tareas 2 y 4):** Se fusionan la verificación de errores y la simulación de servicio en una única tarea nuclear: **`Tarea 1: Fixear Lógica Compleja de Mozo y Cocina`** (abarcando transiciones atómicas, filtros KDS, sincronización en vivo y cierre de mesas).
  3. **Tarea Final:** **`Tarea 2: Finalizar Detalles del Reporte y Estadísticas`** (ajustes visuales, métricas y exportación en el visor mensual).

---

### [2026-10-13 16:45] — Manual de Neuroventas, Mesas Ciegas, Sellos y Presupuesto de Soportes
* **Departamentos Sincronizados:** Marketing & Ventas ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Dirección General y Producto.
* **Documento Consolidado:** [`docs/departamentos/2_marketing/manual_neuroventas_y_cierre_comercial.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/manual_neuroventas_y_cierre_comercial.md).
* **Definiciones y Acuerdos Finales del Debate:**
  1. *El Argumento de la "Mesa Ciega" (Punto 1):* Se amplía el nicho a locales con mesas fuera del campo de visión del camarero (terrazas detrás de toldos/columnas, salones en 'L', altillos). Fluxo resuelve el problema de la mano levantada que nadie ve.
  2. *Catálogo de Recompensas por Sellos (Punto 2):* Regla de Alto Valor Percibido / Bajo Coste de Materia Prima:
     - Cafeterías: 8º café o croissant (coste 0,20€ / valor 1,80€).
     - Cervecerías/Bares: Caña o ración de patatas/tapa casera (coste 0,50€ / valor 3,50€).
     - Pizzerías/Restaurantes: Postre o entrante en siguiente visita (coste 0,80€ / valor 5,50€).
  3. *Argumentario de Cierre Asertivo (Punto 3):* Enfoque en organizar el negocio, no depender de la atención inmediata de un solo mozo y ganar más dinero por rotación limpia de mesas.
  4. *Presupuesto de Soportes Físicos y Kit Piloto Mínimo (Punto 5):* 
     - Madera tratada o metacrilato + vinilo laminado lavable = ~1,60 €/mesa.
     - **Kit Piloto Zona Crítica (4 a 5 QRs):** Inversión mínima de solo **~6,40 € a 8,00 €** para testear la zona más lejana o 'mesa ciega' sin comprometer presupuesto.
     - Amortización inmediata con el primer cliente mensual.
  5. *Autofinanciación de Higgsfield (Punto 6):* El primer cliente captado (Plan Sala 69€ o Full 99€) financia directamente la herramienta para los vídeos cinematográficos de alto impacto.

---

### [2026-10-13 15:15] — Análisis Forense de 22 Reels Virales (HORECA B2B) y 5 Fórmulas de Contenido

### [2026-10-13 15:15] — Análisis Forense de 22 Reels Virales (HORECA B2B) y 5 Fórmulas de Contenido
* **Departamentos Sincronizados:** Marketing & Ventas ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Dirección General y Diseño de Marca.
* **Documento Creado:** [`docs/departamentos/2_marketing/analisis_reels_benchmark_viral_horeca.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/analisis_reels_benchmark_viral_horeca.md).
* **Acciones y Conclusiones Principales:**
  1. *Desglose de los 22 Impactos:* Identificados 5 arquetipos de contenido probados en cuentas líderes (`@coffeefy.app`, `@tapstars.ok`, `@lacarta.app`, `@forkpi`, `@menuly.ar`, `@ordermanager_es`, `@flypaxapp`, `@heydiga`):
     - **Arquetipo 1 (Fidelización & Reseñas Google):** Comparativa de "dos locales en la misma calle" (sellos digitales sin app + reseñas en Google Maps). Valida el módulo de puntos por email de Fluxo v1.2.
     - **Arquetipo 2 (El Camarero Atleta):** Cuantificación de los 12-15 km por turno en terraza y eliminación de los paseos vacíos gracias al comandero en móvil (BYOD).
     - **Arquetipo 3 (La Tortura del PDF):** Fricción visual del zoom en cartas PDF vs carta web ultrarrápida con fotos y alérgenos en regla.
     - **Arquetipo 4 (Comanda Perdida en Cocina):** Estrés de tickets de papel grasientos vs pantalla de cocina KDS en cualquier tablet o pantalla económica con filtro Mozo Gatekeeper.
     - **Arquetipo 5 (Anti-Hardware Pesado):** TPVs tradicionales de 2.000€ con permanencia vs solución ligera en la nube desde 39€/69€/mes a 0€ de hardware.
  2. *Plan Operativo para Galicia:* Grabación con el fundador en locales reales de Noia, Barbanza y Santiago durante horas valle, vinculando cada vídeo al Acuerdo Piloto de 14 Días a 0€.
* **Invariantes:** Mantenimiento de precios canónicos (39€ Carta, 69€ Sala, 99€ Full, 139€ Suite, 149€ Setup bonificado) y cero jerga corporativa/culinaria.

---

### [2026-10-13 12:25] — Reordenamiento y Nuevas Tareas Técnicas de Program Data (Tareas 1 a 4)
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4) y Organización General (Depto 1).
* **Actualización del Backlog:** Se abandona la nomenclatura histórica (Puntos 1 al 11) y se reinicia la numeración limpia con las 4 tareas pendientes prioritarias:
  1. **Tarea 1 — Generación Masiva de Códigos QR para Mesas (25-30+):** Selector interactivo de cantidad de mesas y lote para exportación a PDF en [`src/app/staff/qr/[slug]/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/staff/qr/%5Bslug%5D/page.tsx).
  2. **Tarea 2 — Verificación y Corrección de Errores v1.0 y v1.2:** Auditoría de tipado estricto (`tsc --noEmit`), build limpio en producción (`npm run build`) y blindaje de endpoints.
  3. **Tarea 3 — Finalizar Estructura de Reporte y Muestra de Estadísticas:** Consolidación de métricas de rendimiento (mesas dobladas, rotación, ticket medio y analítica en `/api/analytics` y visor mensual).
  4. **Tarea 4 — Simulación Completa del Servicio:** Ensayo integral en vivo del flujo operativo continuo (Mesa Comensal -> Mozo Comandero -> Cocina KDS -> Petición de Cuenta y Cierre).

---

### [2026-10-13 12:22] — Nueva Tarea Técnica: Verificación Exhaustiva y Fixeo de Errores v1.0 y v1.2 (Punto 11)
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4) y Organización General (Depto 1).
* **Definición de Tarea:**
  - **Requisito:** Llevar a cabo una auditoría integral cruzada de estabilidad técnica entre la versión base estable (v1.0) y la versión modular con soporte multi-idioma (v1.2).
  - **Alcance Operativo:**
    1. *Comprobación Estricta de Tipado:* `npx.cmd tsc --noEmit` para erradicar cualquier fallo de interfaz o tipos residuales.
    2. *Compilación Limpia:* `npm.cmd run build` garantizando generación óptima de rutas estáticas y dinámicas en Vercel.
    3. *Ciclo de Comanda E2E sin Regresiones:* Carta -> Mozo (Comandero) -> Cocina (KDS) -> Pedido de Cuenta -> Google Review Booster.
    4. *Cero Errores en Consola y Anti-Phantom Data:* Revisión de trazas en `system_error_logs` y ausencia de eventos provisionales en memoria.

---

### [2026-10-13 12:05] — Cumplimentación Formal LSSI-CE: Identificación Fiscal del Titular (Punto 3.1)
* **Departamentos Sincronizados:** Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Acciones Realizadas:**
  - **Página Legal ([`src/app/legal/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/legal/page.tsx)):** Integrada pestaña formal de *Aviso Legal (LSSI-CE)* con los datos identificativos y tributarios del titular de la plataforma:
    - **Titular:** Emiliano Gomez
    - **NIF / NIE:** Z5536581A
    - **Domicilio de notificaciones:** Galicia, España
    - **Email oficial:** `contactofluxosystem@gmail.com`
    - **Delimitación de actividad:** Plataforma SaaS de telecomanda, carta interactiva y pantallas de cocina.
  - Actualizadas las referencias al responsable de tratamiento en la Política de Privacidad (RGPD) y en la cláusula de notificaciones de los Términos de Servicio.
  - **Punto 3.1 marcado como COMPLETADO [x]** en el roadmap de Organización General.

---

### [2026-10-13 10:45] — Benchmark de Redes Sociales, Contenido Founder-Led y Agentes IA de Voz
* **Departamentos Sincronizados:** Marketing & Ventas ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Diseño de Marca y Organización.
* **Acciones Realizadas:**
  - **Documento Creado:** `docs/departamentos/2_marketing/analisis_redes_benchmark_instagram.md` analizando los patrones de comunicación de 7 actores clave:
    1. *El Efecto Founder-Led (@lacarta.app):* Validación del contenido con el fundador a cámara en locales reales desmontando quejas de hosteleros con lenguaje natural, sin jerga corporativa.
    2. *Inmediatez del Live Workspace (@forkpi, @flypaxapp, @menuly.ar):* Patrón visual de "pantalla dividida" (comensal pidiendo cuenta vs móvil del mozo vibrando en 0.2s) para futuros reels y tiktoks de Fluxo en Galicia.
    3. *Agente IA de Voz y WhatsApp (HeyDiga / Digalook):* Validación del dolor de "lo que cuesta no coger el teléfono un domingo con el servicio a reventar" para apuntalar el posicionamiento de nuestro futuro Plan Suite (139€/mes).
    4. *Cultura del ROI (@ordermanager_es, @leadinbusinessmarketing):* Refuerzo de la venta basada en euros limpios recuperados por rotación.
* **Impacto en el Plan de Contenidos:** Estandarizado el guion de vídeo "cámara en mano" para prospección orgánica de terrazas en Noia y Santiago.

---

### [2026-10-13 10:40] — Plan de Adquisición B2B para el "Cliente Cero" (Piloto Carlos - Terraza)
* **Departamentos Sincronizados:** Marketing & Ventas ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Organización General y Dirección.
* **Acciones Realizadas:**
  - **Documento Creado:** `docs/departamentos/2_marketing/plan_adquisicion_cliente_cero.md` estructurando los 4 pilares de captación:
    1. *Pitch de Venta Directa (60 segundos):* Guion presencial en hora valle y mensaje directo para WhatsApp enfocado en el dolor de los kilómetros del camarero en terraza.
    2. *Propuesta de Valor & Copywriting:* Estructura para Landing / One-Pager (*Menos pasos basura para tus camareros. Más mesas dobladas en terraza*), diferenciadores BYOD y tabla comparativa.
    3. *Oferta de Lanzamiento Irresistible:* "Desafío Terraza de 14 Días a Coste Cero" en 5 mesas exteriores, digitalización VIP por el fundador y Setup de 149€ 100% bonificado en Plan Full.
    4. *Matriz de Objeciones Quirúrgicas:* Respuestas directas a caídas de internet/Wi-Fi (PWA offline + 4G/5G), curva de aprendizaje del camarero (2 minutos / 2 colores) e inercia del papel tradicional (cálculo de rotación y reseñas en Google).
* **Alineación Estratégica:** Preservados al 100% los precios canónicos (Carta 39€, Sala 69€, Full 99€, Suite 139€, Setup 149€ bonificado) y la regla de diagramas estrictamente verticales (`flowchart TD`).

---

### [2026-10-11 21:00] — Nueva Tarea Técnica: Generador y Exportador Masivo de Códigos QR para Mesas (Punto 10)
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4), Diseño de Marca (Depto 3) y Organización General (Depto 1).
* **Definición de Tarea:**
  - **Requisito:** Implementar o consolidar una herramienta dentro de la suite que genere en lote códigos QR dinámicos individualizados por mesa (25, 30 o cantidad personalizada según el restaurante) listos para imprimir o exportar.
  - **Estado Actual:** Fluxo ya cuenta con un módulo nativo base en [`src/app/staff/qr/[slug]/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/staff/qr/%5Bslug%5D/page.tsx) con soporte para impresión por lotes (1 a 25+ mesas) y URL parametrizada `?table={num}`.
  - **Mejora Solicitada:** Añadir selector numérico interactivo de cantidad de mesas (ej. 1 a 30 o rango configurable), personalización de diseño de carteles físicos para soporte de mesa y opción de descarga individual o en bloque en alta resolución (SVG / PNG / PDF A4 agrupado).

---

### [2026-10-11 17:05] — Implementación Completa: Soporte Oficial Top 10 Idiomas de Europa y Península (Fluxo 1.2)
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4), UI/UX y Dirección General.
* **Acciones Realizadas:**
  - **Ampliación Integral del Motor de Internacionalización (`src/lib/i18n.ts`):** Cobertura del 100% en los 10 idiomas oficiales: Galego (`gl`), Español (`es`), English (`en`), Français (`fr`), Deutsch (`de`), Português (`pt`), Italiano (`it`), Nederlands (`nl`), Català (`ca`) y Euskara (`eu`).
  - **20 Categorías Gastronómicas:** Traducidas con precisión y coherencia en las 10 lenguas.
  - **22 Platos Canónicos:** Nombres y descripciones completas en cada idioma.
  - **90+ Claves UI:** Botonera superior, llamadas de servicio, micro-onboarding de 4 pasos, comanda, seguimiento en tiempo real y menú del día.
  - **14 Alérgenos UE (`src/lib/allergens.ts`):** Catálogo canónico oficial con nomenclatura regulada (Reglamento UE 1169/2011) en los 10 idiomas.
  - **Selector Responsivo (`src/components/menu/MenuHeader.tsx`):** Menú desplegable optimizado con scroll suave (`w-48 max-h-80 overflow-y-auto scrollbar-thin`), banderas y nombres nativos.
  - **Validación de Pedidos (`src/app/api/orders/route.ts`):** Reconocimiento server-side de nombres de platos ordenados en cualquiera de los 10 idiomas oficiales.
  - **Certificación Automatizada:** `scripts/test_top_10_languages.mjs` (79/79 PASS) y `scripts/test_1000_multilang_exhaustivo.mjs` (1013/1013 PASS) 100% verdes con 0 fallos. Type check (`tsc --noEmit`) 100% limpio.

---

### [2026-10-11 11:05] — Nueva Tarea Técnica: Expansión de Multilenguaje a Top 10 Idiomas Más Hablados (Punto 9)
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4) y Organización General (Depto 1).
* **Definición de Tarea:**
  - **Objetivo:** Ampliar el soporte actual de 3 lenguas (`gl`, `es`, `en`) al **Top 10 de idiomas de mayor impacto global y turístico** en [`src/lib/i18n.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/i18n.ts):
    1. Galego (`gl`) 🔵 (Lengua oficial local / turismo comarcal)
    2. Español (`es`) 🇪🇸
    3. English (`en`) 🇬🇧
    4. Français (`fr`) 🇫🇷
    5. Deutsch (`de`) 🇩🇪
    6. Italiano (`it`) 🇮🇹
    7. Português (`pt`) 🇵🇹
    8. 中文 (Chino Mandarín) (`zh`) 🇨🇳
    9. 日本語 (Japonés) (`ja`) 🇯🇵
    10. العربية (Árabe estándar) (`ar`) 🇸🇦
  - **Alcance Operativo:** Diccionarios de UI (botones, estados de comanda, llamadas de mozo, cuenta, alérgenos), nombres y descripciones de categorías en carta digital y selector responsivo con banderas/nombres nativos.

---

### [2026-10-10 22:15] — Inteligencia de Mercado B2B: Posicionamiento Anti-Hardware (BYOD) y Nuevas Battle Cards
* **Departamentos Sincronizados:** Marketing & Ventas ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Organización General e Ingeniería.
* **Acciones Realizadas:**
  - **Documento Creado:** `docs/departamentos/2_marketing/analisis_competencia_benchmark_global.md` consolidando los 4 cuadrantes del mercado (Monstruos de Hardware: Turbopos/Shift4/Epos; Dueños de la Puerta: CoverManager/Restoo; Aliados Backoffice: Haddock/VFactu; y Order & Pay Ligero: Forkpi/Honei).
  - **Actualización del Manual de Ventas (`manual_prospeccion_y_objeciones.md`):**
    1. *Battle Card 4:* Argumentario frente a TPVs pesados (defensa BYOD: cero coste de rotura, cero hardware cautivo de 1.000€).
    2. *Battle Card 5:* Argumentario frente a apps de cobro con comisión (defensa de 0% comisiones vs 1.5-2% de Honei/Sunday y filtro Mozo Gatekeeper antifraude).
  - **Estrategia Comercial Confirmada:** Posicionamiento de Fluxo como "Multiplicador de Reputación en Google y Rotación de Terrazas" en coexistencia pacífica con TPVs contables existentes.

---

### [2026-10-10 19:10] — Certificación DB Aprobada: Migraciones de Supabase Cloud Ejecutadas (Punto 1 Check)
* **Departamentos Sincronizados:** Ingeniería & Producto / Program Data (Depto 4) y Organización General (Depto 1).
* **Acciones Realizadas:**
  - **Punto 1 [COMPLETADO & CERTIFICADO]:** Ejecutada y verificada la migración unificada en Supabase Cloud PostgreSQL.
  - Se confirmó la existencia de la clave foránea `fk_service_calls_tables` (`service_calls` -> `tables`) eliminando el riesgo de alertas huérfanas.
  - Habilitadas y activadas las 3 políticas de Row Level Security (RLS) en la tabla `products` (`Permitir actualizacion de disponibilidad de productos`, `Permitir insercion de productos para administracion`, `Permitir gestion de productos para administracion`).
  - Catálogo canónico con UUIDs deterministas sincronizado para `burger-gourmet`.
  - Columnas `allergens` (Reglamento UE 1169/2011) y `original_price` integradas activamente.
  - **Todas las tareas técnicas del MVP de Program Data (Puntos 1, 2, 4, 5, 6, 7 y 8) están formalmente completadas [x].**

---

### [2026-10-10 16:56] — Sincronización Interdepartamental: Consolidación de Fluxo 1.2 y Registro de DEC-26
* **Departamentos Sincronizados:** Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Temas Consolidados:**
  - **Registro Oficial DEC-26:** Registrada formalmente la decisión *DEC-26: Refactorización Arquitectónica Modular SOLID y Desacoplamiento de Monolitos (Fluxo 1.2)* en [`docs/departamentos/1_organizacion/registro_ideas_y_decisiones.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/1_organizacion/registro_ideas_y_decisiones.md).
  - **Actualización de Tablero de Control:** Actualizado el Tablero Diario de Organización General reflejando la culminación y pase a [x] de los Puntos 6 (Validación E2E Playwright 10/10) y 7 (Admin de Cartas e In Situ consolidado).
  - **Sincronización en Git:** Rama de trabajo `feature/fluxo-1.2-modular-refactor` sincronizada en remoto con GitHub; tag inmutable de respaldo `v1.0.0-stable` intacto.
  - 🔔 **Recordatorio Permanente Vercel:** Pendiente actualizar en el panel web de Vercel (`Project Settings -> Environment Variables`) el valor `LEAD_NOTIFICATION_EMAIL=contactofluxosystem@gmail.com`.

---

### [2026-10-10 16:50] — Refactorización Modular SOLID Concluida: Desacoplamiento de Repositorios y Rutas API (Fluxo 1.2)
* **Departamentos Sincronizados:** Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Acciones Realizadas:**
  - **Fase 4 Backend & Capa de Datos:** Descompuesto el monolito `src/lib/supabase/repository.ts` (+990 líneas) en repositorios especializados bajo responsabilidad única (SRP):
    - [`restaurants.repository.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/supabase/repositories/restaurants.repository.ts)
    - [`tables.repository.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/supabase/repositories/tables.repository.ts)
    - [`orders.repository.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/supabase/repositories/orders.repository.ts)
    - [`service-calls.repository.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/supabase/repositories/service-calls.repository.ts)
    - [`menu.repository.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/supabase/repositories/menu.repository.ts)
  - **Patrón Fachada Unificada:** `src/lib/supabase/repository.ts` actúa como facade re-exportando el 100% de los métodos para garantizar cero regresiones y retrocompatibilidad total en los endpoints existentes.
  - **Servicio de Validación de Pedidos y Precios:** Extraída la lógica de validación de catálogo, productos canónicos y forzado de precios oficiales en [`src/lib/orders/order-validator.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/orders/order-validator.ts), reduciendo `src/app/api/orders/route.ts` de 586 a ~300 líneas.
  - **Certificación de Calidad:** 0 errores en tipado estricto (`npx.cmd tsc --noEmit`) y 12/12 rutas compiladas limpiamente en `npm.cmd run build`.

---

### [2026-10-10 16:22] — Conexión Operativa: Correo Oficial contactofluxosystem@gmail.com Configurado (Punto 3.2 Check)
* **Departamentos Sincronizados:** Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Acciones Realizadas:**
  - Configurada la variable `LEAD_NOTIFICATION_EMAIL=contactofluxosystem@gmail.com` en `.env.local` para que las solicitudes de piloto de la Landing Page lleguen de forma centralizada al nuevo correo.
  - Actualizada la página legal ([`src/app/legal/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/legal/page.tsx)) integrando el correo `contactofluxosystem@gmail.com` tanto en el ejercicio de derechos RGPD como en la cláusula de soporte y atención comercial oficial.
  - **Punto 3.2 marcado como COMPLETADO [x].**
  - 🔔 **Recordatorio Permanente:** Pendiente actualizar en el panel web de Vercel (`Project Settings -> Environment Variables`) el valor `LEAD_NOTIFICATION_EMAIL=contactofluxosystem@gmail.com`. El sistema mantendrá activo este recordatorio para avisar al usuario cada vez que se aborden temas de despliegue, Vercel o emails.

---

### [2026-10-10 00:17] — Desglose Operativo: Correo Corporativo Formal de Fluxo y Recepción de Leads (Punto 3.2)
* **Departamentos Sincronizados:** Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Definición de Nuevas Tareas:**
  - **Punto 3.1:** Cumplimentación de datos fiscales formales del titular según LSSI-CE en `src/app/legal/page.tsx`.
  - **Punto 3.2:** Creación de correo con dominio empresarial propio (ej. `contacto@fluxogastro.com` o `info@...`) mediante Cloudflare Email Routing / Zoho / Google Workspace, y vinculación de la variable `LEAD_NOTIFICATION_EMAIL` en `.env.local` y Vercel para que las solicitudes del formulario del Piloto de 14 Días en la Landing Page se entreguen directamente en dicha bandeja.

---

### [2026-10-10 00:11] — Certificación de Seguridad Aprobada: Check del Punto 2 por Program Data
* **Departamentos Sincronizados:** Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Resultado de la Auditoría Técnica:**
  - **Punto 2 [COMPLETADO & BLINDADO]:** Verificación integral del aislamiento de secretos y variables de entorno en producción Vercel y Next.js.
  - Escaneo de código libre de secrets o tokens privados en bundles de cliente (`NEXT_PUBLIC_*`).
  - Clientes de Supabase validados con uso estricto de `anon` key + RLS evaluado en base de datos.
  - Suites de penetración y RLS certificadas al 100% (RLS Auditor 33/33 PASS, Strix Scanner 8/8 PASS, `tsc --noEmit` 0 errores).

---

### [2026-10-09 23:30] — Sincronización de Estado: Auditoría de Tareas Técnicas y Legales (Puntos 1 al 8)
* **Departamentos Sincronizados:** Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Estado de Tareas Validado:**
  - **Punto 8 [COMPLETADO]:** Notificación persistente en mesa de servicio solicitado implementada y operativa en la vista del comensal.
  - **Punto 5 [COMPLETADO]:** Auditoría y configuración de los 14 alérgenos alimentarios según Reglamento (UE) 1169/2011 completada en catálogo y admin.
  - **Punto 4 [COMPLETADO]:** Cláusula de delimitación fiscal de TPV externo (exención Ley Antifraude / Veri*Factu) incorporada en términos legales.
  - **Punto 7 [EN CURSO / PULIDO]:** Administrador de Cartas In Situ funcionando; pendiente rematar detalles finos de UX y validación.
  - **Punto 6 [EN CURSO / MANTENIMIENTO]:** Flujo integral E2E general funcionando de forma estable; se mantiene vigilancia continua ante refactorizaciones.
  - **Punto 1 [PENDIENTE CRÍTICO]:** Ejecución pendiente en Supabase Cloud SQL Editor de las migraciones de catálogo canónico, políticas RLS de stock y clave foránea de llamadas (`20261009_fix_catalog_products_and_stock_rls.sql` y `20261008_fk_service_calls_tables.sql`).
  - **Punto 2 [PENDIENTE]:** Aislamiento y comprobación estricta de secrets de entorno en producción Vercel.
  - **Punto 3 [PENDIENTE]:** LSSI-CE: Cumplimentación de datos fiscales formales del titular en la página legal antes de comercialización de pago.

---

### [2026-10-08 18:06] — Delegación Oficial: Activación de Marketing (Depto 2) y Diseño de Marca (Depto 3) para el Piloto Noia
* **Departamentos Sincronizados:** Organización General (Depto 1), Marketing & Ventas (Depto 2) y Diseño de Marca & UI/UX (Depto 3).
* **Directiva Ejecutiva:**
  - Con el MVP prácticamente pulido (Admin de cartas operativo, landing simplificada y mejoras de estabilidad en curso), se reactivan de inmediato las tareas operativas de campo del **Punto 3**.
  - **Marketing & Ventas (Depto 2):**
    1. Prospección activa para captación del Cliente #1 en Noia bajo la modalidad "Piloto Gratuito de 14 Días a 0€".
    2. Preparación del argumentario de ventas, guion de formación de 15 minutos en hora valle y estructura del Informe de Impacto del Día 14 para cierre de contrato mensual.
  - **Diseño de Marca & UI/UX (Depto 3):**
    1. Preparación de artes finales de los soportes de mesa físicos en A5 con los códigos QR definitivos del local.
    2. Preparación de la chuleta adhesiva laminada para la barra (guía visual rápida de camarero).
    3. Producción de la versión impresa en A4 de la Carta Fija de respaldo.

---

### [2026-10-08 18:03] — Inicio de Implementación: Bloque 1 (Legal & Seguridad) y Bloque 2 (Validación de Producto & UX)
* **Departamentos Sincronizados:** Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Hitos Concluidos Previos:**
  - Administrador de Cartas implementado y con fixeo UX operativo.
  - Landing Page simplificada (retirados los 3 accesos de demo secundarios; conservado el botón principal unificado al simulador).
* **Frentes Activos en Ejecución Simultánea:**
  - **Bloque 1 (Legal, Comercial & Seguridad):** Transparencia LSSI-CE, blindaje de exención fiscal/Veri*Factu en términos de servicio, verificación de los 14 alérgenos alimentarios obligatorios de la UE, aislamiento de claves de servicio y rate limiting.
  - **Bloque 2 (Validación Técnica & Robustez UX):** Validación integral E2E de la app en vivo, pruebas completas de mutación del Administrador de Cartas, notificación persistente de ítems pedidos en mesa del comensal y restricción de clave foránea en `service_calls.table_number`.

---

### [2026-10-07 17:52] — Sincronización Operativa: Secuenciación de Tareas de Estabilidad y Producto
* **Departamentos Sincronizados:** Organización General (Depto 1) e Ingeniería & Producto / Program Data (Depto 4).
* **Definición de Secuencia de 4 Pasos:**
  1. **[Paso 1 - En Curso]:** Culminar la implementación del **Administrador de Cartas** (gestión y edición de productos, categorías y precios por parte del hostelero).
  2. **[Paso 2 - En Cola]:** **Simplificación de la Landing Page** (`src/app/page.tsx`): retirar los 3 accesos directos de restaurantes de prueba (`burger-gourmet`, `taperia-casco-antigo`, `terraza-malecon`) y conservar exclusivamente el botón principal unificado para probar el simulador de la aplicación.
  3. **[Paso 3 - En Cola]:** **Validación Integral de la App**: Corroborar exhaustivamente que toda la aplicación funcione de forma óptima junto con los nuevos cambios (flujo completo comensal en mesa -> comandero mozo -> KDS cocina -> cierre de mesa sin eventos ficticios).
  4. **[Paso 4 - En Cola]:** **Validación del Administrador de Cartas**: Corroborar y certificar que la gestión de cartas funcione correctamente (creación/edición de categorías, platos, precios y sincronización en tiempo real con Supabase).

---

### [2026-10-04 22:22] — Mesa Técnica Especial: Erradicación de Eventos Ficticios ("Calls Fantasma"), Tabla system_error_logs en Supabase Cloud y Metodología Spec-Driven
* **Participantes de la Mesa:** Emiliano Gómez (Fluxo), Guillermo F. Gómez (Programador Senior) e Ignacio Cerutti Norris (Analista en Sistemas / Programador).
* **Problema Diagnosticado:**
  - Presencia anómala de más de 50 comandas y alertas de servicio con identificadores `call-...` y `ord-...` en herramientas de desarrollo (DevTools) y vista de mozo tras días sin actividad en producción.
  - Al realizar auditoría SQL en Supabase (`SELECT * FROM service_calls WHERE CAST(id AS varchar) LIKE '%call%'`), se verificó un total de 0 registros reales en base de datos.
  - **Causa Raíz:** En versiones previas del repositorio (`repository.ts` / `createServiceCall` / `createOrder`), ante un fallo de inserción o error de Foreign Key en Supabase, el cliente ejecutaba un fallback sintético en memoria que creaba objetos falsos con prefijos `call-...` u `ord-...` para fingir éxito. Esto contaminaba la memoria de Vercel/Node.js y el polling del comandero.
* **Resolución Técnica e Invariantes Acordados:**
  1. **Erradicación Total de Eventos Ficticios:** Queda estrictamente prohibido generar objetos o llamadas provisionales en memoria ante errores. Si Supabase falla, la API debe devolver error 500, la UI debe desplegar un modal claro de aviso con botón de reintento, y el carrito permanece intacto para permitir reintentar.
  2. **Persistencia Centralizada en `system_error_logs`:** Creación de la tabla `system_error_logs` en Supabase con RLS, registrando mensaje de error y `stack_trace` para diagnóstico ágil sin depender de logs efímeros en local.
  3. **Pruebas Concurrentes Multi-Mesa:** Validación en vivo abriendo simultáneamente la Mesa 1 y la Mesa 7 en pestañas duplicadas del navegador, comprobando la recepción agregada de alertas en el comandero del mozo y su atención independiente.
  4. **Metodología de Desarrollo Asistido por IA (Spec-Driven Development):**
     - Asumir el rol de **Arquitecto de Solución**: definir requisitos precisos y especificaciones antes de codificar.
     - Implementación guiada: solicitar a la IA la refactorización siguiendo principios **SOLID** (desacoplar creación de atención de servicios/pedidos).
     - Pruebas unitarias focalizadas previas a cualquier despliegue.
     - Uso disciplinado de ramas independientes (`git branch`) para nuevas funciones, manteniendo `main` limpia para demostraciones y producción.
* **Compromisos y Tareas Derivadas:**
  - Tarea UX pendiente: Incorporar notificación persistente en la vista del comensal cuando solicite un servicio (hielo, agua, mozo), indicando qué ítem pidió hasta ser atendido.
  - Prioridad Operativa Absoluta: **Fixear Fluxo en su totalidad** (estabilidad y robustez punta a punta antes de cualquier expansión).

---

### [2026-09-19 12:35] — Delegación Oficial y Sincronización Interdepartamental: Carta Fija (Marketing) & Reporte Mensual (Program Data)
* **Departamentos Sincronizados:** Organización General (Depto 1), Marketing & Ventas (Depto 2) y Program Data / Ingeniería & Producto (Depto 4).
* **Directiva Ejecutiva de la Dirección:**
  1. **Marketing & Ventas (Depto 2):** Asignada la conceptualización, boceto, arquitectura de oferta comercial, psicología de precios y pulido de la **Carta Fija** (física y digital), con sinergia directa hacia el QR de Fluxo (`docs/departamentos/2_marketing/briefing_delegacion_carta_fija.md`).
  2. **Program Data / Ingeniería (Depto 4):** Asignada la arquitectura analítica, cálculo de KPIs (rotación, BCG de rentabilidad, tiempos de pase), endpoint `/api/analytics/monthly-report` y motor de generación PDF de alta fidelidad para el **Reporte Mensual Ejecutivo** del Plan Full (`docs/departamentos/4_ingenieria_producto/briefing_delegacion_reporte_mensual.md`).
  3. **Organización General / COO (Depto 1):** Establecida la matriz de gobernanza, actualización de tableros de control y supervisión del ciclo de vida de ambos entregables sin solapamientos.

---

### [2026-09-18 20:38] — Benchmark Competitivo e Inteligencia de Producto: LaCarta! (lacartaa.com)
* **Departamentos Sincronizados:** Marketing & Ventas ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Organización General e Ingeniería de Producto.
* **Acción Realizada:**
  - **Documento Creado:** `docs/departamentos/2_marketing/analisis_competencia_lacartaa.md`.
  - **Hallazgos y Referencias Registradas:**
    1. *Formato TikTok/Vídeo-Menú:* Análisis del impacto del formato vídeo vertical en el ticket medio (+8% a +15% por deseo visual) para futuro backlog de la carta interactiva de Fluxo.
    2. *Google Review Booster:* Ratificada la importancia de potenciar el enlace directo a Google Maps en el momento en que el comensal solicita la cuenta o tras el servicio.
    3. *Diferenciación Competitiva Reforzada:* Confirmado que LaCarta! opera únicamente como catálogo visual / takeaway en Latam (sin comandero de sala, sin filtro Mozo Gatekeeper `pending_validation`, sin KDS de cocina ni tiqueteras térmicas ESC/POS).
  - **Impacto Comercial:** Argumentario de ventas blindado para demostrar por qué una carta de solo vistas no resuelve la fatiga de camareros ni la rotación de mesas que sí soluciona Fluxo.

---

### [2026-09-08 21:40] — Certificación Integral 132/132, Protección Cloudflare Turnstile, Blindaje de Egress Supabase y Purga Segura
* **Departamentos Sincronizados:** Organización General (Depto 1), Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3), Ingeniería & Producto (Depto 4) y Learning & Intelligence (Depto 5).
* **Consenso e Implementaciones Técnicas Aprobadas:**
  1. **Protección Anti-Bot con Cloudflare Turnstile (`src/lib/cloudflare.ts`, `src/components/common/CloudflareTurnstile.tsx`, `src/components/landing/PilotRequestModal.tsx`):**
     - Integración del widget de Cloudflare Turnstile para blindar los formularios públicos y peticiones de piloto contra spam automatizado sin mostrar CAPTCHAs invasivos.
     - Endpoint `/api/pilots/request` verifica tokens en servidor contra el endpoint oficial de Cloudflare (`https://challenges.cloudflare.com/turnstile/v0/siteverify`).
  2. **Blindaje de Ancho de Banda (Egress) en Supabase PostgreSQL (`src/lib/supabase/repository.ts`):**
     - Acotada la consulta `getRestaurantOrders` a un límite de 60 comandas recientes (`.limit(60)`), reduciendo el tráfico de datos en un 99.8% (~2-3 KB por llamada).
     - Optimizada la consulta `getActiveOrdersByTable` para buscar directamente por mesa en base de datos (`.eq('table_number', tableNumber).limit(20)`) en vez de descargar miles de pedidos para filtrarlos en JavaScript.
     - Garantizada la operación permanente de Fluxo dentro del plan 100% gratuito de Supabase (<5.5 GB de egress mensual).
  3. **Respaldo Íntegro y Purga Segura de Pedidos de Prueba (`scripts/backup_and_purge_test_orders.mjs`):**
     - Descargados y respaldados los 4.864 pedidos y 579 sesiones ficticias de la prueba de estrés en `backups/backup_test_orders_2026-09-07T10-08-25-519Z.json` (2.47 MB).
     - Limpieza de comandas ficticias en Supabase Cloud preservando al 100% las tablas maestras (restaurantes, categorías, productos y mesas).
  4. **Refinamiento Funcional del Menú de Sala (`src/app/menu/[slug]/page.tsx`, `src/components/menu/MicroOnboardingBanner.tsx`, `src/lib/i18n.ts`):**
     - Conectado el callback `onRequestBill` en el comensal para solicitar la cuenta con 1 toque hacia el comandero del mozo.
     - Sincronizadas las cadenas multilingües del micro-onboarding en Gallego, Español e Inglés.
  5. **Certificación Multi-Agente Autónoma con Verificación Forense Independiente (`teamwork_preview`):**
     - **132 de 132 pruebas superadas con 100% de éxito (VICTORY CONFIRMED)**.
     - Playwright E2E: 10/10 en Chromium headless (24.8s).
     - RLS Auditor: 30/30 políticas Row Level Security aprobadas.
     - Strix Scanner: 8/8 directivas de penetración aprobadas.
     - Invariantes de Concurrencia & OCC: 42/42 pruebas superadas.
     - Certificación en Vivo: 24/24 pruebas superadas en 9 fases de ciclo de comanda.
* **Estado de Certificación:**
  - Build Next.js 14: **11/11 rutas (0 errores)**.
  - TypeScript (`tsc --noEmit`): **0 errores**.
  - Repositorio GitHub: Sincronizado en rama `main`.

---

### [2026-09-02 11:50] — Unificación UX de 3 Pasos, Tarjeta Compacta de Sobremesa y Resiliencia en Tiempo Real
* **Departamentos Sincronizados:** Ingeniería & Producto (Depto 4), Diseño de Marca & UI (Depto 3), Marketing & Ventas (Depto 2), Organización General (Depto 1) y Learning & Intelligence (Depto 5).
* **Consenso e Implementaciones Técnicas Aprobadas:**
  1. **Guía Rápida Unificada en 3 Pasos Limpios (`src/components/menu/MicroOnboardingBanner.tsx`, `src/lib/i18n.ts`):**
     - Reducción oficial a 3 pasos (`1. Elige · 2. Pide · 3. Disfruta`) en Gallego, Español e Inglés.
     - Eliminación de dobles iconos y discrepancias numéricas en la interfaz.
  2. **Tarjeta Única Compacta de Sobremesa y Momento Óptimo de Google Review Booster (`src/app/menu/[slug]/page.tsx`, `src/components/menu/GoogleReviewBooster.tsx`):**
     - Sustitución de 3 tarjetas apiladas por 1 sola tarjeta compacta en fondo oscuro con 2 botones de acceso rápido: `[☕🍰 Café / Postres]` (filtra a carta) y `[💳 Pedir la Cuenta]` (abre modal de pago).
     - Activación de `<GoogleReviewBooster />` **exclusivamente al solicitar la cuenta** (`hasRequestedBill`), aprovechando los 60-90 segundos de espera mientras el mozo acude a la mesa para captar reseñas de 5 estrellas en Google Maps.
  3. **Erradicación del Bucle de Retroalimentación SSE y Resiliencia de Red (`src/lib/server-state.ts`, `src/lib/supabase/repository.ts`):**
     - Eliminada la emisión de eventos SSE en consultas `GET` de repositorio para prevenir tormentas de polling.
     - Memoria compartida atómica en `globalThis` de Node.js singleton.
     - Estado de comanda blindado e inmutable (`sticky state`) en el menú del comensal: evita parpadeos o reseteos a `null` ante micro-latencias de red.
  4. **Notificación Bidireccional Inmediata Cocina ➔ Mozo ➔ Comensal (`src/app/staff/comandero/[slug]/page.tsx`, `src/app/staff/kitchen/[slug]/page.tsx`):**
     - Al marcar un pedido como terminado en cocina (`ready`), el comandero del mozo ilumina la mesa en verde brillante, dispara la alerta superior interactiva y emite el sonido acústico.
     - En el teléfono del cliente, el banner de fases se actualiza instantáneamente a *"¡Tu comanda está lista para servir!"*.
* **Estado de Certificación:**
  - Build Next.js 14: **9/9 rutas optimizadas (0 errores)**.
  - Test Suite en Vivo: **24/24 PASS (100%)**.
  - Repositorio GitHub: Sincronizado en rama `main`.
  - PDF Didáctico de Mentoría: Actualizado en `Lecciones_Fluxo_02_09_2026.pdf`.

---

### [2026-09-01 13:55] — Resolución de Incidencias UX/UI, Sugerencias de Upsell y Resiliencia de Sesiones de Mesa
* **Departamentos Sincronizados:** Ingeniería & Producto (Depto 4), Diseño de Marca & UI (Depto 3), Marketing & Ventas (Depto 2) y Organización General (Depto 1).
* **Correcciones Técnicas Certificadas:**
  1. **Internacionalización y Textos de Botón Flotante (`src/lib/i18n.ts`, `src/app/menu/[slug]/page.tsx`):**
     - Añadidas claves oficiales `viewCart` ("Ver Comanda" / "View Order") e `itemSingle`/`items` ("1 producto · Mesa #X" / "N productos · Mesa #X").
  2. **Botones de Sugerencias de Venta Cruzada (Bebidas y Postres en `src/components/menu/CartDrawer.tsx`):**
     - Sustituidos IDs estáticos por detección dinámica de bebidas y postres reales del local activo (`products`) con feedback táctil inmediato (`triggerHaptic`).
  3. **Resiliencia de Sesiones de Mesa en Vercel Serverless (`src/lib/server-state.ts`, `src/lib/supabase/repository.ts`):**
     - Eliminado el bloqueo falso positivo de sesión expirada al auto-adoptar e inicializar las sesiones activas de mesas disponibles en el primer pedido.
  4. **Persistencia de Avisos en el Comandero del Mozo (`src/app/staff/comandero/[slug]/page.tsx`):**
     - Eliminado el temporizador de auto-descarte de 4 segundos; los avisos de llamadas de comensales y comandas pendientes de validación (`pending_validation`) permanecen fijos en pantalla hasta confirmación o descarte explícito.
* **Estado de Certificación:**
  - Build Next.js 14: **0 errores**.
  - Test Suite E2E: **122/122 PASS**.
  - Test Suite en Vivo: **17/17 PASS**.
  - Repositorio y Vercel sincronizados en `main`.

---

### [2026-09-01 13:40] — Unificación Institucional del Piloto de 14 Días a 0€ y Despliegue en Vivo
* **Departamentos Sincronizados:** Organización General (Depto 1), Marketing & Ventas (Depto 2), Diseño de Marca & UI (Depto 3), Ingeniería & Producto (Depto 4) y Learning & Intelligence (Depto 5).
* **Consenso y Alineación Total:**
  1. **Landing Page y Canales de Conversión (`src/app/page.tsx`):**
     - Actualizados todos los textos y botones de llamada a la acción hacia la oferta comercial oficial: **"Piloto Gratuito de 14 Días a 0€ (Desafío Terraza)"**.
     - Mensaje automático de WhatsApp unificado para solicitar el piloto en 1 toque.
  2. **Registro de Decisiones (DEC-15):**
     - Formalizada la decisión en `docs/departamentos/1_organizacion/registro_ideas_y_decisiones.md`.
  3. **Disponibilidad Global en la Nube:**
     - Repositorio sincronizado en GitHub (`main`) y desplegado en Vercel Edge (`https://fluxo-gastro.vercel.app`).
     - Certificación E2E de los 3 perfiles gastronómicos de Noia activa al 100%.

---

### [2026-09-01 13:10] — Certificación de 3 Perfiles Demo en Producción, Build 0 Errores y Sincronización Cloud
* **Departamentos Sincronizados:** Ingeniería & Producto (Program Data), Organización General (COO), Marketing & Ventas, Diseño de Marca & UI y Learning & Intelligence.
* **Entregables Técnicos Ejecutados:**
  1. **3 Perfiles Gastronómicos Demo en Producción (Noia, Galicia):**
     - **🍔 Burger Gourmet Noia (`/menu/burger-gourmet`):** Smash Burgers de Rubia Gallega, queso San Simón ahumado, combos con patatas rústicas y cervezas Estrella Galicia 1906.
     - **🐙 Tapería Casco Antigo (`/menu/taperia-casco-antigo`):** Pulpo á Feira con cachelos de Bergantiños, zamburiñas a la plancha de la ría, pementos de Padrón, raxo ao cabrales, tablas de quesos gallegos con D.O. y vinos Albariño y Mencía.
     - **🍸 Terraza Malecón (`/menu/terraza-malecon`):** Cafés de especialidad (Flat White), tostas de masa madre con salmón y aguacate, vermús gallegos St. Petroni, cócteles de autor (Aperol Spritz, Mojito) y gin tonics Nordés frente a la ría.
  2. **Catálogos, Stores y Multi-Device Sync:**
     - Actualizados `src/lib/supabase/mock-fallback.ts`, `src/lib/server-state.ts` y `src/app/sitemap.ts` con 25 mesas cada uno, categorías a medida, alérgenos, precios en EUR y soporte Google Review Booster + JSON-LD Schema.org.
  3. **Escaparate Interactivo en Landing Page (`src/app/page.tsx`):**
     - Añadida la sección interactiva *"3 Perfiles Demo en Producción"* con enlaces independientes para Comensal, Mozo y Cocina, y lanzador simultáneo de 3 pantallas.
  4. **Compilación y Certificación de Producción:**
     - `npm run build` ejecutado y certificado con **código de salida 0 (0 errores, 0 warnings)**.
  5. **Sincronización Cloud:**
     - Repositorio y código preparados para despliegue continuo automático a través del pipeline de GitHub y Vercel Serverless Edge.
* **Impacto Operativo:** El equipo de ventas y dirección ya cuenta con 3 demos temáticas reales para visitar cualquier perfil de local en Noia y Barbanza (hamburgueserías, taperías tradicionales o terrazas de copas).

---

### [2026-09-01 13:20] — Producción de Materiales Físicos Imprimibles de Terraza y Sala (A5/A6)
* **Departamentos Sincronizados:** Diseño de Marca & UI/UX (Depto 3), Marketing & Ventas (Depto 2), Organización General e Ingeniería.
* **Materiales de Diseño Creados y Listos para Imprimir:**
  1. **Cartel de Bienvenida de Terraza A5 (`/public/cartel_bienvenida_terraza_a5.html`):**
     - Formato A5 vertical (`148mm × 210mm`) de alto contraste solar y versión oscura elegante.
     - Isotipo vectorial SVG oficial de Fluxo, código QR en alta resolución para mesas/terraza y 3 pasos de instrucción claros para el comensal.
     - Aviso destacado de *"Sin apps que descargar"* y *"0% comisiones"*.
  2. **Guía Rápida / Chuleta de Barra para Camareros con PIN (`/public/chuleta_camarero_barra.html`):**
     - Formato A5 horizontal (`210mm × 148mm`) diseñado para plastificar junto al TPV o tiquetera de barra.
     - Selector dinámico de PIN en pantalla (`PIN STAFF: 1234`), 4 bloques operativos (Mozo Gatekeeper en ámbar, Llamador con intención en azul, Pase de cocina en verde y PIN de seguridad) más semáforo de mesas de sala.
  3. **Lote de Peanas QR de Metacrilato A6 para Mesas 1 a 10 (`/public/peanas_qr_imprimibles.html`):**
     - Formato 5 hojas A4 (`210mm × 297mm`) con 2 peanas A6 (`105mm × 148mm`) por hoja, marcas de corte y plegado.
     - Selector dinámico de slug para personalizar el local en vivo y regeneración automática de códigos QR de alta resolución con enlaces directos (`?table=1` a `?table=10`).
* **Impacto Operativo:** Provisión inmediata del kit físico para el onboarding en restaurantes de Noia (Fase 2) y garantía de paridad estética con los tokens oficiales de Fluxo.

---


### [2026-09-01 13:10] — Kit de Cierre de Terrazas: Acuerdo 14 Días, Onboarding Express e Informe de Impacto
* **Departamentos Sincronizados:** Marketing & Ventas ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Organización General e Ingeniería.
* **Materiales de Venta Creados y Validados:**
  1. **Acuerdo de Piloto Operativo 14 Días a 0€ (`acuerdo_piloto_14_dias.md`):** Contrato marco de adhesión al *Desafío Terraza* con cláusulas blindadas: 0€ coste, 0% comisiones, cero permanencia y garantía estricta de *No tocar el TPV del local*.
  2. **Protocolo de Onboarding de 15 Minutos (`protocolo_onboarding_express_15min.md`):** Guion cronometrado minuto a minuto para horas valle (11:00-12:15 o 17:00-18:30) con instalación PWA sin App Store, prueba real del Mozo Gatekeeper en Mesa 1, Llamador con Intención y entrega de la chuleta plastificada de barra.
  3. **Plantilla de Informe de Impacto y ROI Día 14 (`informe_impacto_piloto_14dias.md`):** Auditoría ejecutiva para la reunión de cierre con 3 pilares cuantificados (+15% upselling, -84% espera en cuenta, -47% km caminados) y la cuenta de la servilleta (+791€/mes beneficio neto con Plan Full 99€).
* **Cumplimiento de Estándares:** Diagramas estrictamente verticales (`flowchart TD`) y 100% de coherencia con la matriz canónica (Carta 39€, Sala 69€, Full 99€, Suite 139€, Setup 149€ bonificado).

---

### [2026-09-01 09:00] — Vigilancia Diaria de Mercado e Inteligencia B2B (4 Cuadrantes)
* **Departamentos Sincronizados:** Organización General (COO), Marketing & Ventas, Diseño de Marca & UI, Ingeniería & Producto (Program Data) y Learning & Intelligence.
* **Acción Realizada:**
  1. **Marketing & Ventas (Depto 2):**
     - Generado informe diario `docs/departamentos/2_marketing/investigaciones_diarias/2026-09-01_inteligencia_mercado.md` cubriendo los 4 cuadrantes (Competidores, Normativa, Sala/Personal e IA).
     - Actualizado `manual_prospeccion_y_objeciones.md` con 3 nuevas Battle Cards frente a Qamarero, escasez de camareros y calendario Veri*Factu.
     - Focalizadas oportunidades comerciales en Noia (Fase 2), Barbanza (Fase 3) y Santiago (Fase 4).
  2. **Diseño de Marca & UI (Depto 3):**
     - Ratificada la jerarquía visual de alto contraste y botones táctiles industriales (>70px) para cocina KDS y visibilidad solar en cartas QR de terraza.
  3. **Organización General & COO (Depto 1):**
     - Auditoría y confirmación de la matriz canónica de precios DEC-06: Carta (39€), Sala (69€), Full (99€), Suite (139€) y Setup (149€ bonificable 100%).
  4. **Ingeniería & Producto / Program Data (Depto 4):**
     - Ejecución automatizada del motor de inteligencia de mercado (`scripts/daily_market_intelligence.mjs`).
     - Verificación de 0 errores en compilación Next.js 14 (`npm run build` PASS).
  5. **Learning & Intelligence (Depto 5):**
     - Consolidación de la lección didáctica matutina con la analogía del "Pase de Cocina y el Mozo Gatekeeper".
     - Compilado y actualizado el documento didáctico PDF en la raíz del workspace (`Lecciones_Fluxo_01_09_2026.pdf`).
* **Impacto Operativo:** Alineación estratégica integral y disponibilidad de argumentario comercial actualizado para prospección a pie de calle en Galicia.
* **Verificación del Sistema:** Pipeline automatizado ejecutado con éxito (0 errores).

---

### [2026-08-31 23:35] — Hito Clave: Conexión del Triángulo Cloud (Vercel + GitHub + Supabase) y Activación de Fase 2 (Piloto Noia)
* **Departamentos Sincronizados:** Ingeniería & Producto (Program Data), Organización General (COO), Marketing & Ventas, Diseño de Marca & UI y Learning & Intelligence.
* **Hito de Infraestructura Conectada:**
  - **🐙 GitHub:** Repositorio en la nube y pipeline de CI/CD activo. Cada commit en la rama `main` dispara la construcción y validación automática.
  - **▲ Vercel Production Serverless:** Despliegue global en el Edge de Next.js 14 App Router con SSL automático, caché de assets y respuesta <50ms para comensales en terraza y comandero de sala.
  - **⚡ Supabase Cloud:** Base de datos relacional PostgreSQL administrada con RLS (Row Level Security) activo, WebSockets para Realtime KDS de cocina y persistencia multi-tenant aislada.
* **Impacto Interdepartamental Sincronizado:**
  1. **Organización General (Depto 1):**
     - Registrada la decisión **DEC-10** en `registro_ideas_y_decisiones.md`.
     - Actualizado el Roadmap: Fase 1 completada al 100%; **Fase 2 (Piloto Noia & Nube 24/7)** pasa a estado **EN EJECUCIÓN**.
  2. **Marketing & Ventas (Depto 2):**
     - Actualizado `pitch_ventas_locales_galicia.md` con la Objeción 5 (alta disponibilidad y resiliencia 4G/5G en la nube) y el protocolo de demo en vivo en 30 segundos con la URL de Vercel.
  3. **Diseño de Marca & UI (Depto 3):**
     - Peanas QR de terraza enlazadas con el dominio productivo final de Vercel.
  4. **Ingeniería & Producto / Program Data (Depto 4):**
     - Actualizado `reglas_operativas_y_arquitectura.md` con el diagrama vertical de flujo Cloud y variables de entorno seguras.
  5. **Learning & Intelligence (Depto 5):**
     - Actualizado `manual_aprendizaje_y_buenas_practicas.md` con la lección didáctica *"El Restaurante en la Nube"* (GitHub como libro de recetas maestro, Vercel como mozos relámpago y Supabase como caja fuerte blindada).
* **Estado Operativo:** Sistema en vivo 24/7. Preparados para las primeras visitas presenciales a locales en Noia.

---

### [2026-08-31 22:30] — Ejecución Autónoma de Entregables Diarios Interdepartamentales
* **Departamentos Sincronizados:** Organización General (COO), Marketing & Ventas, Diseño & UI, Ingeniería & Producto (Program Data).
* **Acciones Ejecutadas:**
  1. **Marketing & Ventas (Depto 2):**
     - Generado el documento de prospección territorial: [`docs/departamentos/2_marketing/prospeccion_locales_noia.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/2_marketing/prospeccion_locales_noia.md) con el mapeo de 5 terrazas clave en Noia (Alameda, Cantón, Malecón, Centro, Puerto) y su argumentario de abordaje rápido en horas valle (17:00 a 19:30).
  2. **Diseño de Marca & UI (Depto 3):**
     - Generada la plantilla de peanas QR de terraza en formato A4 (2 peanas A6 por hoja) lista para imprimir y colocar en soportes de metacrilato 3M: [`public/peanas_qr_imprimibles.html`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/public/peanas_qr_imprimibles.html) y [`docs/departamentos/3_diseno_marca/plantilla_peana_qr_imprimible.html`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/3_diseno_marca/plantilla_peana_qr_imprimible.html).
  3. **Ingeniería & Producto / Program Data (Depto 4):**
     - Creada la guía de despliegue en producción 24/7 paso a paso: [`docs/departamentos/4_ingenieria_producto/guia_despliegue_nube_vercel_supabase.md`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/docs/departamentos/4_ingenieria_producto/guia_despliegue_nube_vercel_supabase.md).
     - Creado y ejecutado el script de certificación E2E de ciclo de vida completo (`scripts/test_production_readiness_e2e.mjs`) con resultado **5/5 PASS**.
  4. **Organización General & COO (Depto 1):**
     - Consolidado el estado del Roadmap: Fase 1 (Técnica y Local) cerrada al 100%; listos los materiales para activar el despliegue en nube y la captación del Piloto Noia (Fase 2).

---

### [2026-08-31 09:00] — Vigilancia Diaria de Diseño de Marca, UI/UX & Tendencias Gastronómicas
* **Departamentos Sincronizados:** Diseño de Marca & UI/UX (Depto 3), Ingeniería & Producto (Program Data), Marketing & Ventas y Organización General.
* **Acción Realizada:**
  1. **Diseño de Marca & UI/UX (Depto 3):**
     - Generado el informe de tendencias `docs/departamentos/3_diseno_marca/tendencias_diarias/2026-08-31_novedades_diseno.md`.
     - Auditoría de patrones ergonómicos de competidores (Toast, Sunday, Pikotea, MyChefTool y Square).
     - Validación de microinteracciones hápticas (`navigator.vibrate`), botones masivos en cocina (>70px) y contraste solar para terrazas (`#FFFFFF` / `#F8FAFC`).
  2. **Ingeniería & Producto (Depto 4):**
     - Integración con el Google Review Booster (+1 Toque) en `BillModal.tsx` y tarjetas térmicas de KDS.
  3. **Marketing & Ventas (Depto 2):**
     - Sincronización de argumentos de valor: "Cero saturación visual de TPVs antiguos" y "Carta rápida en 2 toques".
* **Impacto Operativo:** Blindaje de la identidad de marca Fluxo y garantía de excelencia ergonómica en sala, terraza y cocina.

---


### [2099-12-31 09:00] — Vigilancia Diaria de Mercado e Inteligencia B2B (4 Cuadrantes)
* **Departamentos Sincronizados:** Organización General (COO), Marketing & Ventas, Diseño de Marca & UI, Ingeniería & Producto (Program Data) y Learning & Intelligence.
* **Acción Realizada:**
  1. **Marketing & Ventas (Depto 2):**
     - Generado informe diario `docs/departamentos/2_marketing/investigaciones_diarias/2099-12-31_inteligencia_mercado.md` cubriendo los 4 cuadrantes (Competidores, Normativa, Sala/Personal e IA).
     - Actualizado `manual_prospeccion_y_objeciones.md` con 3 nuevas Battle Cards frente a Qamarero, escasez de camareros y calendario Veri*Factu.
     - Focalizadas oportunidades comerciales en Noia (Fase 2), Barbanza (Fase 3) y Santiago (Fase 4).
  2. **Diseño de Marca & UI (Depto 3):**
     - Ratificada la jerarquía visual de alto contraste y botones táctiles industriales (>70px) para cocina KDS y visibilidad solar en cartas QR de terraza.
  3. **Organización General & COO (Depto 1):**
     - Auditoría y confirmación de la matriz canónica de precios DEC-06: Carta (39€), Sala (69€), Full (99€), Suite (139€) y Setup (149€ bonificable 100%).
  4. **Ingeniería & Producto / Program Data (Depto 4):**
     - Ejecución automatizada del motor de inteligencia de mercado (`scripts/daily_market_intelligence.mjs`).
     - Verificación de 0 errores en compilación Next.js 14 (`npm run build` PASS).
  5. **Learning & Intelligence (Depto 5):**
     - Consolidación de la lección didáctica matutina con la analogía del "Pase de Cocina y el Mozo Gatekeeper".
     - Compilado y actualizado el documento didáctico PDF en la raíz del workspace (`Lecciones_Fluxo_31_12_2099.pdf`).
* **Impacto Operativo:** Alineación estratégica integral y disponibilidad de argumentario comercial actualizado para prospección a pie de calle en Galicia.
* **Verificación del Sistema:** Pipeline automatizado ejecutado con éxito (0 errores).


---

### [2026-08-31 09:00] — Vigilancia Diaria de Mercado e Inteligencia B2B (4 Cuadrantes)
* **Departamentos Sincronizados:** Organización General (COO), Marketing & Ventas, Diseño de Marca & UI, Ingeniería & Producto (Program Data) y Learning & Intelligence.
* **Acción Realizada:**
  1. **Marketing & Ventas (Depto 2):**
     - Generado informe diario `docs/departamentos/2_marketing/investigaciones_diarias/2026-08-31_inteligencia_mercado.md` cubriendo los 4 cuadrantes (Competidores, Normativa, Sala/Personal e IA).
     - Actualizado `manual_prospeccion_y_objeciones.md` con 3 nuevas Battle Cards frente a Qamarero, escasez de camareros y calendario Veri*Factu.
     - Focalizadas oportunidades comerciales en Noia (Fase 2), Barbanza (Fase 3) y Santiago (Fase 4).
  2. **Diseño de Marca & UI (Depto 3):**
     - Ratificada la jerarquía visual de alto contraste y botones táctiles industriales (>70px) para cocina KDS y visibilidad solar en cartas QR de terraza.
  3. **Organización General & COO (Depto 1):**
     - Auditoría y confirmación de la matriz canónica de precios DEC-06: Carta (39€), Sala (69€), Full (99€), Suite (139€) y Setup (149€ bonificable 100%).
  4. **Ingeniería & Producto / Program Data (Depto 4):**
     - Ejecución automatizada del motor de inteligencia de mercado (`scripts/daily_market_intelligence.mjs`).
     - Verificación de 0 errores en compilación Next.js 14 (`npm run build` PASS).
  5. **Learning & Intelligence (Depto 5):**
     - Consolidación de la lección didáctica matutina con la analogía del "Pase de Cocina y el Mozo Gatekeeper".
     - Compilado y actualizado el documento didáctico PDF en la raíz del workspace (`Lecciones_Fluxo_31_08_2026.pdf`).
* **Impacto Operativo:** Alineación estratégica integral y disponibilidad de argumentario comercial actualizado para prospección a pie de calle en Galicia.
* **Verificación del Sistema:** Pipeline automatizado ejecutado con éxito (0 errores).


---

### [2026-08-31 17:15] — Protocolo de Aceleración Startup: Despacho Matutino y Concentración de Código en Program Data
* **Departamentos Sincronizados:** Organización General (COO), Ingeniería & Producto (Program Data), Marketing & Ventas, Diseño y Learning.
* **Directriz del COO:**
  - **Cadencia Matutina Diaria:** Se establece el protocolo de reporte matutino tipo "briefing de servicio gastronómico" con cuadro vertical de tareas priorizadas por departamento para avanzar en modo startup acelerada.
  - **Dominio Exclusivo de Código en Program Data:** Todo lo relativo a código fuente Next.js, API routes, Supabase Cloud, scripts y despliegue técnico pertenece estrictamente a **Ingeniería & Producto (Program Data)**.
  - **Verificación Técnica Exitosa:** Se ejecutó `npm run build` con resultado exitoso (0 errores, 8 rutas dinámicas y estáticas generadas).
  - **Prioridad Operativa del Día Aprobada:** Despliegue de producción a Vercel 24/7 + Supabase Cloud para independizar el sistema del localhost y dar el salto a la Fase 2 (Piloto Noia).
  - **Documento Didáctico Generado:** Compilado `Lecciones_Fluxo_31_08_2026.pdf` (1 página) con la analogía del pase de cocina y el rol de Program Data.

---

### [2026-08-31 17:05] — Implementación de "Google Review Booster" y SEO Semántico Gastronómico (Schema.org)
* **Departamentos Sincronizados:** Ingeniería & Backend ([`51b9e82c-8266-4700-b6e1-f3bc7670e8d7`](conversation://51b9e82c-8266-4700-b6e1-f3bc7670e8d7)), Marketing & Ventas, Organización General y Diseño.
* **Motivación & Inteligencia Competitiva:**
  - Análisis técnico del lead magnet de la competencia (*Qamarero* en `analiza.qamarero.com`), que explota la baja nota en Google (déficit de 0.2 estrellas = "pérdida de 600-900€/mes") y la ausencia de web propia para vender su TPV invasivo.
  - Creación de contramedidas técnicas nativas en Fluxo sin requerir pasarelas de pago ni tocar el TPV del restaurante.
* **Acción Técnica Realizada:**
  1. **Modelo de Datos:**
     - Añadidos a la entidad `Restaurant` los atributos de posicionamiento digital: `google_place_id`, `google_review_url`, `phone`, `address`, `city`, `postal_code`, `cuisine_type` y `price_range` en [`database.types.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/types/database.types.ts), [`schema.sql`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/supabase/schema.sql) y [`mock-fallback.ts`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/lib/supabase/mock-fallback.ts).
  2. **Google Review Booster (`GoogleReviewBooster.tsx`):**
     - Captura inteligente de 5 estrellas con redirección a Google Maps en 1 toque.
     - Integrado en [`BillModal.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/components/menu/BillModal.tsx) (al pedir la cuenta) y en la tarjeta de sobremesa tras entrega del pedido en [`menu/[slug]/page.tsx`](file:///c:/Users/mima7/OneDrive/Documentos/Fluxo%20-%20Gastronomic%20System/src/app/menu/%5Bslug%5D/page.tsx).
     - Haptic feedback y persistencia en `localStorage` (`fluxo_review_dismissed_[slug]`).
  3. **SEO Semántico Gastronómico (`RestaurantJsonLd.tsx`):**
     - Generación dinámica de datos estructurados JSON-LD (`Schema.org/Restaurant` + `Schema.org/Menu` con `MenuSection` y `MenuItem`).
     - Cada carta digital de Fluxo ahora indexa directamente en Google Maps y Google Search como web oficial del restaurante, eliminando el dolor de "Sin web propia".
* **Impacto en Marketing & Ventas:** El equipo comercial ahora dispone de un argumento de venta demoledor frente a Qamarero: Fluxo sube las reseñas de Google Maps de forma orgánica y dota al restaurante de web indexable oficial sin comisiones ni cambios de TPV.
* **Verificación:** Compilación Next.js 14 en producción finalizada con 0 errores (`npm run build` PASS).

---

### [2026-08-31 15:45] — Activación de Coordinación General (COO) y Consolidación del Roadmap de 5 Fases
* **Departamentos Sincronizados:** Organización General (COO), Ingeniería, Marketing y Diseño.
* **Acción Realizada:**
  - **Reestructuración del Roadmap Operativo:** Alineado en 5 Fases estratégicas de despliegue cronológico:
    1. *Fase 1:* Validación Local y Túnel (Demo transatlántica / Gatekeeper).
    2. *Fase 2:* Piloto Noia (Primeros 1-3 locales, pase a producción Vercel/Supabase).
    3. *Fase 3:* Barbanza (Consolidación comarcal, regla 60-15-10, hito 1.000€ MRR).
    4. *Fase 4:* Santiago de Compostela (Escala urbana de alta rotación, partners TPV).
    5. *Fase 5:* Expansión Regional/Nacional (Suite 360°, automatización y multiciudad).
  - **Actualización de Tableros:** Actualizados `roadmap_y_organigrama.md` y `registro_ideas_y_decisiones.md` con la decisión `DEC-06` (Pricing B2B y empaquetado de planes).
  - **Organigrama Vertical en Cuadro:** Estandarizado el organigrama y mapa de temas en formato de flujo y cajas 100% verticales para optimizar la visualización en paneles laterales y documentos ejecutivos.
* **Estado Operativo:** Fase 1 técnica al 100% (seguridad RLS, Mozo Gatekeeper, KDS industrial). Pendiente consolidar feedback antes de disparar el despliegue Vercel (Fase 2).

---

### [2026-08-31 15:43] — Activación y Homogeneización del Departamento de Marketing & Ventas
* **Departamentos Sincronizados:** Marketing, Ventas y Captación ([`e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac`](conversation://e8fcf7e2-1bce-4f7e-95ae-ebfb2c0ca5ac)) con Organización General e Ingeniería.
* **Acción Realizada:**
  - **Revisión y Alineación de Materiales:** Auditados `estrategia_comercial_y_pricing.md`, `one_pager_comercial.md`, `manual_prospeccion_y_objeciones.md` y `calculadora_roi_hostelero.md`.
  - **Homogeneización Tarifaria:** Se eliminaron referencias desactualizadas a cuotas heredadas (59€) en el manual de objeciones y la calculadora de ROI, consolidando la base oficial: Carta (39€), Sala (69€), Full (99€), Suite (139€) y Setup oficial 149€ (bonificable 100% en Plan Full).
  - **Foco Geográfico Establecido:** Despliegue prioritario en Noia, comarca de Barbanza y Santiago de Compostela.
  - **Eje de Posicionamiento:** Blindado en "Rotación sin estrés para el mozo de terraza", "0% comisiones bancarias/ticket" y "Cero sustitución o cambio de TPV/datáfono".

---

### [2026-08-30 02:35] — Consolidación Estratégica de Pricing & Marketing B2B
* **Departamentos Sincronizados:** Marketing & Ventas ([`83ed9cdf-dee2-454a-9533-3640cfc62506`](conversation://83ed9cdf-dee2-454a-9533-3640cfc62506)), Organización General e Ingeniería.
* **Acción Realizada:**
  - **Matriz de Precios Definitiva:** Carta (39€/mes), Sala (69€/mes), Full (99€/mes) y Suite 360° (139€/mes).
  - **Corrección de Empaquetado Operativo:** El *Llamador con Intención* pasa a Sala (69€) para alinearse con el comandero del mozo y evitar canibalización. KDS industrial y tiqueteras térmicas ESC/POS se concentran en Full (99€).
  - **Setup / Onboarding:** Fijado en 149€ + IVA (100% bonificado como palanca de cierre en pago trimestral/anual o Plan Full).
  - **Argumentario Competitivo:** Blindado el mensaje *"Cero cambio de TPV"* frente a Pikotea y MyChefTool; 0% comisiones frente a apps transaccionales.
  - **Proyecciones Financieras:** Validadas probabilidades (45% Full, 20% Suite; ARPU 93,50€). Regla del 60-15-10 a pie de calle: 10 clientes = ~900€-1.000€ MRR en 30 días.
  - **Kit de Ventas Creado:** One-Pager comercial (`docs/marketing/one_pager_comercial.md`), Manual de objeciones en horas valle (`docs/marketing/manual_prospeccion_y_objeciones.md`) y Calculadora de ROI (+1.000€/mes por rotación extra).
* **Impacto en Ingeniería/Producto:** Preparar a futuro la telemetría de tiempos de pase (cuellos de botella) y el motor de reservas por WhatsApp para el Plan Suite.

---

### [2026-08-29 17:35] — Estandarización de Marca Global: "Fluxo"
* **Departamentos Sincronizados:** Ingeniería, Diseño de Marca, Marketing y Organización General.
* **Acción Realizada:**
  - Se eliminaron todos los nombres genéricos o provisionales ("Gastro PWA", "GastroApp", "gastro-pwa-multitenant", "Carta Digital Gastronómica").
  - Se fijó la marca comercial definitiva: **Fluxo** (`package.json`, `manifest.json`, `layout.tsx`, `page.tsx`, `CartDrawer.tsx`, `legal/page.tsx`, `not-found.tsx`, `error.tsx`, `robots.ts`, `sitemap.ts`).
  - Metadatos HTML, PWA Web App manifest, OpenGraph y Twitter Cards unificados bajo *"Fluxo — Sistema Gastronómico Inteligente"*.
* **Próximo Paso de Diseño:** Armado del Logo e Icono SVG oficial de Fluxo.

---

### [2026-08-29 17:30] — Fundación de la Red Interdepartamental
* **Departamentos Conectados:**
  - 🏛️ **Organización General:** [`1dcc3fea-fde9-44f8-bb24-e0e2afd26f22`](conversation://1dcc3fea-fde9-44f8-bb24-e0e2afd26f22)
  - 🎨 **Diseño de Marca & UI:** [`dde643cc-47dd-47d3-9adc-fcae77e49214`](conversation://dde643cc-47dd-47d3-9adc-fcae77e49214)
  - ⚙️ **Ingeniería & Backend:** [`64445573-62cb-4897-b2f1-f89015d7ea45`](conversation://64445573-62cb-4897-b2f1-f89015d7ea45)
* **Sincronización:** Se indexaron las 5 reglas operativas de Guillermo F. Gómez (Gatekeeper antifraude, cero texto libre, botones industriales, ESC/POS y exclusión de pagos automáticos).
* **Impacto en Marketing:** Actualizado el pitch para responder a la objeción de pedidos falsos y resistencia de cocineros a las pantallas.
* **Impacto en Diseño:** Estandarizados los tokens de color y la altura de botones táctiles en cocina (`h-16 py-4`).

---

### [2026-08-29 16:53] — Certificación del Flujo Mozo Gatekeeper (14/14 PASS)
* **Origen:** Chat de Ingeniería.
* **Detalle:** Implementado y verificado el estado `pending_validation`. La comanda comensal queda pausada hasta que el mozo pulsa "Confirmar a Cocina" en el comandero.
* **Impacto en Organización:** Tarea 1.2 del roadmap completada con éxito. Listo para la prueba en vivo con Argentina.

---

### [2026-08-29 16:30] — 4 Parches Críticos de Seguridad Implementados
* **Origen:** Chat de Ingeniería (Auditoría QA).
* **Detalle:** Idempotencia SQL sin TOCTOU, RLS con cookies de `@supabase/ssr` (sin `service_role`), hashing de PINs con `bcrypt` y resiliencia en Safari iOS mediante cookie `HttpOnly`.

---

*Cualquier departamento que requiera consultar o añadir información debe registrar su entrada aquí para mantener la sincronización 100% transparente.*

---
## [2026-08-31 23:18] HITO HISTORICO: DESPLIEGUE A PRODUCCION 24/7 COMPLETADO (VERCEL + SUPABASE)
- **Departamento:** Ingenieria & Producto (Program Data) / COO
- **Hito:** Fase 1 y Base de Fase 2 cerradas con exito.
- **Infraestructura:**
  - GitHub: https://github.com/ElEmiGomez/fluxo-gastro
  - Supabase Cloud: https://oicugcbdlxfjikkgjjah.supabase.co (8 tablas, RLS, Realtime y Stored Procedure Atomica)
  - Vercel Serverless: Proyecto fluxo-gastro desplegado en produccion 24/7 con 0 errores.
- **Estado del Sistema:** 100% Operativo para el Piloto de Terraza en Noia.

---
## [2026-09-01 13:00] LANZAMIENTO DE LA FASE 2: PILOTO DE VALIDACION EN NOIA
- **Departamento:** Todos los Departamentos / COO & Mentor
- **Hito:** Preparacion del Kit de Desembarco en Terrazas de Noia.
- **Entregables Completados:**
  1. PDF Didactico del Dia: Lecciones_Fluxo_01_09_2026.pdf (Metricas de rotacion y ticket medio).
  2. Acuerdo Comercial de 14 Dias a 0€ y sin permanencia (acuerdo_piloto_14_dias.md).
  3. Carteleria A5 de bienvenida a la terraza (cartel_bienvenida_terraza_a5.html).
  4. Chuleta rapida de barra para camareros con PIN 1234 (chuleta_camarero_barra.html).
  5. Protocolo de capacitacion de 15 minutos en hora valle (protocolo_onboarding_camareros.md).
  6. Plantilla del Informe de Impacto Combinado del Dia 14 (informe_impacto_piloto_dia_14.md).
  7. 3 perfiles de demostracion en Supabase Cloud (Burger Gourmet, Taperia Casco Antigo, Terraza Malecon).

---
## [2026-09-01 23:15] REGISTRO DE NUEVAS FUNCIONALIDADES CLAVE PARA PROGRAM DATA (DEC-16 A DEC-19)
- **Departamento:** Organización General / COO
- **Hito:** Especificación y Asentamiento de 4 Requerimientos Estratégicos de Producto:
- **Resumen de Decisiones:**
  1. **DEC-16:** Dashboard de Administración de Carta + Asistente IA de Digitalización (`prompt to menu` desde foto/texto).
  2. **DEC-17:** Módulo "Menú del Día" (Precio cerrado 1°+2‡)postre+bebida) y Banner de Promo Estrella.
  3. **DEC-18:** Inclusión del Reporte Mensual de Eficiencia y Rentabilidad Gastronómica en el Plan Full (99€/139€).
  4. **DEC-19:** Guía Interactiva Paso a Paso en la Carta PWA para Comensales (Onboarding de Sala).
  5. **Entregables:** Prompts estructurados listos para ejecución en Program Data.

---
## [2026-09-19 00:15] RESOLUCIÓN DEFINITIVA DE PARPADEO EN COMANDAS (DEC-25)
- **Departamento:** Ingeniería & Producto (Program Data)
- **Hito:** Erradicación de la condición de carrera y descarte transitorio en la transmisión comanda cliente -> mozo (alineado con la estabilidad del módulo de servicios).
- **Resumen Técnico:**
  1. **Pre-hidratación Inmediata de Cache (`createOrder`):** Se hidrata la memoria (`addServerOrder`) y cache de items (`saveCachedOrderItems`) antes de que Realtime dispare eventos, eliminando la race condition donde `getRestaurantOrders` devolvía `order_items = []`.
  2. **Persistencia de Tareas Activas en Comandero (`comandero/[slug]/page.tsx`):** Las órdenes activas (`pending_validation`, `ready`, etc.) se preservan frente a respuestas transitorias vacías hasta su confirmación o descarte explícito por el mozo.
  3. **Estabilidad de Sesión en Menú Comensal (`menu/[slug]/page.tsx`):** Tolerancia a sincronización asíncrona de sesión y conexión inmediata de `onOrderSubmitted` desde `CartDrawer` para estado estático continuo.
  4. **Certificación:** 10/10 Playwright E2E, 24/24 Certificación en vivo, 33/33 RLS Audit, 8/8 Strix Scanner y 0 errores TypeScript.

---
## [2026-09-19 01:25] PATRÓN ZERO-FLICKER (HERENCIA DE SERVICIOS) Y ECONOMÍA DE TESTING (DEC-26)
- **Departamento:** Aprendizaje Continuo (Learning) & Ingeniería de Producto
- **Hito:** Institucionalización definitiva del comportamiento anti-parpadeo y política de consumo eficiente de tokens/tiempo.
- **Resumen Técnico y Directivas:**
  1. **Patrón de Visibilidad por Estado (Zero-Flicker):** La UI de Comandero y Cocina determina la visibilidad de comandas estrictamente por su `status`, nunca por la presencia de `order_items`. Si los items están en tránsito, la tarjeta se renderiza estable con fallback vacío/loading sin desmontarse.
  2. **Debounce en Realtime (300-400ms):** Los listeners de Supabase Realtime aplican debounce para sincronizar una vez que las tablas hijas (`order_items`) hayan finalizado su inserción en PostgreSQL.
  3. **Eliminación de Broadcasts Fantasma:** El backend centraliza y emite un único evento ordenado tras confirmar persistencia en todas las capas.
  4. **Economía de Tokens y Testing Pragmático:** Se prohíbe correr suites completas de 5 fases (Playwright, Strix, RLS) para iteraciones de UI. Se exige verificación focalizada (`npx.cmd tsc --noEmit`) para no agotar cuotas ni tiempo del usuario. La suite pesada queda reservada para pre-deploy a producción.


---
## [2026-09-19 12:35] DISENO DE CARTA FIJA MODULAR Y CERTIFICACION DE REPORTE MENSUAL EJECUTIVO (2 PAGINAS)
- **Departamento:** Diseno de Marca & Organizacion (COO) / Program Data
- **Hitos y Entregables Completados:**
  1. Carta Fija Modular (HTML5/CSS3 @media print): public/carta_fija_modular.html con selector multi-estilo (Modern Slate, Taperia Rustica, Papel Claro) y QR integrado.
  2. Generador de PDF de Carta Fija en Alta Resolucion: Carta_Fija_Fluxo.pdf (386 KB).
  3. Reporte Mensual Ejecutivo Corregido y Estructurado en 2 Paginas Exactas: docs/Informe_Ejecutivo_RestoBar_Noia.pdf (227 KB).
  4. Suite de Verificacion de Reporte Superada: 2 paginas, 0 caracteres huerfanos, matriz BCG, analisis de cuellos de botella y ROI > 26x certificados.

---
## [2026-10-11 10:00] PROPUESTA DE PRODUCTO: TARJETA DE FIDELIZACIÓN DIGITAL & SISTEMA DE RECOMPENSAS
- **Departamento:** Innovación de Producto, Marketing & Program Data
- **Hito:** Registro y conceptualización en backlog de fidelización de comensales frecuentes para Fluxo.
- **Resumen de la Propuesta:**
  1. **Mecánica Cero-Fricción:** Acumulación de puntos o sellos digitales integrada en la carta PWA al pedir o pagar en mesa, sin obligar al comensal a instalar apps pesadas.
  2. **Canje de Recompensas en Sala:** Integración con comandero para canjear regalos inmediatos (tapa/postre/café de cortesía con el badge existente de invitación) o descuentos en próximas visitas.
  3. **Valor Comercial:** Herramienta de retención de comensales locales y captación de CRM gastronómico propio para el restaurante, fortaleciendo la propuesta de valor de los planes superiores.

---
## [2026-10-13 23:45] CIERRE DE SESIÓN: REFINAMIENTO DE FIDELIZACIÓN DIGITAL & REGISTRO DE TAREAS OPERATIVAS
- **Departamento:** Organización General (COO), Ingeniería & Producto (Program Data)
- **Hitos Completados:**
  1. **Corrección Visual de Recompensas (`LoyaltyModal.tsx`):** Solucionado el quiebre de línea en los badges de puntos (`⭐ 20 pts`) mediante `whitespace-nowrap shrink-0 inline-flex items-center gap-1`.
  2. **Acreditación Retroactiva de Puntos Post-Servicio (`loyalty.repository.ts`, `/api/loyalty/profile`):** Al unirse al club de puntos tras consumir, el sistema consulta las comandas no premiadas de la mesa en el servicio actual (`getUncreditedServiceOrdersForTable`) y acredita automáticamente los puntos acumulados al nuevo socio, previniendo duplicaciones en `settleLoyaltySession`.
  3. **Bonificación Google Review Booster (+50 pts) (`GoogleReviewBooster.tsx`, `useLoyalty.ts`):** Acreditación inmediata tanto al calificar con estrellas como al pulsar "Abrir Google Maps", con retención de bandera pendiente si el usuario aún no había iniciado sesión.
- **Tareas Operativas Pendientes en Backlog (Ajustes de Sala y Cocina para Mañana):**
  1. **Refinamiento de Estación de Bebidas (Barra/Sala):** Ajustar la visualización y despacho de bebidas en Comandero para que el personal de barra/sala las atienda con agilidad sin sobrecargar la pantalla de cocina y manteniendo el seguimiento en mesa.
  2. **Refinamiento de Pase en Cocina en 2 Tiempos (Postres Retenidos):** Ajustar la retención y marcha de postres para que queden claramente separados de los principales y el cocinero o mozo pueda activar su preparación cuando la mesa termine la comida.

---
## [2026-10-17 17:35] REGISTRO EN BACKLOG DE MEJORAS EXTRAÍDAS DE AUDITORÍA DE 10 VÍDEOS
- **Departamento:** Organización General (COO), Producto, Marketing & Ingeniería
- **Mejoras Guardadas para Próximas Actualizaciones (`registro_ideas_y_decisiones.md`):**
  1. **Botón "📶 Wi-Fi" en Cabecera de Carta QR:** Copiar la clave del restaurante al portapapeles con 1 toque (0 € coste servidor, menos interrupciones al mozo).
  2. **Cruce en Reporte Mensual ("Platos más vistos vs. Platos pedidos"):** Detectar platos con muchas aperturas en la carta pero baja conversión para avisar al dueño sobre posibles frenos en precio o descripción.
  3. **Consentimiento Obligatorio RGPD/LSSI:** Casilla obligatoria de privacidad antes de guardar teléfono o email en el Club de Clientes (v1.2) y en el formulario de la landing page.
  4. **Pruebas de Carga con `k6` (`k6.io`):** Complementar `scripts/run_5000_scenarios_matrix.mjs` en entorno de pruebas para validar picos simultáneos de varias terrazas (viernes/sábado 21:30).
  5. **Prospección Basada en Quejas de Google Maps (`Founder`):** Uso de reseñas negativas de servicio como gancho comercial directo en visitas locales.

---
## [2026-10-17 20:06] ACTA EJECUTIVA DE REUNIÓN DE EQUIPO FLUXO (EMILIANO GÓMEZ, GUILLERMO F. GÓMEZ & IGNACIO CERUTTI NORRIS)
- **Departamentos Sincronizados:** Dirección General (COO), Estrategia Comercial & Marketing, Ingeniería & Producto (Program Data) y Operaciones.
- **1. Estrategia Comercial y Barrera de Entrada ("Caballo de Troya" — DEC-28):**
  - **Diagnóstico del Mercado Real:** En bares pequeños los mozos prefieren papel y lápiz o atienden de memoria. El cliente ideal para el sistema completo es un local mediano/grande (**30 a 40 mesas** donde las mesas no están todas al alcance visual de los mozos). Sin embargo, entrar en frío a un restaurante grande ofreciendo cambiar toda su operativa tiene una barrera de confianza muy alta.
  - **Puerta de Entrada (Carta Digital QR):** Iniciar ofreciendo **exclusivamente la Carta Digital** como servicio rápido, simple y sin riesgo ("como atarse los cordones").
  - **Modelos de Cobro de Entrada Evaluados:**
    - *Suscripción accesible (ej. 10 € - 39 €/mes):* Incluir un límite claro de **hasta 4 cambios/promociones al mes (1 por semana)** para evitar abusos de tiempo diarios.
    - *Pago por modificación puntual (ej. 5 € por cambio):* Alternativa para locales en España que casi no cambian precios por la baja inflación y temen pagar una cuota fija sin usarla.
  - **Escalado Modular tras Ganar Confianza:**
    1. **Nivel 1:** Carta Digital QR + Impresión plastificada lista para las mesas (acuerdo con imprenta local).
    2. **Nivel 2:** Añadir el botón **"Llamar al Mozo"** con alerta sonora (`clin`) y registro de tiempos de respuesta (ej. llamado a las 22:00, atendido a las 22:37 -> demuestra al dueño si falta personal en esa zona).
    3. **Nivel 3:** Comandero de Mozo + Monitor de Cocina (KDS) para eliminar errores de caligrafía y pase.
    4. **Nivel 4 (Perfil Dueño/Administrador):** Reporte Mensual con platos más vendidos, más cliqueados y **vistos pero no pedidos**, más control futuro de stock/mermas.
- **2. Táctica del Único QR Físico Dinámico Plastificado (DEC-29):**
  - Para no gastar dinero imprimiendo QRs distintos que se pierden si el local rechaza la oferta, se llevará **un único QR impreso y plastificado** (formato resistente y limpio).
  - Ese QR apunta a un enlace único dinámico que Emiliano cambia en segundos antes de entrar a cada local según su nicho (Hamburguesería, Tapería, Cervecería, Cafetería), respaldado en el mapeo previo de Noia (Tier 1, Tier 2, Tier 3).
- **3. Arquitectura y Flujo de Pedidos en Sala y Cocina (DEC-30):**
  - **Separación Estricta por Perfil:**
    - *Comensal:* Ve la carta y el estado de su pedido.
    - *Mozo:* Gestiona las bebidas y marca el ritmo de la mesa (cuándo levantar platos y cuándo marchar el postre).
    - *Cocina:* Solo ve los platos de comida que debe preparar, nunca las bebidas.
    - *Administrador/Dueño:* Recibe las métricas de rentabilidad y conversión de carta.
  - **Solución de Raíz para Pedidos Múltiples (Bloqueo Secuencial de Postres):**
    - Para evitar que un cliente pida bebida, entrada, principal y postre todo junto al principio y genere confusión en cocina, se acuerda **restringir/bloquear el pedido de postres en la carta del comensal hasta que el plato principal haya sido entregado** (`delivered`).
    - Una vez entregado el plato principal, se habilita pedir postres, cafés o segundas rondas. Si una mesa entra solo por un postre o café, el mozo siempre tiene todas las opciones desbloqueadas en su comandero.
- **4. Validación de Campo y Entrevistas con Gastronómicos (DEC-31):**
  - Consultar primero con contactos reales del sector (los chicos de la cafetería conocidos a través de Tabo, y contactos del club de básquet) y acudir a locales con vestimenta formal-sobria (pantalón largo y remera lisa) bajo el enfoque: *"Estoy desarrollando una herramienta para restaurantes y, como ustedes están en el rubro, ¿les puedo hacer 2 preguntas sobre qué es lo que más les complica hoy?"*.
- **5. Reglas de Negocio para Proyectos a Medida e Infraestructura (Caso Pollería de Nacho aplicado al Equipo):**
  - **Cobro por Etapas / Seña:** Nunca cobrar el 100% al final. Dividir el proyecto en entregas parciales cada **15-20 días** mostrando un MVP o avance funcional contra pagos porcentuales por etapa.
  - **Cuadro Comparativo de Valor:** Presentar al cliente una comparativa frente a software enlatado o gratuito de internet, resaltando el soporte personalizado, idioma local y adaptación a sus reglas semanales/transferencias.
  - **Desglose de Dominio, Hosting y Privacidad:** Dejar siempre por escrito desde el inicio que el registro de dominio anual y el servidor/hosting son gastos operativos a cargo del cliente, priorizando bases de datos privadas y seguras frente a hojas compartidas gratuitas.
- **6. Acción Comunitaria Local y Networking en Noia (Caso Cáritas / Juan Carlos):**
  - Enfoque 100% constructivo y de reciprocidad: contactar a Juan Carlos (director de Cáritas Noia) ofreciendo disponibilidad de voluntariado en horarios compatibles con el estudio. Durante esa charla presencial e informal, proponer de forma orgánica facilitar la información de horarios (cartel o mensaje de respuesta automática simple en WhatsApp, sin bots complejos) para ayudar a futuros solicitantes y fortalecer la red de contactos de confianza en Noia.



---
## [2026-11-29 14:20] INGESTA DE PROSPECCIÓN SANTIAGO (28/11), ACTUALIZACIÓN CRM (18 LOCALES) Y BACKLOG SEMANA 30 NOV – 04 DIC
- **Departamentos Sincronizados:** Organización General (COO), Marketing & Ventas, Diseño & Producción Física, Ingeniería & Producto.
- **Documento Maestro Archivado:** `docs/departamentos/1_organizacion/informe_prospeccion_santiago_2026-11-28.md`
- **Balance de Campo (Ensanche, 28/11/2026):**
  - Gasto: `8,00 €` · Oportunidades activas: `12` (`CPL = 0,67 €/lead`) · Exclusiones: `6`.
  - **Prioridad 0 (Entrega confirmada Jue 03/12):** **Rojas Chan (Chifa Rojas Chang)** (`Rúa de San Pedro de Mezonzo, 28`, `@rojaschang1`, `613 30 56 86`, `4.0★ / 5 reseñas`, Place ID `ChIJB60DIXP_Lg0RAoVUsyHvBME`) — **20 €** acordados; cubre dos viajes y costes de fabricación entrando en positivo.
  - **Prioridad 1 (Contactos directos Lun 30/11):** **Black Ball** (Fran, WA `681050160`), **Café Bar Diplomático** (Helver, WA `633141933`, ref. Moñi) y **Café Sar** (María, solo Email).
  - **Prioridad 2–4 (Jue 03/12 y Ene 2027):** *Ad gelo Café Lounge* (ventana L-V 16:00), *Cafe Bar Jocar*, *Mi Valle* (alto ticket: carta/pantallas con vídeos y diseño gráfico), *Montoto*, *Milay ~ Café*, *Cafetería Dalia*, *La Cervecería Internacional* (ref. Enrique — salón grande sin visibilidad → Carta QR/Fluxo) y *Restaurante Krystal* (diferido a `2027-01-04`).
- **Sincronización CRM SSOT:** Actualizados 3 leads existentes (`Rojas Chan`, `Black Ball`, `Milay ~ Café`) e insertados 15 nuevos (9 activos + 6 `perdido` en lista de exclusión) en **Supabase Cloud (`public.crm_leads`: 220 filas — 161 Santiago + 59 Noia)**, `src/lib/crm/crm-leads-snapshot.json` y **Google Sheets (`CRM - Santiago, España`)**.
- **Decisiones Registradas:** `DEC-40` (Escalera de Valor 25 €/15 € + MVP Lean con NFC post-plastificado) y `DEC-41` (Playbook de calle 10s + franja 18:00–20:30).
- **Roadmap de Descubrimiento (Benchmark Chelino vs. Jaratusas — Rocío):** Registrados en `registro_ideas_y_decisiones.md` los módulos futuros **«Modo Pantalla Cliente» vía Web con Fotos + QR Reseña al Cobrar** y **Comandero por Voz con IA** (pendientes de validación de demanda con dueños antes de desarrollo).

---
## [2026-11-30 11:20] AUDITORÍA AMAZON.ES (CP 15200 NOIA) PARA NFC NTAG215, SOPORTES MADERA Y VALIDACIÓN ROJAS CHAN
- **Departamentos Sincronizados:** Program Data (Depto 4), Organización General (Depto 1) y Compras/Producción Campo.
- **Verificación de Entregable Rojas Chan:** Validada resolución unificada de `rojas-chan` en `resolveReviewStandTarget('rojas-chan')` hacia `https://search.google.com/local/writereview?placeid=ChIJB60DIXP_Lg0RAoVUsyHvBME` (80 bytes) y lámina lista a 300 DPI (`docs/entregables_clientes/rojas-chan/RojasChan_Expositor_A4_Imprenta_300dpi.png`, 100×150 mm con margen inferior de 17 mm para peana).
- **Auditoría en vivo Amazon.es (CP `15200 Noia`, envío rápido mañana `mar 01/12` si se pide antes de ~15:45h de hoy `30/11`; envío estándar llega tarde el `vie 04/12`):**
  1. **Pegatinas NFC recomendadas:** **SEASJHBAY 60 uds NTAG215 25 mm PET transparente** (`B0H41RZ3KY`, `8,99 €` = `0,15 €/ud`, `4,7★`) por ser ultrafinas (`~24 g` total) para montaje oculto entre láminas tras plastificado en caliente; alternativa blanca opaca PVC `0,9 mm`: **Timeskey 50 uds NTAG215** (`B0CSD5S26G`, `10,95 €`, `4,4★ · 710 reseñas`). Descartadas `B0HMLFSHGJ` (NTAG213 entrega 11–15 dic), `B0H3DTB1HY` (descripción ambigua 504/144 bytes) y `B0C3HMYDRQ` Anti-Metal (`1,20 €/ud` innecesario sobre madera).
  2. **Soportes de madera compatibles:** **sebudion 20 uds ranura 2,5 mm + 40 pads Nanogel** (`B0FPC2L187`, `12,99 €`, `4,6★`) o **Acual 10 uds pino 10,5×3×1,7 cm ranura 3 mm** (`B0H6WHL3G4`, `7,59 €`, `3,9★`).
- **Estado del Backlog (`informe_prospeccion_santiago_2026-11-28.md`):** Producción de diseño Rojas Chan marcada `[x]` y tareas P1 de compras actualizadas con enlaces y plazos para checkout hoy lunes 30/11.
