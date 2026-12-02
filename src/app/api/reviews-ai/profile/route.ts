import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { verifyReviewsAiAccess } from '@/lib/auth/reviews-ai-auth'
import {
  getOrBootstrapProfile,
  updateBusinessAiProfile,
} from '@/lib/supabase/repositories/reviews-ai.repository'

export const dynamic = 'force-dynamic'

const UpdateProfileSchema = z.object({
  slug: z.string().min(1).max(120),
  restaurant_name: z.string().min(1).max(160).optional(),
  city: z.string().max(120).optional(),
  google_place_id: z.string().max(200).nullable().optional(),
  google_review_url: z.string().max(500).nullable().optional(),
  brand_tone: z.enum(['cercano', 'formal', 'gallego', 'familiar', 'moderno']).optional(),
  signature_text: z.string().max(140).optional(),
  signature_dishes: z.array(z.string().max(80)).max(25).optional(),
  opening_hours_text: z.string().max(1000).optional(),
  reservation_policy: z.string().max(600).optional(),
  allergen_policy: z.string().max(600).optional(),
  pets_terrace_policy: z.string().max(400).optional(),
  escalation_phone: z.string().max(60).optional(),
  custom_instructions: z.string().max(1000).optional(),
  auto_reply_positive: z.boolean().optional(),
})

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get('slug')?.trim() || ''
  if (!slug) {
    return NextResponse.json({ success: false, error: 'Falta parámetro slug' }, { status: 400 })
  }

  if (!verifyReviewsAiAccess(req, slug)) {
    return NextResponse.json({ success: false, error: 'Acceso no autorizado' }, { status: 401 })
  }

  try {
    const profile = await getOrBootstrapProfile(slug)
    return NextResponse.json(
      {
        success: true,
        profile,
        capabilities: {
          hasGeminiKey: Boolean(process.env.GEMINI_API_KEY?.trim()),
          hasGoogleMapsKey: Boolean(process.env.GOOGLE_MAPS_API_KEY?.trim()),
        },
      },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Error cargando Cerebro IA' },
      { status: 500 }
    )
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = UpdateProfileSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Datos inválidos en el perfil IA', issues: parsed.error.issues },
        { status: 400 }
      )
    }

    const { slug, ...patch } = parsed.data
    if (!verifyReviewsAiAccess(req, slug)) {
      return NextResponse.json({ success: false, error: 'Acceso no autorizado' }, { status: 401 })
    }

    const profile = await updateBusinessAiProfile(slug, patch)
    return NextResponse.json(
      { success: true, profile },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Error guardando perfil IA' },
      { status: 500 }
    )
  }
}
