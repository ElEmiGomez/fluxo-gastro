'use client'

import React, { useMemo, useState } from 'react'
import { Brain, Search, Sparkles, Star } from 'lucide-react'
import { CRMLead, normalizeLeadCity } from '@/types/crm.types'
import { normalizeSlug } from '@/lib/slugify'
import { ReviewAiWorkspace } from '@/components/reviews/ReviewAiWorkspace'

interface ReviewAiCrmHubProps {
  leads: CRMLead[]
}

interface LeadOption {
  id: string
  slug: string
  name: string
  city: string
  rating: number | null
  hasPlaceId: boolean
  priority: number
}

export function ReviewAiCrmHub({ leads }: ReviewAiCrmHubProps) {
  const [search, setSearch] = useState('')

  const options = useMemo<LeadOption[]>(() => {
    const mapped = leads.map((lead) => {
      const slug = normalizeSlug(lead.custom_slug || lead.name || lead.id) || lead.id
      const hasPlaceId = Boolean(
        lead.google_place_id ||
          (lead.google_review_url && lead.google_review_url.includes('placeid='))
      )
      const statusWeight =
        lead.status === 'ganado'
          ? 4
          : lead.status === 'en_negociacion'
            ? 3
            : lead.status === 'piloto_14_dias'
              ? 2
              : lead.status === 'contactado'
                ? 1
                : 0
      return {
        id: lead.id,
        slug,
        name: lead.name,
        city: normalizeLeadCity(lead),
        rating: lead.google_rating ?? null,
        hasPlaceId,
        priority: statusWeight * 10 + (hasPlaceId ? 5 : 0),
      }
    })

    return mapped.sort((a, b) => b.priority - a.priority || a.name.localeCompare(b.name))
  }, [leads])

  const defaultSlug = useMemo(() => {
    const preferred =
      options.find((o) => o.slug === 'cafe-bar-diplomatico') ||
      options.find((o) => o.slug === 'rojas-chan') ||
      options[0]
    return preferred?.slug || 'cafe-bar-diplomatico'
  }, [options])

  const [selectedSlug, setSelectedSlug] = useState<string>('')
  const activeSlug = selectedSlug || defaultSlug

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return options
    return options.filter(
      (o) =>
        o.name.toLowerCase().includes(q) ||
        o.city.toLowerCase().includes(q) ||
        o.slug.toLowerCase().includes(q)
    )
  }, [options, search])

  return (
    <div className="px-4 sm:px-6 py-6 max-w-6xl w-full mx-auto space-y-5">
      {/* Selector de local sobre los 220 leads del CRM */}
      <div className="rounded-3xl bg-slate-950/90 border border-slate-800 p-4 sm:p-5 space-y-4 shadow-xl text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black text-white leading-tight">
                Reseñas IA &amp; Cerebro del Local
              </h1>
              <p className="text-[11px] text-slate-400">
                Elige cualquiera de tus {leads.length} locales del CRM para importar reseñas reales de Google, probar respuestas IA en barra y entrenar su base de voz/WhatsApp.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[11px] font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Addon 15 €/mes · Base Voice-Ready</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar local (ej. Diplomático, Rojas Chan, Mi Valle, Santiago...)"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <select
            value={activeSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            aria-label="Seleccionar local para Reseñas IA"
            data-testid="select-reviews-ai-lead"
            className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:outline-none focus:border-cyan-400"
          >
            {filtered.slice(0, 250).map((opt) => (
              <option key={opt.id} value={opt.slug}>
                {opt.hasPlaceId ? '★ ' : ''}
                {opt.name} — {opt.city}
                {opt.rating ? ` (${opt.rating}★)` : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Accesos rápidos a los locales activos prioritarios */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            Acceso rápido:
          </span>
          {options.slice(0, 5).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedSlug(opt.slug)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer inline-flex items-center gap-1 ${
                activeSlug === opt.slug
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
              }`}
            >
              {opt.hasPlaceId && <Star className="w-2.5 h-2.5 fill-current" />}
              <span>{opt.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Workspace compartido */}
      <ReviewAiWorkspace slug={activeSlug} mode="founder" />
    </div>
  )
}
