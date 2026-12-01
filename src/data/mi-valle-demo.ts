/**
 * Single Source of Truth for the Mi Valle Café Bar Commercial Demo.
 * Pure TypeScript only (NO Next.js imports, NO browser globals, NO Tailwind utility classes)
 * so both Next.js App Router (/demo/mi-valle, /demo/mi-valle/tv) and Remotion v4 compositions
 * can import it via relative or alias paths cleanly.
 */

export type MiValleCategoryId = 'destacados' | 'antojitos' | 'platos-desayunos' | 'bebidas';

export type MiValleMotionPreset = 'zoom-in' | 'pan-right' | 'drift-up';

export interface MiValleCategory {
  id: MiValleCategoryId;
  label: string;
}

export interface MiValleGoogleReview {
  author: string;
  rating: number;
  quote: string;
  context: string;
  isDishSpecific: boolean;
}

export interface MiValleDishMedia {
  videoUrl: string;
  /** Square/editorial photo for category tiles & menu board thumbnails */
  posterUrl: string;
  /** Exact 720x1280 (9:16) frame-0 JPEG extracted from videoUrl for zero-jump video poster */
  videoPosterUrl: string;
  aspectRatio: '16/9' | '9/16' | '4/5' | '1/1';
  focalPoint?: string;
}

export interface MiValleDish {
  id: string;
  name: string;
  category: Exclude<MiValleCategoryId, 'destacados'>;
  /** Legacy compatibility flag for Remotion compositions */
  featured: boolean;
  /** Strict editorial curation: max 3 dishes across entire catalog */
  isFeatured: boolean;
  /** Canonical filename inside public/images/mi-valle/ (legacy Remotion compat) */
  imageFile: string;
  /** Canonical filename inside public/videos/mi-valle/ (9:16 muted MP4) */
  videoFile?: string;
  /** Canonical typed media descriptor for QR + TV playback */
  media: MiValleDishMedia;
  /** Verified numeric price in EUR, or null when unpublished (never render price block when null) */
  price: number | null;
  /** Optional prefix such as 'Desde' for multi-option items */
  pricePrefix?: string | null;
  /** Optional unit label such as '/ ud.' */
  unitLabel: string | null;
  /** Legacy formatted price string preserved for Remotion compatibility */
  priceLabel: string;
  /** Legacy unit label preserved for Remotion compatibility */
  priceUnit?: string;
  /** Optional customer-facing dish option breakdown (never internal references) */
  priceNote?: string;
  /** Internal cataloging notes — STRICTLY NEVER rendered in QR or TV UI */
  internalNotes?: string;
  /** Single crisp appetizing line (<= 85 chars) for 16:9 TV without truncation */
  tvDescription: string;
  shortDescription: string;
  ingredients: string[];
  badge?: string;
  /** Explicit allergens list; empty array [] when none declared */
  allergens: string[];
  motionPreset: MiValleMotionPreset;
  googleReview?: MiValleGoogleReview;
}

export interface MiValleStoryHighlight {
  id: MiValleCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
  coverImageFile: string;
}

export interface MiValleCategoryTile {
  id: string;
  label: string;
  subtitle: string;
  coverImageFile: string;
  motionPreset: MiValleMotionPreset;
  dishIds: string[];
}

export interface MiValleTvSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  priceHighlight?: string;
  priceUnit?: string;
  imageFile: string;
  showQr: boolean;
}

export interface MiValleTvRailItem {
  name: string;
  price: string;
  detail?: string;
  badge?: string;
}

export interface MiValleTvBoard {
  id: string;
  boardTag: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  priceHighlight?: string;
  priceUnit?: string;
  imageFile: string;
  showQr: boolean;
  railTitle?: string;
  railSubtitle?: string;
  railItems?: MiValleTvRailItem[];
}

export interface MiValleTvProductCard {
  name: string;
  price: string;
  priceUnit?: string;
  detail: string;
  imageFile: string;
  recommended?: boolean;
}

export interface MiValleTvPromo {
  tag: string;
  headline: string;
  subline: string;
  editableNote: string;
}

export interface MiValleTvShowcaseScreen {
  id: string;
  categoryTitle: string;
  categorySubtitle: string;
  previewImageFile: string;
  previewDishName: string;
  showQrFullScreen: boolean;
  hero?: {
    name: string;
    subtitle: string;
    price: string;
    priceUnit?: string;
    imageFile: string;
    recommendedLabel: string;
  };
  products?: MiValleTvProductCard[];
  promo?: MiValleTvPromo;
}

export interface MiValleTvStoryCategory {
  id: string;
  title: string;
  subtitle: string;
  dishIds: string[];
  recommendedDishIds: string[];
  promo: MiValleTvPromo;
}

/**
 * Formats a verified EUR numeric price into Spanish typography ("2,00 €", "Desde 1,50 €").
 * Returns null whenever price is null/non-finite so UI can cleanly omit price blocks.
 */
export function formatMiVallePrice(
  price: number | null,
  pricePrefix?: string | null
): string | null {
  if (price === null || !Number.isFinite(price)) {
    return null;
  }
  const formatted = `${price.toFixed(2).replace('.', ',')} €`;
  const trimmedPrefix = pricePrefix?.trim();
  return trimmedPrefix ? `${trimmedPrefix} ${formatted}` : formatted;
}

export const MI_VALLE_DEMO_URL = 'https://fluxo-gastro.vercel.app/demo/mi-valle';

export const MI_VALLE_BRAND = {
  name: 'Mi Valle Café Bar',
  shortName: 'Mi Valle',
  tagline: 'Comida colombiana a tu paladar',
  city: 'Santiago de Compostela',
  address: 'Rúa de Frei Rosendo Salvado, 6 · Santiago de Compostela',
  phone: '606 598 921',
  instagramHandle: '@mivallecafebar',
  hours: 'Jue–Mar 11:30–22:30 · Mié cerrado',
  googleRating: '4,9',
  googleReviewsCount: 40,
  logoFile: 'logo-mi-valle.png',
  qrFile: 'qr-carta-mi-valle.png',
  demoBadge: 'Demo interactiva · by Fluxo',
  palette: {
    bg: '#0B0B0D',
    lightBg: '#FAF9F6',
    surface: '#141418',
    surfaceElevated: '#1C1C22',
    gold: '#E5B53B',
    goldDark: '#B47B09',
    goldSoft: '#F6D36B',
    textPrimary: '#FAF7F2',
    textDark: '#141210',
    textSecondary: '#B5AEA6',
    tricolorYellow: '#FFD200',
    tricolorBlue: '#0038A8',
    tricolorRed: '#CE1126',
    emerald: '#10B981',
  },
} as const;

export const MI_VALLE_CATEGORIES: MiValleCategory[] = [
  { id: 'destacados', label: 'Destacados' },
  { id: 'antojitos', label: 'Antojitos' },
  { id: 'platos-desayunos', label: 'Platos y Desayunos' },
  { id: 'bebidas', label: 'Bebidas' },
];

export const MI_VALLE_STORY_HIGHLIGHTS: MiValleStoryHighlight[] = [
  {
    id: 'destacados',
    label: 'Estrella',
    shortLabel: 'Estrella',
    tagline: 'Los favoritos de Mi Valle',
    coverImageFile: 'empanadas.jpg',
  },
  {
    id: 'antojitos',
    label: 'Antojitos',
    shortLabel: 'Antojitos',
    tagline: 'Recién hechos para picar en barra',
    coverImageFile: 'salchipapas.jpg',
  },
  {
    id: 'platos-desayunos',
    label: 'Platos y Desayunos',
    shortLabel: 'Platos',
    tagline: 'Recetas caseras colombianas del día',
    coverImageFile: 'desayuno-colombiano.jpg',
  },
  {
    id: 'bebidas',
    label: 'Bebidas',
    shortLabel: 'Bebidas',
    tagline: 'Jugos tropicales y refrescos colombianos',
    coverImageFile: 'jugo-natural.jpg',
  },
];

export const MI_VALLE_CATEGORY_TILES: MiValleCategoryTile[] = [
  {
    id: 'estrella',
    label: 'Estrella de la Casa',
    subtitle: 'Los más pedidos',
    coverImageFile: 'empanadas.jpg',
    motionPreset: 'zoom-in',
    dishIds: [
      'empanadas-colombianas',
      'salchipapas-especiales',
      'platano-maduro-relleno',
    ],
  },
  {
    id: 'desayunos',
    label: 'Desayunos',
    subtitle: 'Arepas, café y chocolate',
    coverImageFile: 'desayuno-colombiano.jpg',
    motionPreset: 'pan-right',
    dishIds: ['desayuno-colombiano'],
  },
  {
    id: 'antojitos',
    label: 'Antojitos',
    subtitle: 'Empanadas y rellenos',
    coverImageFile: 'platano-relleno.jpg',
    motionPreset: 'drift-up',
    dishIds: [
      'empanadas-colombianas',
      'platano-maduro-relleno',
      'papas-rellenas-antojitos',
    ],
  },
  {
    id: 'picoteo',
    label: 'Para Compartir',
    subtitle: 'Salchipapas y chicharrón',
    coverImageFile: 'salchipapas.jpg',
    motionPreset: 'zoom-in',
    dishIds: ['salchipapas-especiales', 'chicharron-patacones'],
  },
  {
    id: 'almuerzos',
    label: 'Almuerzos',
    subtitle: 'Cocina colombiana casera',
    coverImageFile: 'sobrebarriga.jpg',
    motionPreset: 'pan-right',
    dishIds: ['sobrebarriga-salsa-criolla', 'mojarra-frita-frijoles'],
  },
  {
    id: 'bebidas',
    label: 'Jugos y Bebidas',
    subtitle: 'Fruta tropical y Colombia',
    coverImageFile: 'jugo-natural.jpg',
    motionPreset: 'drift-up',
    dishIds: ['jugos-naturales'],
  },
];

export const MI_VALLE_MENU: MiValleDish[] = [
  {
    id: 'empanadas-colombianas',
    name: 'Empanadas Colombianas',
    category: 'antojitos',
    featured: true,
    isFeatured: true,
    imageFile: 'empanadas.jpg',
    videoFile: 'empanadas.mp4?v=2',
    media: {
      videoUrl: '/videos/mi-valle/empanadas.mp4?v=2',
      posterUrl: '/images/mi-valle/empanadas.jpg',
      videoPosterUrl: '/images/mi-valle/video-posters/empanadas.jpg',
      aspectRatio: '9/16',
      focalPoint: 'center',
    },
    price: 2.0,
    pricePrefix: null,
    unitLabel: '/ ud.',
    priceLabel: '2,00 €',
    priceUnit: '/ ud.',
    tvDescription:
      'Masa crujiente de maíz dorado servida siempre con nuestro ají casero.',
    shortDescription:
      'Crujiente masa dorada de maíz rellena al estilo tradicional colombiano, servida siempre con nuestro ají casero.',
    ingredients: [
      'Masa de maíz amarillo',
      'Relleno tradicional guisado',
      'Ají casero recién picado',
    ],
    badge: 'Estrella de la casa',
    allergens: [],
    motionPreset: 'zoom-in',
    googleReview: {
      author: 'Jenny Q.',
      rating: 5,
      quote:
        'Ni qué decir del jugo de lulo en leche, las empanadas y el pandebono. Ya tengo lugar favorito en Santiago.',
      context: 'Reseña real en Google · 5/5',
      isDishSpecific: true,
    },
  },
  {
    id: 'salchipapas-especiales',
    name: 'Salchipapas Especiales',
    category: 'antojitos',
    featured: true,
    isFeatured: true,
    imageFile: 'salchipapas.jpg',
    videoFile: 'salchipapas.mp4',
    media: {
      videoUrl: '/videos/mi-valle/salchipapas.mp4',
      posterUrl: '/images/mi-valle/salchipapas.jpg',
      videoPosterUrl: '/images/mi-valle/video-posters/salchipapas.jpg',
      aspectRatio: '9/16',
      focalPoint: 'center',
    },
    price: 5.5,
    pricePrefix: null,
    unitLabel: null,
    priceLabel: '5,50 €',
    tvDescription:
      'Patatas fritas, salchichas, plátano maduro, salsas caseras y fosforito.',
    shortDescription:
      'Patatas fritas, salchichas, tajadas de plátano maduro, salsas de la casa y crujientes papitas fosforito.',
    ingredients: [
      'Patatas fritas',
      'Salchichas troceadas',
      'Plátano maduro',
      'Salsas de la casa',
      'Papitas fosforito',
    ],
    badge: 'Favorito en barra',
    allergens: ['Huevo', 'Mostaza', 'Lácteos'],
    motionPreset: 'pan-right',
    googleReview: {
      author: 'Cliente verificado',
      rating: 5,
      quote:
        'Fenomenal. Unos aperitivos de muy buena calidad y preparación. De lo mejor en Santiago. Para repetir.',
      context: 'Opinión verificada del local · 4,9★',
      isDishSpecific: false,
    },
  },
  {
    id: 'platano-maduro-relleno',
    name: 'Plátano Maduro Relleno',
    category: 'antojitos',
    featured: true,
    isFeatured: false,
    imageFile: 'platano-relleno.jpg',
    videoFile: 'platano-relleno.mp4',
    media: {
      videoUrl: '/videos/mi-valle/platano-relleno.mp4',
      posterUrl: '/images/mi-valle/platano-relleno.jpg',
      videoPosterUrl: '/images/mi-valle/video-posters/platano-relleno.jpg',
      aspectRatio: '9/16',
      focalPoint: 'center',
    },
    price: 4.1,
    pricePrefix: null,
    unitLabel: null,
    priceLabel: '4,10 €',
    internalNotes: 'Ref. Aborrajado con Queso en carta',
    tvDescription:
      'Plátano maduro caramelizado con relleno jugoso y queso fundido al instante.',
    shortDescription:
      'Plátano maduro dulce caramelizado al punto, relleno generoso y lluvia de queso fundido al momento.',
    ingredients: [
      'Plátano macho maduro',
      'Carne desmechada jugosa',
      'Queso rallado fundido',
    ],
    badge: 'Recién horneado',
    allergens: ['Lácteos'],
    motionPreset: 'drift-up',
    googleReview: {
      author: 'Jose M.',
      rating: 5,
      quote: 'Lo recomiendo, excelente atención y muy buena comida colombiana.',
      context: 'Opinión verificada del local · 4,9★',
      isDishSpecific: false,
    },
  },
  {
    id: 'desayuno-colombiano',
    name: 'Desayuno Colombiano',
    category: 'platos-desayunos',
    featured: true,
    isFeatured: true,
    imageFile: 'desayuno-colombiano.jpg',
    videoFile: 'desayuno-colombiano.mp4',
    media: {
      videoUrl: '/videos/mi-valle/desayuno-colombiano.mp4',
      posterUrl: '/images/mi-valle/desayuno-colombiano.jpg',
      videoPosterUrl: '/images/mi-valle/video-posters/desayuno-colombiano.jpg',
      aspectRatio: '9/16',
      focalPoint: 'center',
    },
    price: 1.5,
    pricePrefix: 'Desde',
    unitLabel: null,
    priceLabel: 'Desde 1,50 €',
    priceNote: 'Café 1,50 € · Pandebono 1,50 € · Chocolate con queso 4,50 €',
    tvDescription:
      'Arepas recién asadas, huevos pericos o chorizo, queso fresco y chocolate.',
    shortDescription:
      'Arepas recién asadas, huevos pericos o chorizo colombiano, queso fresco y chocolate caliente al estilo de casa.',
    ingredients: [
      'Arepa de maíz asada',
      'Huevos pericos o chorizo',
      'Queso fresco',
      'Chocolate caliente o café',
    ],
    badge: 'Mañanas Mi Valle',
    allergens: ['Huevo', 'Lácteos'],
    motionPreset: 'zoom-in',
    googleReview: {
      author: 'Filipe D.',
      rating: 5,
      quote:
        '¡Top! Recomiendo para desayunar. Comida 5/5, servicio 5/5 y ambiente 5/5.',
      context: 'Reseña real en Google · Desayuno',
      isDishSpecific: true,
    },
  },
  {
    id: 'papas-rellenas-antojitos',
    name: 'Papas Rellenas y Antojitos',
    category: 'antojitos',
    featured: false,
    isFeatured: false,
    imageFile: 'papas-rellenas-bebidas.jpg',
    videoFile: 'papas-rellenas.mp4',
    media: {
      videoUrl: '/videos/mi-valle/papas-rellenas.mp4',
      posterUrl: '/images/mi-valle/papas-rellenas-bebidas.jpg',
      videoPosterUrl: '/images/mi-valle/video-posters/papas-rellenas.jpg',
      aspectRatio: '9/16',
      focalPoint: 'center',
    },
    price: 2.3,
    pricePrefix: null,
    unitLabel: '/ ud.',
    priceLabel: '2,30 €',
    priceUnit: '/ ud.',
    tvDescription:
      'Papas rellenas doradas y crujientes servidas con nuestro ají casero.',
    shortDescription:
      'Papas rellenas doradas y crujientes con ají casero, ideales para picar con una Pony Malta o Postobón bien fría.',
    ingredients: [
      'Puré de patata especiado',
      'Relleno tradicional',
      'Rebozado crujiente dorado',
      'Ají casero',
    ],
    allergens: ['Gluten', 'Huevo'],
    motionPreset: 'pan-right',
    googleReview: {
      author: 'Cliente verificado',
      rating: 5,
      quote:
        'Excelente calidad y preparación en todos los aperitivos. Atención muy esmerada.',
      context: 'Opinión verificada del local · 4,9★',
      isDishSpecific: false,
    },
  },
  {
    id: 'chicharron-patacones',
    name: 'Chicharrón con Patacones',
    category: 'antojitos',
    featured: false,
    isFeatured: false,
    imageFile: 'chicharron-patacones.jpg',
    videoFile: 'chicharron-patacones.mp4',
    media: {
      videoUrl: '/videos/mi-valle/chicharron-patacones.mp4',
      posterUrl: '/images/mi-valle/chicharron-patacones.jpg',
      videoPosterUrl: '/images/mi-valle/video-posters/chicharron-patacones.jpg',
      aspectRatio: '9/16',
      focalPoint: 'center',
    },
    price: null,
    pricePrefix: null,
    unitLabel: null,
    priceLabel: 'Precio en barra',
    tvDescription:
      'Chicharrón crujiente hecho al momento con patacones verdes y limón fresco.',
    shortDescription:
      'Chicharrón crujiente hecho al momento acompañado de patacones verdes dorados y toque de limón fresco.',
    ingredients: [
      'Panceta de cerdo crujiente',
      'Patacones de plátano verde',
      'Limón fresco',
    ],
    allergens: [],
    motionPreset: 'drift-up',
    googleReview: {
      author: 'Jenny Q.',
      rating: 5,
      quote:
        'Estaba todo riquísimo y encima me pusieron chicharrón, riquísimo.',
      context: 'Reseña real en Google · 5/5',
      isDishSpecific: true,
    },
  },
  {
    id: 'sobrebarriga-salsa-criolla',
    name: 'Sobrebarriga en Salsa Criolla',
    category: 'platos-desayunos',
    featured: false,
    isFeatured: false,
    imageFile: 'sobrebarriga.jpg',
    videoFile: 'sobrebarriga.mp4',
    media: {
      videoUrl: '/videos/mi-valle/sobrebarriga.mp4',
      posterUrl: '/images/mi-valle/sobrebarriga.jpg',
      videoPosterUrl: '/images/mi-valle/video-posters/sobrebarriga.jpg',
      aspectRatio: '9/16',
      focalPoint: 'center',
    },
    price: null,
    pricePrefix: null,
    unitLabel: null,
    priceLabel: 'Precio en barra',
    tvDescription:
      'Carne guisada a fuego lento en salsa criolla con arroz, plátano y aguacate.',
    shortDescription:
      'Carne jugosa guisada a fuego lento con salsa criolla, arroz blanco, papa guisada, plátano maduro y aguacate.',
    ingredients: [
      'Sobrebarriga guisada',
      'Salsa criolla casera',
      'Arroz blanco',
      'Plátano maduro',
      'Aguacate',
    ],
    allergens: [],
    motionPreset: 'zoom-in',
    googleReview: {
      author: 'Megan L.',
      rating: 5,
      quote:
        'Personal súper amable y comida casera excelente, porciones generosas.',
      context: 'Opinión verificada del local · 4,9★',
      isDishSpecific: false,
    },
  },
  {
    id: 'mojarra-frita-frijoles',
    name: 'Mojarra Frita con Frijoles',
    category: 'platos-desayunos',
    featured: false,
    isFeatured: false,
    imageFile: 'mojarra-frita.jpg',
    videoFile: 'mojarra-frita.mp4',
    media: {
      videoUrl: '/videos/mi-valle/mojarra-frita.mp4',
      posterUrl: '/images/mi-valle/mojarra-frita.jpg',
      videoPosterUrl: '/images/mi-valle/video-posters/mojarra-frita.jpg',
      aspectRatio: '9/16',
      focalPoint: 'center',
    },
    price: null,
    pricePrefix: null,
    unitLabel: null,
    priceLabel: 'Precio en barra',
    tvDescription:
      'Mojarra entera dorada y crujiente con frijoles caseros, arroz y patacones.',
    shortDescription:
      'Pescado entero dorado y crujiente acompañado de arroz, patacones, ensalada fresca y cazuela de frijoles caseros.',
    ingredients: [
      'Mojarra entera frita',
      'Cazuela de frijoles caseros',
      'Arroz blanco',
      'Patacones',
      'Ensalada criolla',
    ],
    allergens: ['Pescado'],
    motionPreset: 'pan-right',
    googleReview: {
      author: 'Jenny Q.',
      rating: 5,
      quote:
        'Comí frijoles que me recordaron a los de mi abuela, estaba todo riquísimo.',
      context: 'Reseña real en Google · 5/5',
      isDishSpecific: true,
    },
  },
  {
    id: 'jugos-naturales',
    name: 'Jugos Naturales en Leche o Agua',
    category: 'bebidas',
    featured: false,
    isFeatured: false,
    imageFile: 'jugo-natural.jpg',
    videoFile: 'jugo-natural.mp4',
    media: {
      videoUrl: '/videos/mi-valle/jugo-natural.mp4',
      posterUrl: '/images/mi-valle/jugo-natural.jpg',
      videoPosterUrl: '/images/mi-valle/video-posters/jugo-natural.jpg',
      aspectRatio: '9/16',
      focalPoint: 'center',
    },
    price: null,
    pricePrefix: null,
    unitLabel: null,
    priceLabel: 'Precio en barra',
    priceNote: 'Mora · Lulo · Maracuyá · Guanábana · Fresa · Mango',
    tvDescription:
      'Fruta tropical batida al instante en leche cremosa o agua bien fría.',
    shortDescription:
      'Batidos de fruta tropical colombiana preparados al instante, bien fríos en leche cremosa o agua natural.',
    ingredients: [
      'Pulpa natural de fruta tropical',
      'A elegir: en leche o en agua fría',
      'Hielo recién batido',
    ],
    allergens: ['Lácteos (opcional)'],
    motionPreset: 'drift-up',
    googleReview: {
      author: 'Jenny Q.',
      rating: 5,
      quote:
        'Ni qué decir del jugo de lulo en leche, espectacular. Mi lugar favorito en Santiago.',
      context: 'Reseña real en Google · 5/5',
      isDishSpecific: true,
    },
  },
];

export const MI_VALLE_TV_SLIDES: MiValleTvSlide[] = [
  {
    id: 'slide-empanadas',
    eyebrow: 'ESPECIALIDAD DE LA CASA',
    headline: 'Empanadas Colombianas',
    subtitle: 'Crujientes, recién hechas y con ají casero',
    priceHighlight: '2,00 €',
    priceUnit: '/ ud.',
    imageFile: 'empanadas.jpg',
    showQr: false,
  },
  {
    id: 'slide-salchipapas',
    eyebrow: 'FAVORITO EN BARRA',
    headline: 'Salchipapas Especiales',
    subtitle: 'Plátano maduro, salsas de la casa y papitas fosforito',
    priceHighlight: '5,50 €',
    imageFile: 'salchipapas.jpg',
    showQr: false,
  },
  {
    id: 'slide-qr',
    eyebrow: 'MI VALLE CAFÉ BAR · SANTIAGO',
    headline: 'Escanea nuestra carta en movimiento',
    subtitle: 'Desayunos · Antojitos · Platos del día · Jugos naturales',
    imageFile: 'desayuno-colombiano.jpg',
    showQr: true,
  },
];

export const MI_VALLE_TV_BOARDS: MiValleTvBoard[] = [
  {
    id: 'board-antojitos',
    boardTag: 'ANTOJITOS RECIÉN HECHOS',
    eyebrow: 'ESPECIALIDAD DE LA CASA',
    headline: 'Empanadas Colombianas',
    subtitle: 'Crujientes de maíz amarillo con nuestro ají casero',
    priceHighlight: '2,00 €',
    priceUnit: '/ ud.',
    imageFile: 'empanadas.jpg',
    showQr: false,
    railTitle: 'EN BARRA HOY',
    railSubtitle: 'Pídelos solos o para compartir · IVA incluido',
    railItems: [
      {
        name: 'Salchipapas Especiales',
        price: '5,50 €',
        detail: 'Plátano maduro, salsas y fosforito',
        badge: 'TOP',
      },
      {
        name: 'Aborrajado con Queso',
        price: '4,10 €',
        detail: 'Plátano maduro dulce con queso fundido',
      },
      {
        name: 'Papas Rellenas',
        price: '2,30 €',
        detail: 'Por unidad · con ají casero',
      },
      {
        name: 'Dedos de Queso',
        price: '1,20 €',
        detail: 'Por unidad · crujientes al instante',
      },
    ],
  },
  {
    id: 'board-salchipapas-desayunos',
    boardTag: 'FAVORITOS Y DESAYUNOS',
    eyebrow: 'EL FAVORITO EN BARRA',
    headline: 'Salchipapas Especiales',
    subtitle: 'Patatas, salchichas, plátano maduro, salsas y fosforito',
    priceHighlight: '5,50 €',
    imageFile: 'salchipapas.jpg',
    showQr: false,
    railTitle: 'DESAYUNOS Y CAFÉ',
    railSubtitle: 'Desde primera hora · Sabor colombiano',
    railItems: [
      {
        name: 'Café Solo o con Leche',
        price: '1,50 €',
        detail: 'Café doble 1,70 € · Capuccino 2,50 €',
      },
      {
        name: 'Pandebono o Buñuelo',
        price: '1,50 €',
        detail: 'Por unidad · recién horneado',
        badge: 'CASERO',
      },
      {
        name: 'Chocolate con Queso',
        price: '4,50 €',
        detail: 'O Agua Panela con Queso 4,50 €',
      },
      {
        name: 'Zumo de Naranja Natural',
        price: '1,80 €',
        detail: 'Pequeño · Grande 4,20 €',
      },
    ],
  },
  {
    id: 'board-qr',
    boardTag: 'CARTA DIGITAL EN MOVIMIENTO',
    eyebrow: 'MI VALLE CAFÉ BAR · SANTIAGO',
    headline: 'Escanea nuestra carta en movimiento',
    subtitle:
      'Mira todos los platos en vídeo, ingredientes y opiniones reales desde tu móvil',
    imageFile: 'desayuno-colombiano.jpg',
    showQr: true,
  },
];

export const MI_VALLE_TV_SHOWCASE_SCREENS: MiValleTvShowcaseScreen[] = [
  {
    id: 'tv-antojitos',
    categoryTitle: 'Antojitos',
    categorySubtitle: 'Recién hechos al momento',
    previewImageFile: 'empanadas.jpg',
    previewDishName: 'Empanadas Colombianas',
    showQrFullScreen: false,
    hero: {
      name: 'Empanadas Colombianas',
      subtitle: 'Crujiente masa de maíz amarillo servida con nuestro ají casero',
      price: '2,00 €',
      priceUnit: '/ ud.',
      imageFile: 'empanadas.jpg',
      recommendedLabel: 'RECOMENDADO',
    },
    products: [
      {
        name: 'Salchipapas Especiales',
        price: '5,50 €',
        detail: 'Plátano maduro, salsas de la casa y fosforito',
        imageFile: 'salchipapas.jpg',
        recommended: true,
      },
      {
        name: 'Plátano Maduro Relleno',
        price: '4,10 €',
        detail: 'Carne desmechada y lluvia de queso fundido',
        imageFile: 'platano-relleno.jpg',
      },
      {
        name: 'Papas Rellenas',
        price: '2,30 €',
        priceUnit: '/ ud.',
        detail: 'Doradas al punto · Dedos de queso 1,20 €',
        imageFile: 'papas-rellenas-bebidas.jpg',
      },
    ],
    promo: {
      tag: 'PROMO 2x1',
      headline: '2x1 en Jugos Naturales · Tardes en barra',
      subline: 'Mora, lulo, maracuyá, guanábana, fresa o mango',
      editableNote: 'Promo editable en 1 clic',
    },
  },
  {
    id: 'tv-compartir-almuerzos',
    categoryTitle: 'Para Compartir y Almuerzos',
    categorySubtitle: 'Cocina colombiana casera',
    previewImageFile: 'salchipapas.jpg',
    previewDishName: 'Salchipapas y Chicharrón',
    showQrFullScreen: false,
    hero: {
      name: 'Salchipapas Especiales',
      subtitle:
        'Patatas, salchichas, plátano maduro, salsas caseras y papitas fosforito',
      price: '5,50 €',
      imageFile: 'salchipapas.jpg',
      recommendedLabel: 'RECOMENDADO',
    },
    products: [
      {
        name: 'Chicharrón con Patacones',
        price: '',
        detail: 'Crujiente al momento con plátano verde y limón',
        imageFile: 'chicharron-patacones.jpg',
      },
      {
        name: 'Sobrebarriga en Salsa Criolla',
        price: '',
        detail: 'Arroz blanco, papa guisada, plátano y aguacate',
        imageFile: 'sobrebarriga.jpg',
      },
      {
        name: 'Mojarra Frita con Frijoles',
        price: '',
        detail: 'Pescado entero crujiente, patacones y frijoles',
        imageFile: 'mojarra-frita.jpg',
      },
    ],
    promo: {
      tag: 'EVENTOS',
      headline: 'Celebra tu cumpleaños o reunión en Mi Valle',
      subline: 'Pregunta en barra o reserva por WhatsApp · 606 598 921',
      editableNote: 'Aviso editable en 1 clic',
    },
  },
  {
    id: 'tv-desayunos-bebidas',
    categoryTitle: 'Desayunos y Bebidas',
    categorySubtitle: 'Desde primera hora',
    previewImageFile: 'desayuno-colombiano.jpg',
    previewDishName: 'Desayuno Colombiano',
    showQrFullScreen: false,
    hero: {
      name: 'Desayuno Colombiano',
      subtitle:
        'Arepas asadas, huevos pericos o chorizo, queso fresco y chocolate caliente',
      price: 'Desde 1,50 €',
      imageFile: 'desayuno-colombiano.jpg',
      recommendedLabel: 'RECOMENDADO',
    },
    products: [
      {
        name: 'Jugos Naturales en Leche o Agua',
        price: '',
        detail: 'Mora · Lulo · Maracuyá · Guanábana · Mango',
        imageFile: 'jugo-natural.jpg',
      },
      {
        name: 'Café, Pandebono y Buñuelos',
        price: '1,50 €',
        priceUnit: '/ ud.',
        detail: 'Café 1,50 € · Chocolate con queso 4,50 €',
        imageFile: 'empanadas.jpg',
      },
      {
        name: 'Zumo de Naranja Natural',
        price: '1,80 €',
        detail: 'Recién exprimido · Grande 4,20 €',
        imageFile: 'papas-rellenas-bebidas.jpg',
      },
    ],
    promo: {
      tag: 'COMBO MAÑANA',
      headline: 'Empieza el día: Café recién molido + Pandebono',
      subline: 'Chocolate con queso 4,50 € · Agua panela con queso 4,50 €',
      editableNote: 'Promo editable en 1 clic',
    },
  },
  {
    id: 'tv-carta-qr',
    categoryTitle: 'Carta Digital QR',
    categorySubtitle: 'Todos los platos en tu móvil',
    previewImageFile: 'platano-relleno.jpg',
    previewDishName: 'Escanea la Carta QR',
    showQrFullScreen: true,
  },
];

/**
 * 4 clean zero-duplicate categories for TV 16:9 Broadcast mode (no QR, no repeat dishes).
 * Uses the exact same 9 AI-enhanced dishes from MI_VALLE_MENU.
 */
export const MI_VALLE_TV_STORY_CATEGORIES: MiValleTvStoryCategory[] = [
  {
    id: 'tv-cat-antojitos',
    title: 'Antojitos',
    subtitle: 'Crujientes y recién hechos en barra',
    dishIds: [
      'empanadas-colombianas',
      'platano-maduro-relleno',
      'papas-rellenas-antojitos',
    ],
    recommendedDishIds: ['empanadas-colombianas'],
    promo: {
      tag: 'PROMO 2x1',
      headline: '2x1 en Jugos Naturales · Tardes en barra',
      subline: 'Mora, lulo, maracuyá, guanábana, fresa o mango',
      editableNote: 'Promo editable en 1 clic',
    },
  },
  {
    id: 'tv-cat-compartir',
    title: 'Para Compartir',
    subtitle: 'Raciones generosas al estilo colombiano',
    dishIds: ['salchipapas-especiales', 'chicharron-patacones'],
    recommendedDishIds: ['salchipapas-especiales'],
    promo: {
      tag: 'EVENTOS',
      headline: 'Celebra tu cumpleaños o reunión en Mi Valle',
      subline: 'Pregunta en barra o reserva por WhatsApp · 606 598 921',
      editableNote: 'Aviso editable en 1 clic',
    },
  },
  {
    id: 'tv-cat-desayunos-almuerzos',
    title: 'Desayunos y Almuerzos',
    subtitle: 'Cocina casera colombiana todo el día',
    dishIds: [
      'desayuno-colombiano',
      'sobrebarriga-salsa-criolla',
      'mojarra-frita-frijoles',
    ],
    recommendedDishIds: ['desayuno-colombiano'],
    promo: {
      tag: 'COMBO MAÑANA',
      headline: 'Café recién molido + Pandebono recién horneado',
      subline: 'Chocolate con queso 4,50 € · Agua panela con queso 4,50 €',
      editableNote: 'Promo editable en 1 clic',
    },
  },
  {
    id: 'tv-cat-bebidas',
    title: 'Jugos y Bebidas',
    subtitle: 'Fruta tropical batida al instante',
    dishIds: ['jugos-naturales'],
    recommendedDishIds: [],
    promo: {
      tag: 'PROMO 2x1',
      headline: '2x1 en Jugos Naturales · En leche o en agua fría',
      subline: 'Mora · Lulo · Maracuyá · Guanábana · Fresa · Mango',
      editableNote: 'Promo editable en 1 clic',
    },
  },
];
