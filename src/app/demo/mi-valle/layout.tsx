import type { Metadata, Viewport } from 'next';
import '@/components/demo/mi-valle/mi-valle-motion.css';

export const metadata: Metadata = {
  title: 'Mi Valle Café Bar · Carta en Movimiento',
  description:
    'Carta digital interactiva en movimiento y pantalla promocional de Mi Valle Café Bar · Comida colombiana a tu paladar en Santiago de Compostela.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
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
  themeColor: '#0B0B0D',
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
    <div className="min-h-dvh bg-[#0B0B0D] text-[#FAF7F2] selection:bg-[#E5B53B] selection:text-[#0B0B0D]">
      {children}
    </div>
  );
}
