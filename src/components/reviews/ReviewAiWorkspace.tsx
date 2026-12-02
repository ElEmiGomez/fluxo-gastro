'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Sparkles,
  Star,
  RefreshCw,
  Copy,
  Check,
  ExternalLink,
  AlertTriangle,
  Brain,
  MessageSquare,
  Plus,
  Trash2,
  Loader2,
  Save,
  CheckCircle2,
  Globe,
  PhoneCall,
  Clock,
  ShieldAlert,
  Wand2,
} from 'lucide-react'
import {
  BRAND_TONE_OPTIONS,
  BrandTone,
  BusinessAiProfile,
  LANGUAGE_LABELS,
  ReviewReputationSummary,
  ReviewResponseRecord,
} from '@/types/reviews-ai.types'

interface ReviewAiWorkspaceProps {
  slug: string
  mode: 'founder' | 'staff'
  onToast?: (msg: string) => void
}

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (typeof window !== 'undefined') {
    try {
      const token =
        localStorage.getItem('fluxo_founder_token') ||
        sessionStorage.getItem('fluxo_founder_token')
      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }
    } catch {
      // ignore storage errors
    }
  }
  return headers
}

const STATUS_BADGE: Record<
  ReviewResponseRecord['status'],
  { label: string; className: string }
> = {
  draft: {
    label: 'Borrador IA',
    className: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  approved: {
    label: 'Aprobada',
    className: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  },
  published: {
    label: 'Respondida',
    className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  dismissed: {
    label: 'Descartada',
    className: 'bg-slate-700/60 text-slate-400 border-slate-600/40',
  },
}

export function ReviewAiWorkspace({ slug, mode, onToast }: ReviewAiWorkspaceProps) {
  const [innerTab, setInnerTab] = useState<'reviews' | 'brain'>('reviews')
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [bannerMsg, setBannerMsg] = useState<string | null>(null)

  const [profile, setProfile] = useState<BusinessAiProfile | null>(null)
  const [capabilities, setCapabilities] = useState({
    hasGeminiKey: false,
    hasGoogleMapsKey: false,
  })
  const [reviews, setReviews] = useState<ReviewResponseRecord[]>([])
  const [summary, setSummary] = useState<ReviewReputationSummary | null>(null)

  // Sync & Generation states
  const [syncingGoogle, setSyncingGoogle] = useState(false)
  const [generatingNew, setGeneratingNew] = useState(false)
  const [regeneratingId, setRegeneratingId] = useState<string | null>(null)
  const [savingReviewId, setSavingReviewId] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [filterMode, setFilterMode] = useState<'all' | 'pending' | 'crisis' | 'published'>('all')

  // Manual review form
  const [showManualForm, setShowManualForm] = useState(false)
  const [manualAuthor, setManualAuthor] = useState('')
  const [manualRating, setManualRating] = useState<number>(5)
  const [manualText, setManualText] = useState('')

  // Editable replies map by review ID
  const [draftTexts, setDraftTexts] = useState<Record<string, string>>({})
  const [selectedVariants, setSelectedVariants] = useState<Record<string, 'warm' | 'short'>>({})

  // Brain form state
  const [savingBrain, setSavingBrain] = useState(false)
  const [brainForm, setBrainForm] = useState({
    restaurant_name: '',
    city: '',
    google_place_id: '',
    google_review_url: '',
    brand_tone: 'cercano' as BrandTone,
    signature_text: '',
    signature_dishes_text: '',
    opening_hours_text: '',
    reservation_policy: '',
    allergen_policy: '',
    pets_terrace_policy: '',
    escalation_phone: '',
    custom_instructions: '',
    auto_reply_positive: false,
  })

  const notify = useCallback(
    (msg: string) => {
      setBannerMsg(msg)
      if (onToast) onToast(msg)
      setTimeout(() => {
        setBannerMsg((prev) => (prev === msg ? null : prev))
      }, 4500)
    },
    [onToast]
  )

  const syncBrainFormFromProfile = useCallback((p: BusinessAiProfile) => {
    setBrainForm({
      restaurant_name: p.restaurant_name || '',
      city: p.city || '',
      google_place_id: p.google_place_id || '',
      google_review_url: p.google_review_url || '',
      brand_tone: p.brand_tone || 'cercano',
      signature_text: p.signature_text || '',
      signature_dishes_text: (p.signature_dishes || []).join(', '),
      opening_hours_text: p.opening_hours_text || '',
      reservation_policy: p.reservation_policy || '',
      allergen_policy: p.allergen_policy || '',
      pets_terrace_policy: p.pets_terrace_policy || '',
      escalation_phone: p.escalation_phone || '',
      custom_instructions: p.custom_instructions || '',
      auto_reply_positive: Boolean(p.auto_reply_positive),
    })
  }, [])

  const hydrateDrafts = useCallback((list: ReviewResponseRecord[]) => {
    setDraftTexts((prev) => {
      const next = { ...prev }
      for (const r of list) {
        next[r.id] = r.selected_reply || r.reply_warm || r.reply_short
      }
      return next
    })
  }, [])

  const loadAll = useCallback(async () => {
    if (!slug) return
    setLoading(true)
    setErrorMsg(null)
    try {
      const ts = Date.now()
      const headers = getAuthHeaders()
      const [profRes, revRes] = await Promise.all([
        fetch(`/api/reviews-ai/profile?slug=${encodeURIComponent(slug)}&_t=${ts}`, {
          headers,
          cache: 'no-store',
        }),
        fetch(`/api/reviews-ai/reviews?slug=${encodeURIComponent(slug)}&_t=${ts}`, {
          headers,
          cache: 'no-store',
        }),
      ])

      const profData = await profRes.json()
      const revData = await revRes.json()

      if (!profRes.ok || !profData.success) {
        throw new Error(profData.error || 'No se pudo cargar el Cerebro IA del local')
      }
      if (!revRes.ok || !revData.success) {
        throw new Error(revData.error || 'No se pudieron cargar las reseñas')
      }

      setProfile(profData.profile)
      syncBrainFormFromProfile(profData.profile)
      if (profData.capabilities) setCapabilities(profData.capabilities)

      setReviews(revData.reviews || [])
      setSummary(revData.summary || null)
      hydrateDrafts(revData.reviews || [])
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error de conexión cargando Reseñas IA')
    } finally {
      setLoading(false)
    }
  }, [slug, syncBrainFormFromProfile, hydrateDrafts])

  useEffect(() => {
    setFilterMode('all')
    setShowManualForm(false)
    loadAll()
  }, [loadAll])

  const handleSyncGoogle = async () => {
    if (!profile) return
    setSyncingGoogle(true)
    setErrorMsg(null)
    try {
      const res = await fetch('/api/reviews-ai/sync-google', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          slug: profile.slug,
          placeId: brainForm.google_place_id.trim() || undefined,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error importando reseñas desde Google Maps')
      }
      setProfile(data.profile)
      syncBrainFormFromProfile(data.profile)
      setReviews(data.reviews || [])
      setSummary(data.summary || null)
      hydrateDrafts(data.reviews || [])
      notify(
        data.importedCount > 0
          ? `Importadas ${data.importedCount} reseñas nuevas de Google Maps con respuestas IA listas.`
          : data.fetchedCount > 0
            ? `Google Maps sincronizado (${data.fetchedCount} reseñas revisadas, sin duplicados nuevos).`
            : `Sincronizados nota (${data.profile?.google_rating ?? '—'}★), total (${data.profile?.google_reviews_count ?? 0}) y horarios oficiales de Google. Pega abajo cualquier reseña para generar respuesta IA al instante.`
      )
    } catch (err: any) {
      setErrorMsg(err?.message || 'No se pudo sincronizar con Google Maps')
    } finally {
      setSyncingGoogle(false)
    }
  }

  const handleCreateManualReview = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!profile) return
    setGeneratingNew(true)
    setErrorMsg(null)
    try {
      const res = await fetch('/api/reviews-ai/generate', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          slug: profile.slug,
          reviewer_name: manualAuthor.trim() || 'Cliente',
          rating: manualRating,
          review_text: manualText.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'No se pudo generar la respuesta IA')
      }
      setReviews(data.reviews || [])
      setSummary(data.summary || null)
      hydrateDrafts(data.reviews || [])
      setManualAuthor('')
      setManualText('')
      setManualRating(5)
      setShowManualForm(false)
      notify(
        data.review?.ai_provider === 'gemini'
          ? 'Respuesta generada con Gemini IA y guardada.'
          : 'Respuesta generada y guardada.'
      )
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error generando respuesta IA')
    } finally {
      setGeneratingNew(false)
    }
  }

  const handleQuickDemoPreset = async (preset: 'en_positive' | 'es_crisis') => {
    if (!profile) return
    setGeneratingNew(true)
    setErrorMsg(null)
    const dishHint = profile.signature_dishes[0] || 'tapas'
    const payload =
      preset === 'en_positive'
        ? {
            slug: profile.slug,
            reviewer_name: 'Hannah Miller',
            rating: 5,
            review_text: `Amazing stop during our trip! The ${dishHint} and coffee were delicious and the staff was super friendly even though it was busy. Will definitely come back!`,
          }
        : {
            slug: profile.slug,
            reviewer_name: 'Carlos Méndez',
            rating: 2,
            review_text:
              'La comida estaba buena pero tardaron casi 35 minutos en traer la segunda ronda y nadie nos avisó de la demora. Un poco de desorganización en hora punta.',
          }

    try {
      const res = await fetch('/api/reviews-ai/generate', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error ejecutando demo IA')
      }
      setReviews(data.reviews || [])
      setSummary(data.summary || null)
      hydrateDrafts(data.reviews || [])
      notify(
        preset === 'en_positive'
          ? 'Demo 5★ en inglés generada con respuesta automática en inglés.'
          : 'Demo 2★ generada con alerta anti-crisis y respuesta serena.'
      )
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error en simulación demo')
    } finally {
      setGeneratingNew(false)
    }
  }

  const handleRegenerate = async (review: ReviewResponseRecord) => {
    if (!profile) return
    setRegeneratingId(review.id)
    setErrorMsg(null)
    try {
      const res = await fetch('/api/reviews-ai/generate', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ slug: profile.slug, reviewId: review.id }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'No se pudo regenerar la respuesta')
      }
      setReviews(data.reviews || [])
      setSummary(data.summary || null)
      hydrateDrafts(data.reviews || [])
      notify('Variantes regeneradas con el tono actual del Cerebro IA.')
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error regenerando respuesta')
    } finally {
      setRegeneratingId(null)
    }
  }

  const handlePatchReview = async (
    reviewId: string,
    patch: { selected_reply?: string; status?: ReviewResponseRecord['status'] },
    successMsg?: string
  ) => {
    setSavingReviewId(reviewId)
    setErrorMsg(null)
    try {
      const res = await fetch(`/api/reviews-ai/reviews/${reviewId}`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(patch),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'No se pudo actualizar la reseña')
      }
      setReviews(data.reviews || [])
      setSummary(data.summary || null)
      hydrateDrafts(data.reviews || [])
      if (successMsg) notify(successMsg)
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error guardando cambios')
    } finally {
      setSavingReviewId(null)
    }
  }

  const handleDeleteReview = async (reviewId: string) => {
    setSavingReviewId(reviewId)
    setErrorMsg(null)
    try {
      const res = await fetch(`/api/reviews-ai/reviews/${reviewId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'No se pudo eliminar la reseña')
      }
      setReviews(data.reviews || [])
      setSummary(data.summary || null)
      notify('Reseña eliminada del historial.')
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error eliminando reseña')
    } finally {
      setSavingReviewId(null)
    }
  }

  const handleCopyAndOpenGoogle = async (review: ReviewResponseRecord) => {
    const text = (draftTexts[review.id] || review.selected_reply || review.reply_warm).trim()
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(review.id)
      setTimeout(() => setCopiedId((prev) => (prev === review.id ? null : prev)), 2500)
    } catch {
      // ignore clipboard errors on restricted contexts
    }

    if (text !== review.selected_reply) {
      handlePatchReview(review.id, { selected_reply: text })
    }

    const googleTarget =
      profile?.google_review_url ||
      (profile?.google_place_id
        ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(profile.google_place_id)}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${profile?.restaurant_name || slug} ${profile?.city || ''}`.trim()
          )}`)

    notify('Respuesta copiada al portapapeles. Pégala en tu ficha de Google Business.')
    if (typeof window !== 'undefined') {
      window.open(googleTarget, '_blank', 'noopener,noreferrer')
    }
  }

  const handleSaveBrain = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!profile) return
    setSavingBrain(true)
    setErrorMsg(null)
    try {
      const dishes = brainForm.signature_dishes_text
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)

      const res = await fetch('/api/reviews-ai/profile', {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          slug: profile.slug,
          restaurant_name: brainForm.restaurant_name.trim() || profile.restaurant_name,
          city: brainForm.city.trim(),
          google_place_id: brainForm.google_place_id.trim() || null,
          google_review_url: brainForm.google_review_url.trim() || null,
          brand_tone: brainForm.brand_tone,
          signature_text: brainForm.signature_text.trim(),
          signature_dishes: dishes,
          opening_hours_text: brainForm.opening_hours_text.trim(),
          reservation_policy: brainForm.reservation_policy.trim(),
          allergen_policy: brainForm.allergen_policy.trim(),
          pets_terrace_policy: brainForm.pets_terrace_policy.trim(),
          escalation_phone: brainForm.escalation_phone.trim(),
          custom_instructions: brainForm.custom_instructions.trim(),
          auto_reply_positive: brainForm.auto_reply_positive,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error guardando el Cerebro IA')
      }
      setProfile(data.profile)
      syncBrainFormFromProfile(data.profile)
      notify('Cerebro del local guardado en Supabase (listo para Reseñas IA y futuros agentes).')
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error guardando perfil IA')
    } finally {
      setSavingBrain(false)
    }
  }

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      if (filterMode === 'pending') return r.status === 'draft' || r.status === 'approved'
      if (filterMode === 'crisis') return r.requires_human_attention && r.status !== 'dismissed'
      if (filterMode === 'published') return r.status === 'published'
      return true
    })
  }, [reviews, filterMode])

  if (loading) {
    return (
      <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-10 flex flex-col items-center justify-center gap-3 text-slate-300">
        <Loader2 className="w-7 h-7 animate-spin text-amber-400" />
        <p className="text-xs font-semibold">Cargando Cerebro IA y reseñas de {slug}...</p>
      </div>
    )
  }

  return (
    <div className="space-y-5 text-slate-100" data-testid="review-ai-workspace">
      {/* Cabecera Ejecutiva + Acciones Principales */}
      <div className="rounded-3xl bg-slate-950/90 border border-slate-800 p-5 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
              <Sparkles className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-white leading-tight">
                  {profile?.restaurant_name || slug}
                </h2>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    capabilities.hasGeminiKey
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  }`}
                >
                  {capabilities.hasGeminiKey ? 'Gemini IA activo' : 'Modo respaldo local'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {profile?.city ? `${profile.city} · ` : ''}
                Cerebro Único del Local (Reseñas IA hoy · Base para Voz &amp; WhatsApp)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={syncingGoogle || !capabilities.hasGoogleMapsKey}
              onClick={handleSyncGoogle}
              data-testid="btn-sync-google-reviews"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold shadow-sm transition cursor-pointer"
              title="Importa las reseñas reales y horarios oficiales desde Google Maps"
            >
              {syncingGoogle ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
              <span>{syncingGoogle ? 'Importando...' : 'Importar reseñas de Google'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setInnerTab('reviews')
                setShowManualForm((v) => !v)
              }}
              data-testid="btn-toggle-manual-review"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-sm transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Pegar reseña / Demo</span>
            </button>
          </div>
        </div>

        {/* KPIs de Reputación */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Nota Google</p>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-xl font-black text-amber-400 font-mono">
                {profile?.google_rating ?? summary?.averageStoredRating ?? '—'}
              </span>
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              {profile?.google_reviews_count ? (
                <span className="text-[10px] text-slate-400">({profile.google_reviews_count})</span>
              ) : null}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pendientes</p>
            <p className="text-xl font-black text-cyan-300 font-mono mt-1">
              {summary?.pendingCount ?? 0}
            </p>
          </div>

          <div
            className={`p-3 rounded-2xl border ${
              (summary?.crisisCount ?? 0) > 0
                ? 'bg-rose-500/15 border-rose-500/40'
                : 'bg-white/[0.04] border-white/[0.08]'
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Alertas 1–3★</p>
            <p
              className={`text-xl font-black font-mono mt-1 ${
                (summary?.crisisCount ?? 0) > 0 ? 'text-rose-300' : 'text-slate-300'
              }`}
            >
              {summary?.crisisCount ?? 0}
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Respondidas</p>
            <p className="text-xl font-black text-emerald-400 font-mono mt-1">
              {summary?.publishedCount ?? 0}
            </p>
          </div>
        </div>

        {/* Insights Elogios vs Quejas */}
        {summary && (summary.topPraiseTags.length > 0 || summary.topComplaintTags.length > 0) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-black uppercase text-emerald-300 mr-1">
                Más elogiado:
              </span>
              {summary.topPraiseTags.length > 0 ? (
                summary.topPraiseTags.map((t) => (
                  <span
                    key={t.tag}
                    className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200"
                  >
                    #{t.tag} ({t.count})
                  </span>
                ))
              ) : (
                <span className="text-[11px] text-slate-400">Sin datos aún</span>
              )}
            </div>

            <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-black uppercase text-rose-300 mr-1">
                Puntos de mejora:
              </span>
              {summary.topComplaintTags.length > 0 ? (
                summary.topComplaintTags.map((t) => (
                  <span
                    key={t.tag}
                    className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-200"
                  >
                    #{t.tag} ({t.count})
                  </span>
                ))
              ) : (
                <span className="text-[11px] text-slate-400">Ninguna queja detectada</span>
              )}
            </div>
          </div>
        )}

        {/* Selector de sub-vista: Bandeja de Reseñas vs Cerebro IA */}
        <div className="grid grid-cols-2 sm:flex items-center gap-2 pt-2 border-t border-slate-800/80">
          <button
            type="button"
            onClick={() => setInnerTab('reviews')}
            className={`px-3 sm:px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
              innerTab === 'reviews'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
            <span>Reseñas ({reviews.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setInnerTab('brain')}
            data-testid="tab-business-brain"
            className={`px-3 sm:px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
              innerTab === 'brain'
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Brain className="w-3.5 h-3.5 shrink-0" />
            <span>Cerebro IA (Voz + Reseñas)</span>
          </button>
        </div>
      </div>

      {/* Avisos / Errores */}
      {bannerMsg && (
        <div className="px-4 py-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span>{bannerMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="px-4 py-3 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs font-bold flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* SUB-VISTA 1: BANDEJA DE RESEÑAS */}
      {innerTab === 'reviews' && (
        <div className="space-y-4">
          {/* Formulario rápido / Demos en 1 clic */}
          {showManualForm && (
            <form
              onSubmit={handleCreateManualReview}
              className="rounded-3xl bg-slate-950/90 border border-amber-500/35 p-5 space-y-4 shadow-xl"
              data-testid="manual-review-form"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-white">
                    Pegar reseña de Google o simular demo en barra
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    La IA detecta el idioma automáticamente y redacta 2 variantes con la voz de {profile?.restaurant_name}.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    disabled={generatingNew}
                    onClick={() => handleQuickDemoPreset('en_positive')}
                    data-testid="btn-demo-en-5star"
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-200 text-[11px] font-bold transition cursor-pointer disabled:opacity-50"
                  >
                    ⚡ Demo 5★ turista inglés
                  </button>
                  <button
                    type="button"
                    disabled={generatingNew}
                    onClick={() => handleQuickDemoPreset('es_crisis')}
                    data-testid="btn-demo-es-2star"
                    className="px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-200 text-[11px] font-bold transition cursor-pointer disabled:opacity-50"
                  >
                    🚨 Demo 2★ queja espera
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Nombre del cliente
                  </label>
                  <input
                    type="text"
                    value={manualAuthor}
                    onChange={(e) => setManualAuthor(e.target.value)}
                    placeholder="Ej. Laura Gómez"
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Estrellas ({manualRating}/5)
                  </label>
                  <div className="flex items-center gap-1.5 h-9">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setManualRating(star)}
                        className="p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
                        aria-label={`${star} estrellas`}
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= manualRating
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                    {manualRating <= 3 && (
                      <span className="ml-2 text-[10px] font-bold text-rose-300">
                        Activa protocolo anti-crisis
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Texto de la reseña (puede estar en español, gallego, inglés, alemán, francés...)
                </label>
                <textarea
                  rows={3}
                  value={manualText}
                  onChange={(e) => setManualText(e.target.value)}
                  placeholder="Pega aquí el comentario real del cliente de Google Maps..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowManualForm(false)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={generatingNew}
                  data-testid="btn-submit-manual-review"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 text-xs font-black cursor-pointer"
                >
                  {generatingNew ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Wand2 className="w-3.5 h-3.5" />
                  )}
                  <span>{generatingNew ? 'Redactando con IA...' : 'Generar 2 variantes IA'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Filtros de bandeja */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `Todas (${reviews.length})` },
                { id: 'pending', label: `Pendientes (${summary?.pendingCount ?? 0})` },
                { id: 'crisis', label: `Alertas 1–3★ (${summary?.crisisCount ?? 0})` },
                { id: 'published', label: `Respondidas (${summary?.publishedCount ?? 0})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterMode(f.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                  filterMode === f.id
                    ? 'bg-white text-slate-950 border-white'
                    : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:bg-slate-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Lista de reseñas */}
          {filteredReviews.length === 0 ? (
            <div className="rounded-3xl bg-slate-950/75 border border-slate-800 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-white">
                Todavía no hay reseñas en esta vista para {profile?.restaurant_name}
              </p>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Pulsa <strong>Importar reseñas de Google</strong> para traer las reseñas reales y horarios desde Google Maps, o prueba una simulación rápida en 1 clic.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <button
                  type="button"
                  disabled={syncingGoogle || !capabilities.hasGoogleMapsKey}
                  onClick={handleSyncGoogle}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  Importar reseñas reales de Google
                </button>
                <button
                  type="button"
                  disabled={generatingNew}
                  onClick={() => handleQuickDemoPreset('en_positive')}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold cursor-pointer"
                >
                  ⚡ Probar demo 5★ inglés
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviews.map((rev) => {
                const statusInfo = STATUS_BADGE[rev.status] || STATUS_BADGE.draft
                const activeVariant = selectedVariants[rev.id] || 'warm'
                const currentText = draftTexts[rev.id] ?? rev.selected_reply
                const langLabel = LANGUAGE_LABELS[rev.detected_language] || rev.detected_language.toUpperCase()

                return (
                  <article
                    key={rev.id}
                    data-testid={`review-card-${rev.id}`}
                    className={`rounded-3xl border p-4 sm:p-5 space-y-3.5 shadow-lg ${
                      rev.requires_human_attention && rev.status !== 'published'
                        ? 'bg-slate-950/95 border-rose-500/45'
                        : 'bg-slate-950/90 border-slate-800'
                    }`}
                  >
                    {/* Cabecera de reseña */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <strong className="text-sm font-black text-white">
                            {rev.reviewer_name}
                          </strong>
                          <span className="inline-flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= rev.rating
                                    ? 'text-amber-400 fill-amber-400'
                                    : 'text-slate-700'
                                }`}
                              />
                            ))}
                          </span>
                          {rev.review_time_text && (
                            <span className="text-[11px] text-slate-400">
                              · {rev.review_time_text}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 inline-flex items-center gap-1">
                            <Globe className="w-2.5 h-2.5 text-cyan-400" />
                            <span>{langLabel}</span>
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-900 text-slate-400 border border-slate-800">
                            {rev.source === 'google_places' ? 'Google Maps' : 'Manual / Demo'}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                            {rev.ai_provider === 'gemini' ? 'Gemini IA' : 'Motor local'}
                          </span>
                          {rev.topic_tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/[0.06] text-slate-300"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border ${statusInfo.className}`}
                      >
                        {statusInfo.label}
                      </span>
                    </div>

                    {/* Comentario original del cliente */}
                    <blockquote className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {rev.review_text ? (
                        `“${rev.review_text}”`
                      ) : (
                        <span className="italic text-slate-400">
                          (Valoración de {rev.rating} estrellas sin texto escrito)
                        </span>
                      )}
                    </blockquote>

                    {/* Alerta Anti-Crisis obligatoria para 1-3★ */}
                    {rev.requires_human_attention && (
                      <div
                        data-testid="crisis-alert-banner"
                        className="p-3 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2.5"
                      >
                        <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-black text-rose-200">
                            Protocolo Anti-Crisis — Revisión humana obligatoria ({rev.rating}★)
                          </p>
                          <p className="text-[11px] text-rose-100/90 mt-0.5">
                            {rev.crisis_note ||
                              'No auto-publicar. Revisa la respuesta, evita justificarte y ofrece solución en privado.'}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Selector de Variante + Textarea editable */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Respuesta sugerida por IA (editable)
                        </span>
                        <div className="inline-flex p-0.5 rounded-xl bg-slate-900 border border-slate-800">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedVariants((prev) => ({ ...prev, [rev.id]: 'warm' }))
                              setDraftTexts((prev) => ({ ...prev, [rev.id]: rev.reply_warm }))
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                              activeVariant === 'warm'
                                ? 'bg-amber-500 text-slate-950'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Cálida detallada
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedVariants((prev) => ({ ...prev, [rev.id]: 'short' }))
                              setDraftTexts((prev) => ({ ...prev, [rev.id]: rev.reply_short }))
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                              activeVariant === 'short'
                                ? 'bg-amber-500 text-slate-950'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Corta directa
                          </button>
                        </div>
                      </div>

                      <textarea
                        rows={3}
                        value={currentText}
                        onChange={(e) =>
                          setDraftTexts((prev) => ({ ...prev, [rev.id]: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-900 border border-slate-700 text-xs sm:text-sm text-white leading-relaxed focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    {/* Acciones 1-clic */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleCopyAndOpenGoogle(rev)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer"
                      >
                        {copiedId === rev.id ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedId === rev.id ? 'Copiada' : 'Copiar y abrir Google'}</span>
                        <ExternalLink className="w-3 h-3 opacity-80" />
                      </button>

                      {rev.status !== 'published' && (
                        <button
                          type="button"
                          disabled={savingReviewId === rev.id}
                          onClick={() =>
                            handlePatchReview(
                              rev.id,
                              { selected_reply: currentText, status: 'published' },
                              'Reseña marcada como respondida.'
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 text-cyan-200 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Marcar respondida</span>
                        </button>
                      )}

                      <button
                        type="button"
                        disabled={regeneratingId === rev.id}
                        onClick={() => handleRegenerate(rev)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                      >
                        {regeneratingId === rev.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <RefreshCw className="w-3.5 h-3.5" />
                        )}
                        <span>Regenerar IA</span>
                      </button>

                      <button
                        type="button"
                        disabled={savingReviewId === rev.id}
                        onClick={() => handleDeleteReview(rev.id)}
                        className="ml-auto inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-rose-950/70 border border-slate-800 text-slate-400 hover:text-rose-300 text-xs font-semibold transition cursor-pointer"
                        title="Eliminar reseña del historial"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* SUB-VISTA 2: CEREBRO ÚNICO DEL LOCAL */}
      {innerTab === 'brain' && (
        <form
          onSubmit={handleSaveBrain}
          className="rounded-3xl bg-slate-950/90 border border-cyan-500/30 p-5 space-y-5 shadow-xl"
          data-testid="business-brain-form"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-800">
            <div>
              <h3 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                <Brain className="w-4 h-4 text-cyan-400" />
                <span>Cerebro Único del Local</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Esta configuración entrena hoy al <strong>Respondedor de Reseñas IA</strong> y queda lista como fuente única para el futuro <strong>Recepcionista WhatsApp y Agente de Voz</strong>.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Voice-Ready</span>
            </span>
          </div>

          {/* Identidad y Google Maps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Nombre del local
              </label>
              <input
                type="text"
                value={brainForm.restaurant_name}
                onChange={(e) => setBrainForm((f) => ({ ...f, restaurant_name: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Ciudad</label>
              <input
                type="text"
                value={brainForm.city}
                onChange={(e) => setBrainForm((f) => ({ ...f, city: e.target.value }))}
                placeholder="Santiago de Compostela"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Firma oficial al final de cada respuesta
              </label>
              <input
                type="text"
                value={brainForm.signature_text}
                onChange={(e) => setBrainForm((f) => ({ ...f, signature_text: e.target.value }))}
                placeholder="Ej. El equipo de Café-Bar Diplomático"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Teléfono de escalado / encargado (crisis 1–3★ y llamadas complejas)
              </label>
              <input
                type="text"
                value={brainForm.escalation_phone}
                onChange={(e) => setBrainForm((f) => ({ ...f, escalation_phone: e.target.value }))}
                placeholder="Ej. +34 633 141 933"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Tono de marca */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Tono de voz de la marca
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {BRAND_TONE_OPTIONS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setBrainForm((f) => ({ ...f, brand_tone: t.id }))}
                  className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                    brainForm.brand_tone === t.id
                      ? 'bg-cyan-500/20 border-cyan-400 text-white'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <p className="text-xs font-black">{t.label}</p>
                  <p className="text-[10px] text-slate-400 mt-1 leading-snug">{t.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Conocimiento Gastronómico & Operativo (Voz + WhatsApp + Reseñas) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Platos o especialidades estrella (separados por comas)
              </label>
              <input
                type="text"
                value={brainForm.signature_dishes_text}
                onChange={(e) =>
                  setBrainForm((f) => ({ ...f, signature_dishes_text: e.target.value }))
                }
                placeholder="Ej. Pulpo a Feira, Zamburiñas, Raxo con patatas, Tortilla casera"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Política de reservas (para futuro Agente de Voz / WhatsApp)
              </label>
              <input
                type="text"
                value={brainForm.reservation_policy}
                onChange={(e) =>
                  setBrainForm((f) => ({ ...f, reservation_policy: e.target.value }))
                }
                placeholder="Ej. Reservas hasta 8 personas; grupos mayores consultar con encargado"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Alérgenos / opciones sin gluten o vegetarianas
              </label>
              <input
                type="text"
                value={brainForm.allergen_policy}
                onChange={(e) => setBrainForm((f) => ({ ...f, allergen_policy: e.target.value }))}
                placeholder="Ej. Carta con 14 alérgenos; opciones sin gluten avisando al personal"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Terraza y mascotas
              </label>
              <input
                type="text"
                value={brainForm.pets_terrace_policy}
                onChange={(e) =>
                  setBrainForm((f) => ({ ...f, pets_terrace_policy: e.target.value }))
                }
                placeholder="Ej. Terraza exterior cubierta; aceptamos mascotas en terraza"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Horarios oficiales (auto-rellenados al sincronizar Google)</span>
              </label>
              <textarea
                rows={4}
                value={brainForm.opening_hours_text}
                onChange={(e) =>
                  setBrainForm((f) => ({ ...f, opening_hours_text: e.target.value }))
                }
                placeholder="Lunes a sábado: 08:30–23:30..."
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Instrucciones personalizadas del dueño
              </label>
              <textarea
                rows={4}
                value={brainForm.custom_instructions}
                onChange={(e) =>
                  setBrainForm((f) => ({ ...f, custom_instructions: e.target.value }))
                }
                placeholder="Ej. Nunca ofrecer descuentos públicos en respuestas; recordar que los fines de semana recomendamos reservar."
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {mode === 'founder' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-800/80">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  Google Place ID (para sincronización automática)
                </label>
                <input
                  type="text"
                  value={brainForm.google_place_id}
                  onChange={(e) =>
                    setBrainForm((f) => ({ ...f, google_place_id: e.target.value }))
                  }
                  placeholder="ChIJ..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-amber-200 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  URL directa de Google Reviews
                </label>
                <input
                  type="url"
                  value={brainForm.google_review_url}
                  onChange={(e) =>
                    setBrainForm((f) => ({ ...f, google_review_url: e.target.value }))
                  }
                  placeholder="https://search.google.com/local/writereview?placeid=..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={brainForm.auto_reply_positive}
                onChange={(e) =>
                  setBrainForm((f) => ({ ...f, auto_reply_positive: e.target.checked }))
                }
                className="rounded border-slate-600 bg-slate-900 text-cyan-500"
              />
              <span>
                Preparar auto-publicación para 4–5★ cuando conectemos Google Business API (1–3★ siempre revisión humana)
              </span>
            </label>

            <button
              type="submit"
              disabled={savingBrain}
              data-testid="btn-save-business-brain"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-black shadow-lg transition cursor-pointer"
            >
              {savingBrain ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{savingBrain ? 'Guardando...' : 'Guardar Cerebro IA'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
