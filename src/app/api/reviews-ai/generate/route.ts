import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { verifyReviewsAiAccess } from '@/lib/auth/reviews-ai-auth'
import { generateReviewReplyPack } from '@/lib/ai/review-responder'
import {
  createReviewWithAnalysis,
  getOrBootstrapProfile,
  getReviewById,
  listReviewsForSlug,
  updateReviewAnalysis,
} from '@/lib/supabase/repositories/reviews-ai.repository'

export const dynamic = 'force-dynamic'

const GenerateSchema = z.object({
  slug: z.string().min(1).max(120),
  reviewId: z.string().uuid().optional(),
  reviewer_name: z.string().max(120).optional(),
  rating: z.number().int().min(1).max(5).optional(),
  review_text: z.string().max(4000).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = GenerateSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Datos inválidos para generar respuesta', issues: parsed.error.issues },
        { status: 400 }
      )
    }

    const { slug, reviewId } = parsed.data
    if (!verifyReviewsAiAccess(req, slug)) {
      return NextResponse.json({ success: false, error: 'Acceso no autorizado' }, { status: 401 })
    }

    const profile = await getOrBootstrapProfile(slug)

    // Modo 1: Regenerar respuestas IA sobre una reseña ya guardada
    if (reviewId) {
      const existing = await getReviewById(reviewId)
      if (!existing || existing.slug !== profile.slug) {
        return NextResponse.json({ success: false, error: 'Reseña no encontrada' }, { status: 404 })
      }
      const analysis = await generateReviewReplyPack(profile, {
        reviewer_name: existing.reviewer_name,
        rating: existing.rating,
        review_text: existing.review_text,
      })
      const updated = await updateReviewAnalysis(existing.id, analysis)
      const { reviews, summary } = await listReviewsForSlug(profile.slug)
      return NextResponse.json(
        { success: true, review: updated, reviews, summary },
        { headers: { 'Cache-Control': 'no-store' } }
      )
    }

    // Modo 2: Nueva reseña manual o de demo
    const rating = parsed.data.rating ?? 5
    const reviewerName = parsed.data.reviewer_name?.trim() || 'Cliente'
    const reviewText = parsed.data.review_text?.trim() || ''

    const analysis = await generateReviewReplyPack(profile, {
      reviewer_name: reviewerName,
      rating,
      review_text: reviewText,
    })

    const created = await createReviewWithAnalysis({
      profile,
      source: 'manual',
      reviewer_name: reviewerName,
      rating,
      review_text: reviewText,
      review_time_text: 'Añadida ahora',
      analysis,
    })

    const { reviews, summary } = await listReviewsForSlug(profile.slug)
    return NextResponse.json(
      { success: true, review: created, reviews, summary },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Error generando respuesta IA' },
      { status: 500 }
    )
  }
}
