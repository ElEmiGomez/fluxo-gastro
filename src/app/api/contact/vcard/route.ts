import { NextResponse } from 'next/server'
import { buildFounderVCard } from '@/lib/contact/founder-contact'

export const dynamic = 'force-dynamic'

/**
 * Endpoint nativo .vcf para que iOS Safari abra directamente la ficha
 * "Añadir contacto" sin fallos de Blob download, y Android la importe al instante.
 */
export async function GET() {
  const vcard = buildFounderVCard(false)

  return new NextResponse(vcard, {
    status: 200,
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'inline; filename="Emiliano_Gomez_Fluxo.vcf"',
      'Cache-Control': 'no-store',
    },
  })
}
