import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MiValleTvClient } from '@/components/demo/mi-valle/MiValleTvClient';

export const metadata: Metadata = {
  title: 'Mi Valle Café Bar · Pantalla TV 16:9',
  description:
    'Pantalla promocional horizontal 16:9 en bucle para Mi Valle Café Bar · Comida colombiana en Santiago de Compostela.',
};

export default function MiValleTvPage() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 h-dvh w-screen bg-[#0B0B0D]" />
      }
    >
      <MiValleTvClient />
    </Suspense>
  );
}
