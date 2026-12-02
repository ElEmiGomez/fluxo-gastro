import { NextRequest, NextResponse } from 'next/server'
import { verifyReviewsAiAccess } from '@/lib/auth/reviews-ai-auth'
import { listReviewsForSlug } from '@/lib/supabase/repositories/reviews-ai.repository'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get('slug')?.trim() || ''
  if (!slug) {
    return NextResponse.json({ success: false, error: 'Falta parámetro slug' }, { status: 400 })
  }

  if (!verifyReviewsAiAccess(req, slug)) {
    return NextResponse.json({ success: false, error: 'Acceso no autorizado' }, { status: 401 })
  }

  try {
    const { reviews, summary } = await listReviewsForSlug(slug)
    return NextResponse.json(
      { success: true, reviews, summary },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Error listando reseñas' },
      { status: 500 }
    )
  }
}
