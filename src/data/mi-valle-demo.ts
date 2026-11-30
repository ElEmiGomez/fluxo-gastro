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

export interface MiValleDish {
  id: string;
  name: string;
  category: Exclude<MiValleCategoryId, 'destacados'>;
  featured: boolean;
  /** Canonical filename inside public/images/mi-valle/ */
  imageFile: string;
  priceLabel: string;
  priceUnit?: string;
  priceNote?: string;
  shortDescription: string;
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
  priceUnit?: string;
  imageFile: string;
  showQr: boolean;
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
  logoFile: 'logo-mi-valle.png',
  qrFile: 'qr-carta-mi-valle.png',
  demoBadge: 'Demo interactiva · by Fluxo',
  palette: {
    bg: '#0B0B0D',
    surface: '#141418',
    surfaceElevated: '#1C1C22',
    gold: '#E5B53B',
    goldSoft: '#F6D36B',
    textPrimary: '#FAF7F2',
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

export const MI_VALLE_MENU: MiValleDish[] = [
  {
    id: 'empanadas-colombianas',
    name: 'Empanadas Colombianas',
    category: 'antojitos',
    featured: true,
    imageFile: 'empanadas.jpg',
    priceLabel: '2,00 €',
    priceUnit: '/ ud.',
    shortDescription:
      'Crujiente masa dorada de maíz rellena al estilo tradicional colombiano, servida siempre con nuestro ají casero.',
    badge: 'Estrella de la casa',
    allergens: ['Consultar trazas en barra'],
    motionPreset: 'zoom-in',
  },
  {
    id: 'salchipapas-especiales',
    name: 'Salchipapas Especiales',
    category: 'antojitos',
    featured: true,
    imageFile: 'salchipapas.jpg',
    priceLabel: '5,50 €',
    shortDescription:
      'Patatas fritas, salchichas, tajadas de plátano maduro, salsas de la casa y crujientes papitas fosforito.',
    badge: 'Favorito en barra',
    allergens: ['Huevo', 'Mostaza', 'Lácteos'],
    motionPreset: 'pan-right',
  },
  {
    id: 'platano-maduro-relleno',
    name: 'Plátano Maduro Relleno',
    category: 'antojitos',
    featured: true,
    imageFile: 'platano-relleno.jpg',
    priceLabel: '4,10 €',
    priceNote: 'Ref. Aborrajado con Queso en carta',
    shortDescription:
      'Plátano maduro dulce caramelizado al punto, relleno generoso y lluvia de queso fundido al momento.',
    badge: 'Recién horneado',
    allergens: ['Lácteos'],
    motionPreset: 'drift-up',
  },
  {
    id: 'desayuno-colombiano',
    name: 'Desayuno Colombiano',
    category: 'platos-desayunos',
    featured: true,
    imageFile: 'desayuno-colombiano.jpg',
    priceLabel: 'Desde 1,50 €',
    priceNote: 'Café 1,50 € · Pandebono 1,50 € · Chocolate con queso 4,50 €',
    shortDescription:
      'Arepas recién asadas, huevos pericos o chorizo colombiano, queso fresco y chocolate caliente al estilo de casa.',
    badge: 'Mañanas Mi Valle',
    allergens: ['Huevo', 'Lácteos'],
    motionPreset: 'zoom-in',
  },
  {
    id: 'papas-rellenas-antojitos',
    name: 'Papas Rellenas y Antojitos',
    category: 'antojitos',
    featured: false,
    imageFile: 'papas-rellenas-bebidas.jpg',
    priceLabel: '2,30 €',
    priceUnit: '/ ud.',
    shortDescription:
      'Papas rellenas doradas y crujientes con ají casero, ideales para picar con una Pony Malta o Postobón bien fría.',
    allergens: ['Gluten', 'Huevo'],
    motionPreset: 'pan-right',
  },
  {
    id: 'chicharron-patacones',
    name: 'Chicharrón con Patacones',
    category: 'antojitos',
    featured: false,
    imageFile: 'chicharron-patacones.jpg',
    priceLabel: 'Precio en barra',
    shortDescription:
      'Chicharrón crujiente hecho al momento acompañado de patacones verdes dorados y toque de limón fresco.',
    allergens: ['Sin alérgenos declarados'],
    motionPreset: 'drift-up',
  },
  {
    id: 'sobrebarriga-salsa-criolla',
    name: 'Sobrebarriga en Salsa Criolla',
    category: 'platos-desayunos',
    featured: false,
    imageFile: 'sobrebarriga.jpg',
    priceLabel: 'Precio en barra',
    shortDescription:
      'Carne jugosa guisada a fuego lento con salsa criolla, arroz blanco, papa guisada, plátano maduro y aguacate.',
    allergens: ['Sin alérgenos declarados'],
    motionPreset: 'zoom-in',
  },
  {
    id: 'mojarra-frita-frijoles',
    name: 'Mojarra Frita con Frijoles',
    category: 'platos-desayunos',
    featured: false,
    imageFile: 'mojarra-frita.jpg',
    priceLabel: 'Precio en barra',
    shortDescription:
      'Pescado entero dorado y crujiente acompañado de arroz, patacones, ensalada fresca y cazuela de frijoles caseros.',
    allergens: ['Pescado'],
    motionPreset: 'pan-right',
  },
  {
    id: 'jugos-naturales',
    name: 'Jugos Naturales en Leche o Agua',
    category: 'bebidas',
    featured: false,
    imageFile: 'jugo-natural.jpg',
    priceLabel: 'Precio en barra',
    priceNote: 'Mora · Lulo · Maracuyá · Guanábana · Fresa · Mango',
    shortDescription:
      'Batidos de fruta tropical colombiana preparados al instante, bien fríos en leche cremosa o agua natural.',
    allergens: ['Lácteos (opcional)'],
    motionPreset: 'drift-up',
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
