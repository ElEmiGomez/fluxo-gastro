# 🗺️ ORGANIZACIÓN GENERAL — ROADMAP & TABLERO DE CONTROL
> **Departamento:** Organización General  
> **Rol:** Chief Operating Officer (COO) & Coordinación General  
> **Chat Asociado:** [`1dcc3fea-fde9-44f8-bb24-e0e2afd26f22`](conversation://1dcc3fea-fde9-44f8-bb24-e0e2afd26f22)  
> **Última Actualización:** 04 de Diciembre de 2026

---

## 🧭 Las 5 Fases de Despliegue Cronológico

```mermaid
flowchart TD
    F1["✅ Fase 1: Validación Local & Túnel (100% COMPLETADA)"]
    F1 --> F2["🚀 Fase 2: Piloto Noia & Nube 24/7 (EN EJECUCIÓN ACTIVA: Vercel + GitHub + Supabase)"]
    F2 --> F3["⏳ Fase 3: Consolidación Barbanza (Hito 1.000€ MRR)"]
    F3 --> F4["⏳ Fase 4: Desembarco Santiago de Compostela"]
    F4 --> F5["⏳ Fase 5: Expansión Regional & Nacional"]
    
    style F1 fill:#166534,stroke:#22c55e,stroke-width:2px,color:#ffffff
    style F2 fill:#1d4ed8,stroke:#3b82f6,stroke-width:3px,color:#ffffff
    style F3 fill:#334155,stroke:#64748b,stroke-width:1px,color:#94a3b8
    style F4 fill:#334155,stroke:#64748b,stroke-width:1px,color:#94a3b8
    style F5 fill:#334155,stroke:#64748b,stroke-width:1px,color:#94a3b8
```

---

## ☀️ Tablero Diario de Tareas (Standup de Estabilidad & Calidad — 04/10/2026)
> **Directiva Ejecutiva de la Startup:** Prioridad operativa absoluta: **Fixear Fluxo en su totalidad**. Toda expansión comercial o nuevas funcionalidades quedan en segundo plano hasta certificar estabilidad punta a punta, eliminación de fallos silenciosos y tolerancia cero a datos ficticios en memoria.  
> 🔔 **RECORDATORIO PENDIENTE EN VERCEL:** En Vercel (`Project Settings -> Environment Variables`), actualizar la variable `LEAD_NOTIFICATION_EMAIL` a `contactofluxosystem@gmail.com` para que los leads de la landing page en producción lleguen a la cuenta nueva.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ 🌅 DESPACHO TÉCNICO DIARIO — PRIORIDAD ABSOLUTA (04/10/2026)            │
│    Objetivo General: Fixear Fluxo en su Totalidad & Cero Datos Fantasma │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ 🏛️ 1. ORGANIZACIÓN GENERAL (COO / Coordinación General)                 │
│  ├─ [x] Registro DEC-25: Erradicación Total de Eventos Ficticios        │
│  ├─ [x] Registro DEC-26: Refactorización Modular SOLID (Fluxo 1.2)       │
│  ├─ [x] Sincronización de acuerdos técnicos Guillermo F. Gómez & Nacho   │
│  ├─ [x] Actualización de prioridades: Standby en Menú del Día y Ventas │
│  └─ [x] Adopción de metodología Spec-Driven Development & Git Branching │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ 📈 2. MARKETING & VENTAS (Captación & Go-to-Market)                     │
│  ├─ [x] Plantilla Carta Fija A4 completada y aprobada (PDF 386 KB)      │
│  ├─ [x] Resumen ejecutivo de 2 páginas validado                         │
│  ├─ [⏳ EN CURSO] Prospección activa Cliente #1 en Noia (Piloto 14 Días) │
│  └─ [⏳ EN CURSO] Preparación de pitch de cierre e Informe Día 14       │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ 🎨 3. DISEÑO DE MARCA & UI/UX (Identidad & Ergonomía Visual)            │
│  ├─ [x] Modal de error de red con opción clara de reintento para cliente│
│  ├─ [x] Isotipo invertido oficial de Fluxo en documentos PDF            │
│  ├─ [x] Notificación persistente en mesa de servicio pedido (Punto 8)   │
│  └─ [⏳ EN CURSO] Kit Físico Piloto: Artes finales de peanas QR A5,     │
│       chuleta adhesiva de barra y cartas impresas para el local real    │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ ⚙️ 4. INGENIERÍA & PRODUCTO — [PROGRAM DATA] (Desarrollo & Software)    │
│  ├─ [x] Hitos Fundacionales Consolidados (v1.0 & v1.2 completados)         │
│  ├─ [x] Tarea 1: Lógica Compleja de Mozo y Cocina consolidada              │
│  ├─ [📋 Tarea 2] Hacer Vídeo de Landing Page                              │
│  │     (Guion, captura del flujo de terraza/cocina y maquetación web)      │
│  ├─ [x] Tarea 3: Accionar Plan de Marketing y Validación en Campo          │
│  │     (Salida a calle con Carta QR, prospección y feedback de Fluxo)     │
│  ├─ [x] Tarea 4: Hacer Carta QR para Jaratusas                            │
│  │     • Modalidad: Carta Fija Digital informativa (sin pedidos ni comandas)│
│  │     • Fuente de datos: Extracción directa de listado del TPV            │
│  │     • Branding: Identidad visual lista (logo/colores para kit físico)   │
│  ├─ [x] Tarea 5: Creador de Motion Graphics Fluxo (Remotion)               │
│  │     (Generación programática de vídeo, audio Haas, 60fps @ 120 BPM)     │
│  ├─ [x] Tarea 6: Pulido y Parametrización de Páginas Web Locales           │
│  │     (Arquitectura dinámica /web/[slug], branding, reservas y dominios)  │
│  ├─ [x] Tarea 7: Expositor Físico NFC+QR de Reseñas Google (Print Studio)  │
│  │     (Frente y reverso explicativo, corte 10x15/PVC, PNG 300 DPI y PDF)  │
│  ├─ [x] Tarea 8: CRM Prospección 220 Locales, Escalera Comercial & Sheets  │
│  │     (Noia + Santiago, Tarjeta Reseñas 25€ entrada, Supabase y Sheets)   │
│  ├─ [x] Tarea 9: Demo Comercial Interactiva + TV 16:9 (Mi Valle Café Bar)  │
│  │     • [x] Entregable A (/demo/mi-valle): Carta QR vídeo sin saltos      │
│  │     • [x] Entregable B (/demo/mi-valle/tv): TV 16:9 Broadcast Opción A  │
│  │     • [x] Respaldo offline MP4 Remotion v4 (TV 16:9 y Carta QR 9:16)    │
│  ├─ [x] Tarea 10: Seguimiento a Helver (Diplomático)                       │
│  │     (Logo vectorial + boceto enviados; diferido por vacaciones a 04/27) │
│  ├─ [x] Tarea 11: Imprimir y entregar expositor Rojas Chan (03/12)         │
│  │     (1ª VENTA CERRADA Y COBRADA: 20 € único · COGS ~4,40 € · 78% mg)   │
│  ├─ [x] Tarea 12: Demo Mi Valle + Contacto natural La Taquilla (Fran)      │
│  │     (Mi Valle stand-by positivo; La Taquilla/Black Ball en seguimiento) │
│  ├─ [x] Reseñas IA + Cerebro del Local & Tarjeta Digital (/contacto)       │
│  │     (Gemini live en Vercel + pase vCard offline sin NFC en producción)  │
│  ├─ [📋 Tarea 13] Seguimiento post-jornada Santiago 03/12 [Vie 04/12+]     │
│  │     (Cortesía Rojas Chan · Suave Mi Valle · Café pendiente La Taquilla) │
│  │                                                                         │
│  ├─ 📌 FASE 1: CIERRE DEL BLOQUE COMERCIAL Y PLATAFORMA                    │
│  │  ├─ [x] Tarea 4: Smoke Test y Validación en Local (Pruebas de Flujo)    │
│  │  │     • Flujo completo /activar/[slug] (21% IVA, bloqueo pago manual,  │
│  │  │       selector de día 1 a 5)                                         │
│  │  │     • Render /web/[slug] a 60 fps (desktop/móvil 390x844, neblinas   │
│  │  │       y fluidez de <canvas> por scroll)                              │
│  │  │     • Descarga CRM a 300 DPI de lámina física /demo y tarjeta 9:16   │
│  │  └─ [x] Tarea 5: Enrutamiento Multi-Dominio (Middleware Next.js)        │
│  │        • Reescritura transparente de dominios propios por restaurante   │
│  │          (ej. casamardavila.es -> /web/casa-mar-da-vila y /carta)       │
│  │                                                                         │
│  └─ 🚀 FASE 2: SPRINT OPERATIVO (SALA, COCINA Y ONBOARDING)                │
│     ├─ [x] Tarea 6: Onboarding «Llave en Mano» con Visión IA               │
│     │     • POST /api/onboarding/parse-menu: digitalización de foto/PDF     │
│     │       con visión multimodal, validación Zod de 14 alérgenos UE y     │
│     │       auto-aprovisionamiento en Supabase < 30s con QRs               │
│     ├─ [x] Tarea 7: Comandero Móvil Offline-First & División de Cuentas    │
│     │     • Motor SyncQueue (IndexedDB + optimista) para terrazas, traslado│
│     │       y fusión de mesas en 2 toques, división proporcional/táctil    │
│     │       y liberación de QR con saldo 0,00 €                            │
│     ├─ [x] Tarea 8: Monitor KDS Manos Libres por Hardware                  │
│     │     • Cola FIFO (espacio/pedal USB), buffer undo 10s (Ctrl+Z), voz   │
│     │       push-to-talk («Oído/Listo mesa X») y filtro acústico selectivo │
│     └─ [x] Tarea 9: Motor de Upselling Reactivo en Carta QR                │
│           • Cadena (Principal -> Bebida -> Entrante -> Postre) con filtro  │
│             de alérgenos/stock, modificadores rápidos y carrusel de café   │
│             y postre contextual a los 22-25 min de servicio                │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ 🧠 5. LEARNING & INTELLIGENCE (Memoria Operativa & Buenas Prácticas)    │
│  ├─ [x] Metodología Spec-Driven: Asumir rol de arquitecto frente a IA   │
│  ├─ [x] Protocolo de depuración SQL: CAST a varchar en campos UUID      │
│  └─ [x] Uso de ramas independientes (git branch) para aislar desarrollo │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🌳 Cuadro Vertical: Organigrama y Mapa Temático Interdepartamental

```mermaid
graph TD
    DIR["👑 DIRECCIÓN GENERAL & COO<br/><b>Chief Operating Officer</b><br/><i>Estrategia Global, Priorización & Roadmap</i>"]
    
    DIR --> D1["🏛️ DEPARTAMENTO 1: ORGANIZACIÓN GENERAL<br/><b>Coordinación, Gobernanza & Control</b>"]
    D1 --> T1["📋 <b>Temas Clave de Organización:</b><br/>1.1 🧭 Hoja de Ruta de 5 Fases de Despliegue<br/>1.2 📜 Registro de Decisiones Operativas (DEC-01 a DEC-15)<br/>1.3 🔄 Libro de Sincronización Interdepartamental<br/>1.4 📊 Control de Cuellos de Botella y Priorización"]
    
    T1 --> D2["📈 DEPARTAMENTO 2: MARKETING & VENTAS<br/><b>Go-to-Market, Pricing & Prospección B2B</b>"]
    D2 --> T2["💼 <b>Temas Clave de Marketing & Ventas:</b><br/>2.1 💰 Matriz de Precios (39€ / 69€ / 99€ / 139€)<br/>2.2 🎯 ICP: Terrazas (10-40 mesas) y Alta Rotación<br/>2.3 🚶 Metodología 60-15-10 (Objetivo: 1.000€ MRR)<br/>2.4 🧮 Calculadora de ROI (+1.000€/mes por rotación extra)<br/>2.5 📄 One-Pager Comercial y Argumentario Anti-Objeciones"]
    
    T2 --> D3["🎨 DEPARTAMENTO 3: DISEÑO DE MARCA & UI<br/><b>Identidad, Design System & Ergonomía UX</b>"]
    D3 --> T3["🎨 <b>Temas Clave de Diseño & UI:</b><br/>3.1 🏷️ Identidad de Marca Global 'Fluxo'<br/>3.2 🎨 Design System, Tokens de Color y Tipografía<br/>3.3 📱 Ergonomía PWA para Móvil de Sala (<3 clics)<br/>3.4 🖥️ KDS Industrial de Cocina (>70px, táctil para grasa)"]
    
    T3 --> D4["⚙️ DEPARTAMENTO 4: INGENIERÍA & PRODUCTO<br/><b>Arquitectura, Seguridad, Integración & QA</b>"]
    D4 --> T4["⚡ <b>Temas Clave de Ingeniería:</b><br/>4.1 🏗️ Next.js 14 App Router + Supabase Cloud<br/>4.2 🛡️ Filtro Mozo Gatekeeper ('pending_validation')<br/>4.3 🔒 Seguridad RLS SSR, Idempotencia SQL y bcrypt<br/>4.4 🖨️ Soporte Tiqueteras Térmicas ESC/POS<br/>4.5 ⭐ Google Review Booster & SEO Semántico"]
    
    T4 --> D5["🧠 DEPARTAMENTO 5: LEARNING & INTELLIGENCE<br/><b>Memoria Operativa, Auditoría Competitiva & IA</b>"]
    D5 --> T5["📚 <b>Temas Clave de Learning:</b><br/>5.1 🔬 Análisis de Competidores (Qamarero / QR Payments S.L.)<br/>5.2 🤖 Patrones Agénticos y Disciplina en Antigravity<br/>5.3 📖 Gestión del Conocimiento Interdepartamental<br/>5.4 🛡️ Guías de Mitigación de Fricción Técnica"]

    style DIR fill:#0f172a,stroke:#334155,stroke-width:2px,color:#ffffff
    style D1 fill:#0f766e,stroke:#115e59,stroke-width:2px,color:#ffffff
    style T1 fill:#f0fdfa,stroke:#0f766e,stroke-width:1px,color:#0f172a
    style D2 fill:#b45309,stroke:#92400e,stroke-width:2px,color:#ffffff
    style T2 fill:#fffbeb,stroke:#b45309,stroke-width:1px,color:#0f172a
    style D3 fill:#7e22ce,stroke:#6b21a8,stroke-width:2px,color:#ffffff
    style T3 fill:#faf5ff,stroke:#7e22ce,stroke-width:1px,color:#0f172a
    style D4 fill:#1d4ed8,stroke:#1e40af,stroke-width:2px,color:#ffffff
    style T4 fill:#eff6ff,stroke:#1d4ed8,stroke-width:1px,color:#0f172a
    style D5 fill:#047857,stroke:#065f46,stroke-width:2px,color:#ffffff
    style T5 fill:#ecfdf5,stroke:#047857,stroke-width:1px,color:#0f172a
```

### 📦 Cuadro de Flujo Jerárquico Vertical

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ 👑 DIRECCIÓN GENERAL & COO (Chief Operating Officer)                    │
│    Coordinación Interdepartamental, Estrategia & Roadmap                │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ 🏛️ DEPARTAMENTO 1: ORGANIZACIÓN GENERAL                                 │
│  ├─ 🧭 1.1 Hoja de Ruta (5 Fases Cronológicas hacia Hostelería)         │
│  ├─ 📋 1.2 Registro de Decisiones y Acuerdos (DEC-01 a DEC-09)         │
│  ├─ 🔄 1.3 Libro Diario de Sincronización Interdepartamental           │
│  └─ 📊 1.4 Gobierno de Prioridades y Resolución de Bloqueos             │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ 📈 DEPARTAMENTO 2: MARKETING & VENTAS                                   │
│  ├─ 💰 2.1 Matriz de Precios B2B (39€ Carta / 69€ Sala / 99€ Full / 139€ Suite)
│  ├─ 🎯 2.2 Perfil de Cliente Ideal (ICP): Terrazas y Bares de Alta Rotación
│  ├─ 🚶 2.3 Prospección 60-15-10 en Horas Valle (Objetivo: 1.000€ MRR)   │
│  ├─ 🧮 2.4 Calculadora de ROI Hostelero (+1.000€/mes por Rotación Extra)│
│  └─ 📄 2.5 Inteligencia Competitiva vs. Qamarero y Kit de Ventas        │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ 🎨 DEPARTAMENTO 3: DISEÑO DE MARCA & UI/UX                              │
│  ├─ 🏷️ 3.1 Identidad Unificada de Marca: 'Fluxo — Sistema Gastronómico' │
│  ├─ 🎨 3.2 Design System Oficial, Tokens de Color y Tipografía          │
│  ├─ 📱 3.3 Ergonomía de Sala PWA (Fricción Cero, <3 toques para pedir)  │
│  ├─ 🖥️ 3.4 Pantalla KDS Táctil Industrial (>70px, apta para grasa)      │
│  └─ ⭐ 3.5 Especificación Visual del Google Review Booster (+1 Toque)   │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ ⚙️ DEPARTAMENTO 4: INGENIERÍA & PRODUCTO                                │
│  ├─ 🏗️ 4.1 Arquitectura Next.js 14 App Router + Supabase Cloud         │
│  ├─ 🛡️ 4.2 Filtro Mozo Gatekeeper Antifraude (pending_validation)       │
│  ├─ 🔒 4.3 Seguridad RLS SSR, Idempotencia SQL y Hash bcrypt            │
│  ├─ 🖨️ 4.4 Integración con Tiqueteras Térmicas de Papel ESC/POS        │
│  └─ 🌐 4.5 SEO Semántico Gastronómico (Schema.org/Restaurant + Menu)    │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│ 🧠 DEPARTAMENTO 5: LEARNING & INTELLIGENCE                              │
│  ├─ 🔬 5.1 Desglose y Desarme de Competidores (Qamarero / QR Payments)  │
│  ├─ 🤖 5.2 Estándares Agénticos y Control de Calidad en Antigravity     │
│  ├─ 📖 5.3 Gestión del Conocimiento Interdepartamental y Sincronización │
│  └─ 🛡️ 5.4 Manual de Buenas Prácticas de Ingeniería y Arquitectura     │
└─────────────────────────────────────────────────────────────────────────┘
```



---

### 📍 Fase 1: Validación Local y Túnel
* **Estado:** 🟢 **ACTIVA / EN EJECUCIÓN (Hitos Técnicos 100% Superados)**
* **Entorno:** Next.js local (puerto 3000) + Cloudflare Quick Tunnel / ngrok.
* **Objetivos Clave:**
  - [x] Certificar flujo integral E2E: Cliente (Carta QR) ➔ Mozo Gatekeeper (`pending_validation`) ➔ Cocina KDS industrial (`confirmed`) ➔ Entrega (`delivered`).
  - [x] Validación de latencia en demo transatlántica en vivo (España - Argentina).
  - [x] Blindaje de seguridad y concurrencia (14/14 tests QA superados, RLS con cookies, transacciones sin TOCTOU, hash bcrypt).
  - [x] Fidelización digital zero-fricción: saldo retenido (escrow), retroactividad de puntos post-servicio y Google Review Booster.
  - [x] **Ajuste Operativo Sala/Barra:** Refinar la estación de bebidas y tareas de mozo para optimizar el despacho independiente en barra/sala sin cargar fogones (implementado con entrega optimista directa en comandero).
  - [x] **Ajuste Operativo Cocina en Tiempos:** Secuenciación por turnos (1º Entradas, 2º Principales bloqueados en espera y Postres marchados post-principales).
  - [ ] Recoger feedback operativo final del simulacro de sala antes de congelar build para producción en la nube.

---

### 📍 Fase 2: Piloto Noia (Primeros 1-3 Locales)
* **Estado:** 🟡 **EN PREPARACIÓN INMEDIATA**
* **Objetivos Clave:**
  - Migración y despliegue a infraestructura de nube 24/7 (Vercel Production + Supabase Cloud).
  - Prospección de campo en Noia a pie de calle en horas valle (17:00 a 19:30) con el manual de ventas y calculadora ROI.
  - Digitalización personalizada de la carta del primer restaurante adoptante (fotos, precios, alérgenos) y entrega de peanas QR 3M.
  - Turno piloto acompañado en 4-5 mesas de terraza (Plan Sala o Plan Full). Cierre de los primeros 69€ - 99€ MRR.

---

### 📍 Fase 3: Barbanza (Consolidación Comarcal)
* **Estado:** ⏳ **PLANIFICADO**
* **Ámbito Geográfico:** Ribeira, Boiro, Rianxo, Porto do Son, A Pobra do Caramiñal.
* **Objetivos Clave:**
  - Aplicar la regla comercial de prospección **60 ➔ 15 ➔ 10** (60 visitas, 15 pruebas, 10 clientes de pago).
  - Alcanzar el hito de los **1.000 € de MRR mensual recurrente** (~10-11 locales con ARPU de 93,50€).
  - Implementar feedback de campo: optimización de tiqueteras térmicas de papel ESC/POS y atajos de mozo ("plato agotado").

---

### 📍 Fase 4: Santiago de Compostela (Escalado Urbano)
* **Estado:** 🟢 **EN EJECUCIÓN ACTIVA — Prospección de Campo Ensanche (Inicio 28/11/2026)**
* **Ámbito Geográfico:** Ensanche (activo) y Zona Vieja / San Pedro de Santiago de Compostela.
* **Hitos de Campo Reales (28/11/2026 y 03/12/2026):**
  - [x] **Jornada 1 (28/11 — Ensanche):** `8,00 €` invertidos → **12 oportunidades calificadas (`CPL 0,67 €`)**, 1 entrega confirmada (**Rojas Chan**, 20 €), 3 decisores directos (*La Taquilla / Black Ball*, *Diplomático*, *Café Sar*) y 6 descartes registrados en Supabase Cloud (`220` leads totales: `161` Santiago + `59` Noia).
  - [x] **Jornada 2 (03/12 — Primera Venta Real):** **Rojas Chan** entregado, instalado y cobrado (**`20,00 €` pago único**, COGS `~4,40 €`, ganancia bruta `~15,60 €`, **margen bruto `78,0 %`**; *break-even* traslado `15,00–15,60 €` en 1 ud / costo hundido con viaje de básquet). Demo presencial positiva de Carta QR + Modo TV en vídeo en **Mi Valle Café Bar Colombiano** (stand-by / quedaron en llamar). Contacto natural en **La Taquilla (Black Ball)** con la pareja del dueño y **Fran** (*«el de la tarjeta de Google»*). Networking orgánico en Santiago (perfil financiero/inversiones en IG). Validada estrategia de *anclaje visual + downsell a 20 €* (`DEC-43`).
  - [x] Sincronización completa en Supabase Cloud, `crm-leads-snapshot.json` y Google Sheets (`CRM - Santiago, España`): **`1` Ganado**, `1` En negociación, `10` Contactados, `6` Perdidos, `202` Por visitar.
  - [x] Archivo maestro y backlog semanal integrados en `docs/departamentos/1_organizacion/informe_prospeccion_santiago_2026-11-28.md`.

#### 🎯 Sprint Semanal Activo (30 Nov – 04 Dic 2026 · Organización General)
* **Bloque A — Lunes 30/11 a Miércoles 02/12 (Producción, CRM & Producto):**
  - [x] **[P0]** Logo oficial (`@rojaschang1`), enlace Google Reviews (`ChIJB60DIXP_Lg0RAoVUsyHvBME`), diseño Solo QR, impresión/plastificado y soporte de madera de **Rojas Chan** completados.
  - [x] **[P0]** Seguimiento a **Helver — Café Bar Diplomático (`633141933`)**: logos vectoriales y boceto enviados; diferido por cierre vacacional (`18/01–08/03/2027`) para retomar el `01/04/2027`.
  - [x] **[P1]** Demo **Menú con vídeos + Modo TV 16:9** (*Mi Valle*) + **Tarjeta de Contacto Digital (`/contacto`)** + **Reseñas IA** desplegados en producción.
  - [ ] **[P1]** Retomar contacto con **María — Café Sar** (`maria.cafesar@gmail.com`) si aplica en próxima ronda.
* **Bloque B — Jueves 03/12 (Ejecución Presencial Santiago — Completada):**
  - [x] **[P0]** Entrega, instalación y cobro (**`20,00 €`**) en **Rojas Chan** (`San Pedro de Mezonzo, 28`) — **1er cliente de pago**.
  - [x] **[P1]** Demo presencial de Carta QR y Modo TV en vídeo en **Mi Valle** (`Frei Rosendo Salvado, 6`) — recepción muy positiva, quedaron en llamar.
  - [x] **[P1]** Contacto presencial en **La Taquilla (Black Ball)** (`Fernando III o Santo, 14`) con pareja del dueño y vínculo natural con **Fran** + networking financiero orgánico.
* **Bloque C — Próximas Acciones de Seguimiento (Desde 04/12):**
  - [ ] **[P0]** Enviar **mensaje corto de cortesía a Rojas Chan** por no haber podido volver a tomar algo antes del partido.
  - [ ] **[P1 | ~08/12]** **Seguimiento suave a Mi Valle** (`WhatsApp`, `@mivallecafebar` o pasada corta) si no contactan primero.
  - [ ] **[P1 | Próxima visita Santiago]** Pasar por **La Taquilla (Black Ball)** a abonar el café pendiente y saludar a **Fran** sin presionar (dejar que él retome el tema).
  - [ ] **[P2]** Imputar costo exacto de traslados del 03/12 para consolidar balance neto real y retomar paradas pendientes (*Ad gelo* 16:00, *La Cervecería Internacional*, *Jocar*, *Montoto*).
* **Bloque D — Producto Fluxo y Diferido:**
  - [ ] **[P3]** Roadmap de Descubrimiento (validar con dueños antes de programar): *Modo Pantalla Cliente Web con Fotos + QR Reseña al Cobrar* y *Comandero por Voz IA*.
  - [ ] **[P3 | 04/01/2027]** Retomar **Restaurante Krystal** (`Praza Roxa, 4`).
  - [ ] **[P3 | 01/04/2027]** Retomar **Café Bar Diplomático** (Helver, post-vacaciones).
* **Objetivos de Escalado:**
  - Penetración en hostelería de alta densidad turística y rotación intensiva.
  - Alianzas estratégicas con distribuidores técnicos locales de TPV ("Instalamos Fluxo sin tocar tu TPV actual").
  - Hito financiero: 25 a 60 locales activos (**2.375 € a 5.610 € MRR**).

---

### 📍 Fase 5: Expansión Regional y Nacional
* **Estado:** ⏳ **PLANIFICADO A LARGO PLAZO**
* **Objetivos Clave:**
  - Despliegue masivo del **Plan Suite 360° (139€/mes)** con Chatbot de Reservas por WhatsApp sin comisiones y auditoría de tiempos de pase.
  - Adquisición multiciudad en Galicia (A Coruña, Vigo, Pontevedra, Ourense, Lugo) y resto de España.
  - Escala a más de 120 locales activos (**>11.000 € MRR**).
