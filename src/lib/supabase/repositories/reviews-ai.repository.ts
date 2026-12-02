import { createServerClient } from '@/lib/supabase/server'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import { resolveReviewStandTarget } from '@/lib/reviews/review-stand-resolver'
import { getCRMLeadBySlug } from '@/lib/supabase/repositories/crm.repository'
import { extractPlaceIdFromUrl } from '@/lib/reviews/google-places-sync'
import { normalizeSlug } from '@/lib/slugify'
import {
  BusinessAiProfile,
  BusinessAiProfilePatch,
  GeneratedReviewAnalysis,
  ReviewReputationSummary,
  ReviewResponseRecord,
  ReviewResponseStatus,
  ReviewSource,
} from '@/types/reviews-ai.types'

async function logSystemError(context: string, message: string, details?: unknown) {
  try {
    const supabase = createServerClient()
    if (!supabase) return
    await supabase.from('system_error_logs').insert({
      service: 'reviews_ai',
      error_message: `[${context}] ${message}`,
      context: details ? JSON.stringify(details).slice(0, 2000) : null,
    })
  } catch {
    // Non-blocking error telemetry
  }
}

function getClientOrThrow() {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase no está configurado en el servidor')
  }
  const supabase = createServerClient()
  if (!supabase) {
    throw new Error('No se pudo inicializar el cliente de Supabase')
  }
  return supabase
}

function normalizeProfileRow(row: any): BusinessAiProfile {
  return {
    id: row.id,
    slug: row.slug,
    crm_lead_id: row.crm_lead_id ?? null,
    restaurant_name: row.restaurant_name || row.slug,
    city: row.city || '',
    google_place_id: row.google_place_id ?? null,
    google_review_url: row.google_review_url ?? null,
    brand_tone: row.brand_tone || 'cercano',
    signature_text: row.signature_text || '',
    signature_dishes: Array.isArray(row.signature_dishes) ? row.signature_dishes : [],
    opening_hours_text: row.opening_hours_text || '',
    reservation_policy: row.reservation_policy || '',
    allergen_policy: row.allergen_policy || '',
    pets_terrace_policy: row.pets_terrace_policy || '',
    escalation_phone: row.escalation_phone || '',
    custom_instructions: row.custom_instructions || '',
    auto_reply_positive: Boolean(row.auto_reply_positive),
    google_rating: row.google_rating !== null && row.google_rating !== undefined ? Number(row.google_rating) : null,
    google_reviews_count:
      row.google_reviews_count !== null && row.google_reviews_count !== undefined
        ? Number(row.google_reviews_count)
        : null,
    last_google_sync_at: row.last_google_sync_at ?? null,
    created_at: row.created_at,
    updated_at: row.updated_at,
  }
}

function normalizeReviewRow(row: any): ReviewResponseRecord {
  return {
    id: row.id,
    slug: row.slug,
    profile_id: row.profile_id ?? null,
    external_review_id: row.external_review_id ?? null,
    source: row.source || 'manual',
    reviewer_name: row.reviewer_name || 'Cliente',
    rating: Number(row.rating) || 5,
    review_text: row.review_text || '',
    review_time_text: row.review_time_text ?? null,
    detected_language: row.detected_language || 'es',
    sentiment: row.sentiment || 'positive',
    topic_tags: Array.isArray(row.topic_tags) ? row.topic_tags : [],
    requires_human_attention: Boolean(row.requires_human_attention),
    crisis_note: row.crisis_note ?? null,
    reply_short: row.reply_short || '',
    reply_warm: row.reply_warm || '',
    selected_reply: row.selected_reply || row.reply_warm || row.reply_short || '',
    ai_provider: row.ai_provider || 'local_fallback',
    status: row.status || 'draft',
    responded_at: row.responded_at ?? null,
    created_at: row.created_at,
    updated_at: row.updated_at,
  }
}

/**
 * Obtiene el Cerebro IA del local desde Supabase; si aún no existe,
 * lo inicializa con los datos reales de crm_leads / tenants (SSOT).
 */
export async function getOrBootstrapProfile(rawSlug: string): Promise<BusinessAiProfile> {
  const slug = normalizeSlug(rawSlug) || rawSlug.trim().toLowerCase()
  const supabase = getClientOrThrow()

  const { data: existing, error: selectErr } = await supabase
    .from('business_ai_profiles')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()

  if (selectErr) {
    await logSystemError('getOrBootstrapProfile.select', selectErr.message, { slug })
    throw new Error(`Error leyendo perfil IA: ${selectErr.message}`)
  }

  if (existing) {
    return normalizeProfileRow(existing)
  }

  // Bootstrap real desde CRM / tenant
  const [resolved, crmLead] = await Promise.all([
    resolveReviewStandTarget(slug).catch(() => null),
    getCRMLeadBySlug(slug).catch(() => null),
  ])

  const restaurantName = resolved?.restaurantName || crmLead?.name || slug
  const city = resolved?.city || crmLead?.city || ''
  const googleReviewUrl = resolved?.googleReviewUrl || crmLead?.google_review_url || null
  const placeId =
    crmLead?.google_place_id?.trim() ||
    extractPlaceIdFromUrl(googleReviewUrl) ||
    extractPlaceIdFromUrl(crmLead?.google_profile_url) ||
    null
  const escalationPhone =
    crmLead?.contact_whatsapp || crmLead?.contact_phone || resolved?.whatsappNumber || ''

  const insertPayload = {
    slug,
    crm_lead_id: crmLead?.id ?? null,
    restaurant_name: restaurantName,
    city,
    google_place_id: placeId,
    google_review_url: googleReviewUrl,
    brand_tone: 'cercano',
    signature_text: `El equipo de ${restaurantName}`,
    signature_dishes: [],
    opening_hours_text: '',
    reservation_policy: '',
    allergen_policy: '',
    pets_terrace_policy: '',
    escalation_phone: escalationPhone,
    custom_instructions: '',
    auto_reply_positive: false,
    google_rating: crmLead?.google_rating ?? null,
    google_reviews_count: crmLead?.google_reviews_count ?? null,
  }

  const { data: created, error: insertErr } = await supabase
    .from('business_ai_profiles')
    .upsert(insertPayload, { onConflict: 'slug' })
    .select('*')
    .single()

  if (insertErr || !created) {
    await logSystemError('getOrBootstrapProfile.upsert', insertErr?.message || 'Empty row', { slug })
    throw new Error(`No se pudo inicializar el Cerebro IA en Supabase: ${insertErr?.message}`)
  }

  return normalizeProfileRow(created)
}

export async function updateBusinessAiProfile(
  rawSlug: string,
  patch: BusinessAiProfilePatch & {
    google_rating?: number | null
    google_reviews_count?: number | null
    last_google_sync_at?: string | null
  }
): Promise<BusinessAiProfile> {
  const base = await getOrBootstrapProfile(rawSlug)
  const supabase = getClientOrThrow()

  const updatePayload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  }

  const fields: Array<keyof typeof patch> = [
    'restaurant_name',
    'city',
    'google_place_id',
    'google_review_url',
    'brand_tone',
    'signature_text',
    'signature_dishes',
    'opening_hours_text',
    'reservation_policy',
    'allergen_policy',
    'pets_terrace_policy',
    'escalation_phone',
    'custom_instructions',
    'auto_reply_positive',
    'google_rating',
    'google_reviews_count',
    'last_google_sync_at',
  ]

  for (const key of fields) {
    if (patch[key] !== undefined) {
      updatePayload[key] = patch[key]
    }
  }

  // Si actualizaron google_review_url y no había place_id, extraerlo automáticamente
  if (
    typeof patch.google_review_url === 'string' &&
    !patch.google_place_id &&
    !base.google_place_id
  ) {
    const inferred = extractPlaceIdFromUrl(patch.google_review_url)
    if (inferred) updatePayload.google_place_id = inferred
  }

  const { data, error } = await supabase
    .from('business_ai_profiles')
    .update(updatePayload)
    .eq('id', base.id)
    .select('*')
    .single()

  if (error || !data) {
    await logSystemError('updateBusinessAiProfile', error?.message || 'Empty row', { slug: base.slug })
    throw new Error(`Error guardando el Cerebro IA: ${error?.message}`)
  }

  return normalizeProfileRow(data)
}

export function computeReputationSummary(reviews: ReviewResponseRecord[]): ReviewReputationSummary {
  const totalStored = reviews.length
  const averageStoredRating =
    totalStored > 0
      ? Number((reviews.reduce((sum, r) => sum + r.rating, 0) / totalStored).toFixed(1))
      : null

  let pendingCount = 0
  let publishedCount = 0
  let crisisCount = 0
  const praiseMap = new Map<string, number>()
  const complaintMap = new Map<string, number>()

  for (const r of reviews) {
    if (r.status === 'draft' || r.status === 'approved') pendingCount++
    if (r.status === 'published') publishedCount++
    if (r.requires_human_attention && r.status !== 'published' && r.status !== 'dismissed') {
      crisisCount++
    }
    const bucket = r.rating >= 4 ? praiseMap : complaintMap
    for (const tag of r.topic_tags) {
      bucket.set(tag, (bucket.get(tag) || 0) + 1)
    }
  }

  const sortTags = (m: Map<string, number>) =>
    Array.from(m.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)

  return {
    totalStored,
    averageStoredRating,
    pendingCount,
    publishedCount,
    crisisCount,
    topPraiseTags: sortTags(praiseMap),
    topComplaintTags: sortTags(complaintMap),
  }
}

export async function listReviewsForSlug(rawSlug: string): Promise<{
  reviews: ReviewResponseRecord[]
  summary: ReviewReputationSummary
}> {
  const slug = normalizeSlug(rawSlug) || rawSlug.trim().toLowerCase()
  const supabase = getClientOrThrow()

  const { data, error } = await supabase
    .from('review_responses')
    .select('*')
    .eq('slug', slug)
    .order('created_at', { ascending: false })
    .limit(100)

  if (error) {
    await logSystemError('listReviewsForSlug', error.message, { slug })
    throw new Error(`Error cargando reseñas: ${error.message}`)
  }

  const reviews = (data || []).map(normalizeReviewRow)
  return {
    reviews,
    summary: computeReputationSummary(reviews),
  }
}

export async function getReviewById(id: string): Promise<ReviewResponseRecord | null> {
  const supabase = getClientOrThrow()
  const { data, error } = await supabase
    .from('review_responses')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    await logSystemError('getReviewById', error.message, { id })
    throw new Error(`Error buscando reseña: ${error.message}`)
  }
  return data ? normalizeReviewRow(data) : null
}

export async function findReviewByExternalId(
  slug: string,
  externalReviewId: string
): Promise<ReviewResponseRecord | null> {
  const supabase = getClientOrThrow()
  const { data, error } = await supabase
    .from('review_responses')
    .select('*')
    .eq('slug', slug)
    .eq('external_review_id', externalReviewId)
    .maybeSingle()

  if (error) return null
  return data ? normalizeReviewRow(data) : null
}

export async function createReviewWithAnalysis(params: {
  profile: BusinessAiProfile
  source: ReviewSource
  external_review_id?: string | null
  reviewer_name: string
  rating: number
  review_text: string
  review_time_text?: string | null
  analysis: GeneratedReviewAnalysis
}): Promise<ReviewResponseRecord> {
  const supabase = getClientOrThrow()
  const { profile, analysis } = params

  const rowPayload = {
    slug: profile.slug,
    profile_id: profile.id,
    external_review_id: params.external_review_id ?? null,
    source: params.source,
    reviewer_name: params.reviewer_name.trim() || 'Cliente',
    rating: Math.min(5, Math.max(1, Math.round(params.rating))),
    review_text: params.review_text.trim(),
    review_time_text: params.review_time_text ?? null,
    detected_language: analysis.detected_language,
    sentiment: analysis.sentiment,
    topic_tags: analysis.topic_tags,
    requires_human_attention: analysis.requires_human_attention,
    crisis_note: analysis.crisis_note,
    reply_short: analysis.reply_short,
    reply_warm: analysis.reply_warm,
    selected_reply: analysis.reply_warm || analysis.reply_short,
    ai_provider: analysis.ai_provider,
    status: 'draft' as ReviewResponseStatus,
  }

  const { data, error } = await supabase
    .from('review_responses')
    .insert(rowPayload)
    .select('*')
    .single()

  if (error || !data) {
    await logSystemError('createReviewWithAnalysis', error?.message || 'Empty row', {
      slug: profile.slug,
    })
    throw new Error(`No se pudo guardar la reseña en Supabase: ${error?.message}`)
  }

  return normalizeReviewRow(data)
}

export async function updateReviewAnalysis(
  id: string,
  analysis: GeneratedReviewAnalysis
): Promise<ReviewResponseRecord> {
  const supabase = getClientOrThrow()
  const { data, error } = await supabase
    .from('review_responses')
    .update({
      detected_language: analysis.detected_language,
      sentiment: analysis.sentiment,
      topic_tags: analysis.topic_tags,
      requires_human_attention: analysis.requires_human_attention,
      crisis_note: analysis.crisis_note,
      reply_short: analysis.reply_short,
      reply_warm: analysis.reply_warm,
      selected_reply: analysis.reply_warm || analysis.reply_short,
      ai_provider: analysis.ai_provider,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*')
    .single()

  if (error || !data) {
    await logSystemError('updateReviewAnalysis', error?.message || 'Empty row', { id })
    throw new Error(`No se pudo regenerar la respuesta: ${error?.message}`)
  }
  return normalizeReviewRow(data)
}

export async function patchReviewResponse(
  id: string,
  patch: {
    selected_reply?: string
    status?: ReviewResponseStatus
  }
): Promise<ReviewResponseRecord> {
  const supabase = getClientOrThrow()
  const payload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  }
  if (typeof patch.selected_reply === 'string') {
    payload.selected_reply = patch.selected_reply
  }
  if (patch.status) {
    payload.status = patch.status
    if (patch.status === 'published') {
      payload.responded_at = new Date().toISOString()
    }
  }

  const { data, error } = await supabase
    .from('review_responses')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single()

  if (error || !data) {
    await logSystemError('patchReviewResponse', error?.message || 'Empty row', { id })
    throw new Error(`No se pudo actualizar la reseña: ${error?.message}`)
  }
  return normalizeReviewRow(data)
}

export async function deleteReviewResponse(id: string): Promise<void> {
  const supabase = getClientOrThrow()
  const { error } = await supabase.from('review_responses').delete().eq('id', id)
  if (error) {
    await logSystemError('deleteReviewResponse', error.message, { id })
    throw new Error(`No se pudo eliminar la reseña: ${error.message}`)
  }
}
