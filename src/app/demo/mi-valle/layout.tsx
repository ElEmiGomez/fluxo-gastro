import type { Metadata, Viewport } from 'next';
import '@/components/demo/mi-valle/mi-valle-motion.css';

export const metadata: Metadata = {
  title: 'Mi Valle Café Bar · Carta en Movimiento',
  description:
    'Carta digital interactiva con Historias por categoría y pantalla promocional de Mi Valle Café Bar · Comida colombiana a tu paladar en Santiago de Compostela.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Mi Valle Café Bar',
  },
  openGraph: {
    title: 'Mi Valle Café Bar · Carta en Movimiento',
    description:
      'Empanadas colombianas, salchipapas especiales, desayunos y jugos naturales en carta digital interactiva.',
    type: 'website',
    locale: 'es_ES',
  },
};

export const viewport: Viewport = {
  themeColor: '#FAF9F6',
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function MiValleDemoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-dvh bg-[#FAF9F6] text-[#141210] selection:bg-[#E5B53B]/40 selection:text-[#141210]">
      {children}
    </div>
  );
}
