import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { verifyReviewsAiAccess } from '@/lib/auth/reviews-ai-auth'
import { generateReviewReplyPack } from '@/lib/ai/review-responder'
import { extractPlaceIdFromUrl, fetchGooglePlaceReviews } from '@/lib/reviews/google-places-sync'
import {
  createReviewWithAnalysis,
  findReviewByExternalId,
  getOrBootstrapProfile,
  listReviewsForSlug,
  updateBusinessAiProfile,
} from '@/lib/supabase/repositories/reviews-ai.repository'

export const dynamic = 'force-dynamic'

const SyncSchema = z.object({
  slug: z.string().min(1).max(120),
  placeId: z.string().max(200).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = SyncSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: 'Parámetros inválidos' }, { status: 400 })
    }

    const { slug } = parsed.data
    if (!verifyReviewsAiAccess(req, slug)) {
      return NextResponse.json({ success: false, error: 'Acceso no autorizado' }, { status: 401 })
    }

    const profile = await getOrBootstrapProfile(slug)
    const placeId =
      parsed.data.placeId?.trim() ||
      profile.google_place_id?.trim() ||
      extractPlaceIdFromUrl(profile.google_review_url)

    if (!placeId) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Este local no tiene un Google Place ID ni enlace writereview configurado. Añádelo en el Cerebro IA o pega una reseña manual.',
        },
        { status: 400 }
      )
    }

    const googleData = await fetchGooglePlaceReviews(placeId)

    // Actualizar nota, total de reseñas y horarios oficiales en el Cerebro del Local
    const updatedProfile = await updateBusinessAiProfile(slug, {
      google_place_id: placeId,
      google_rating: googleData.rating ?? profile.google_rating,
      google_reviews_count: googleData.userRatingCount ?? profile.google_reviews_count,
      opening_hours_text:
        googleData.openingHoursText && !profile.opening_hours_text
          ? googleData.openingHoursText
          : googleData.openingHoursText || profile.opening_hours_text,
      last_google_sync_at: new Date().toISOString(),
    })

    // Deduplicar reseñas por external_review_id y generar respuestas IA solo para las nuevas
    const newReviewsToProcess = []
    for (const r of googleData.reviews) {
      const existing = await findReviewByExternalId(updatedProfile.slug, r.external_review_id)
      if (!existing) {
        newReviewsToProcess.push(r)
      }
    }

    let importedCount = 0
    const createdResults = await Promise.all(
      newReviewsToProcess.map(async (r) => {
        const analysis = await generateReviewReplyPack(updatedProfile, {
          reviewer_name: r.reviewer_name,
          rating: r.rating,
          review_text: r.review_text,
        })
        return createReviewWithAnalysis({
          profile: updatedProfile,
          source: 'google_places',
          external_review_id: r.external_review_id,
          reviewer_name: r.reviewer_name,
          rating: r.rating,
          review_text: r.review_text,
          review_time_text: r.review_time_text,
          analysis,
        })
      })
    )
    importedCount = createdResults.length

    const { reviews, summary } = await listReviewsForSlug(updatedProfile.slug)

    return NextResponse.json(
      {
        success: true,
        apiUsed: googleData.apiUsed,
        fetchedCount: googleData.reviews.length,
        importedCount,
        skippedDuplicates: googleData.reviews.length - importedCount,
        profile: updatedProfile,
        reviews,
        summary,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Error sincronizando reseñas desde Google Places' },
      { status: 500 }
    )
  }
}
