import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Emiliano Gómez · Fluxo',
  description:
    'Tarjeta digital de contacto de Emiliano Gómez (Fluxo · Digitalización Gastronómica). Escanea el QR para agendar contacto o escribir por WhatsApp.',
  appleWebApp: {
    capable: true,
    title: 'Emiliano · Fluxo',
    statusBarStyle: 'black-translucent',
  },
}

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return children
}
