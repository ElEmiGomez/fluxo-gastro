export type BrandTone = 'cercano' | 'formal' | 'gallego' | 'familiar' | 'moderno'

export type AiChannel = 'reviews' | 'whatsapp' | 'voice'

export type ReviewSource = 'google_places' | 'manual' | 'gbp_api'

export type ReviewSentiment = 'positive' | 'neutral' | 'negative'

export type ReviewResponseStatus = 'draft' | 'approved' | 'published' | 'dismissed'

export type AiProviderKind = 'gemini' | 'local_fallback'

export const BRAND_TONE_OPTIONS: Array<{
  id: BrandTone
  label: string
  description: string
}> = [
  {
    id: 'cercano',
    label: 'Cercano y natural',
    description: 'Amable, directo y cálido, como un dueño que trata de tú al cliente.',
  },
  {
    id: 'familiar',
    label: 'Familiar y casero',
    description: 'Acogedor, orgulloso de la cocina hecha en casa y del trato de barrio.',
  },
  {
    id: 'gallego',
    label: 'Cercano gallego',
    description: 'Hospitalario, natural y con guiños sutiles gallegos si el cliente escribe en gallego o español.',
  },
  {
    id: 'formal',
    label: 'Elegante y formal',
    description: 'Trato de usted, sobrio y cuidado para restaurantes gastronómicos o eventos.',
  },
  {
    id: 'moderno',
    label: 'Fresco y moderno',
    description: 'Ágil, actual y breve para cafeterías de especialidad, tapas creativas o gastrobares.',
  },
]

export const LANGUAGE_LABELS: Record<string, string> = {
  es: 'Español',
  gl: 'Galego',
  en: 'English',
  pt: 'Português',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  other: 'Otro',
}

export interface BusinessAiProfile {
  id: string
  slug: string
  crm_lead_id: string | null
  restaurant_name: string
  city: string
  google_place_id: string | null
  google_review_url: string | null
  brand_tone: BrandTone
  signature_text: string
  signature_dishes: string[]
  opening_hours_text: string
  reservation_policy: string
  allergen_policy: string
  pets_terrace_policy: string
  escalation_phone: string
  custom_instructions: string
  auto_reply_positive: boolean
  google_rating: number | null
  google_reviews_count: number | null
  last_google_sync_at: string | null
  created_at: string
  updated_at: string
}

export interface BusinessAiProfilePatch {
  restaurant_name?: string
  city?: string
  google_place_id?: string | null
  google_review_url?: string | null
  brand_tone?: BrandTone
  signature_text?: string
  signature_dishes?: string[]
  opening_hours_text?: string
  reservation_policy?: string
  allergen_policy?: string
  pets_terrace_policy?: string
  escalation_phone?: string
  custom_instructions?: string
  auto_reply_positive?: boolean
}

export interface ReviewResponseRecord {
  id: string
  slug: string
  profile_id: string | null
  external_review_id: string | null
  source: ReviewSource
  reviewer_name: string
  rating: number
  review_text: string
  review_time_text: string | null
  detected_language: string
  sentiment: ReviewSentiment
  topic_tags: string[]
  requires_human_attention: boolean
  crisis_note: string | null
  reply_short: string
  reply_warm: string
  selected_reply: string
  ai_provider: AiProviderKind
  status: ReviewResponseStatus
  responded_at: string | null
  created_at: string
  updated_at: string
}

export interface GeneratedReviewAnalysis {
  detected_language: string
  sentiment: ReviewSentiment
  topic_tags: string[]
  requires_human_attention: boolean
  crisis_note: string | null
  reply_short: string
  reply_warm: string
  ai_provider: AiProviderKind
}

export interface TagCount {
  tag: string
  count: number
}

export interface ReviewReputationSummary {
  totalStored: number
  averageStoredRating: number | null
  pendingCount: number
  publishedCount: number
  crisisCount: number
  topPraiseTags: TagCount[]
  topComplaintTags: TagCount[]
}
