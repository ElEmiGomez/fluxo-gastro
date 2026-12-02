import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { verifyReviewsAiAccess } from '@/lib/auth/reviews-ai-auth'
import {
  deleteReviewResponse,
  getReviewById,
  listReviewsForSlug,
  patchReviewResponse,
} from '@/lib/supabase/repositories/reviews-ai.repository'

export const dynamic = 'force-dynamic'

const PatchSchema = z.object({
  selected_reply: z.string().max(4000).optional(),
  status: z.enum(['draft', 'approved', 'published', 'dismissed']).optional(),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const existing = await getReviewById(params.id)
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Reseña no encontrada' }, { status: 404 })
    }

    if (!verifyReviewsAiAccess(req, existing.slug)) {
      return NextResponse.json({ success: false, error: 'Acceso no autorizado' }, { status: 401 })
    }

    const body = await req.json()
    const parsed = PatchSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: 'Datos inválidos' }, { status: 400 })
    }

    const updated = await patchReviewResponse(existing.id, parsed.data)
    const { reviews, summary } = await listReviewsForSlug(existing.slug)

    return NextResponse.json(
      { success: true, review: updated, reviews, summary },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Error actualizando reseña' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const existing = await getReviewById(params.id)
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Reseña no encontrada' }, { status: 404 })
    }

    if (!verifyReviewsAiAccess(req, existing.slug)) {
      return NextResponse.json({ success: false, error: 'Acceso no autorizado' }, { status: 401 })
    }

    await deleteReviewResponse(existing.id)
    const { reviews, summary } = await listReviewsForSlug(existing.slug)

    return NextResponse.json(
      { success: true, reviews, summary },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Error eliminando reseña' },
      { status: 500 }
    )
  }
}
