'use client'

import React, { useState } from 'react'
import { X, Plus, Store, MapPin, User, Phone, MessageSquare, DollarSign, Sparkles } from 'lucide-react'
import {
  CRMCity,
  CRMICP,
  CRMLead,
  CRMPlan,
  CRMStatus,
  CRM_PLAN_LADDER,
  PLAN_PRICING,
  REVIEW_STAND_PRICE_EUR,
  isOneTimePlan,
} from '@/types/crm.types'

interface CRMQuickAddModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (newLead: Omit<CRMLead, 'id' | 'created_at' | 'updated_at'>) => Promise<void>
  defaultCity?: string
  availableCities?: string[]
  existingZones?: string[]
}

const DEFAULT_KNOWN_CITIES = ['Santiago de Compostela', 'Noia', 'A Coruña', 'Vigo', 'Pontevedra']
const CITY_ZONES_PRESETS: Record<string, string[]> = {
  'Santiago de Compostela': ['Zona Vella', 'San Pedro', 'Ensanche'],
  'Noia': ['Centro', 'Casco Histórico', 'Alameda', 'Malecón de San Lázaro', 'Cantón', 'Periferia', 'Curro'],
}

export function CRMQuickAddModal({
  isOpen,
  onClose,
  onSave,
  defaultCity = 'Santiago de Compostela',
  availableCities = DEFAULT_KNOWN_CITIES,
  existingZones = [],
}: CRMQuickAddModalProps) {
  const [name, setName] = useState('')
  const [selectedCityOption, setSelectedCityOption] = useState<string>(defaultCity)
  const [customCity, setCustomCity] = useState('')
  const [selectedZoneOption, setSelectedZoneOption] = useState<string>(
    CITY_ZONES_PRESETS[defaultCity]?.[0] || 'Centro'
  )
  const [customZone, setCustomZone] = useState('')
  const [address, setAddress] = useState('')

  const isCustomCity = selectedCityOption === '__custom_city__'
  const isCustomZone = selectedZoneOption === '__custom_zone__'

  const activeCity = isCustomCity ? customCity.trim() || 'Nueva Ciudad' : selectedCityOption
  const activeZone = isCustomZone ? customZone.trim() || 'Centro' : selectedZoneOption

  const cityZones = Array.from(
    new Set([
      ...(CITY_ZONES_PRESETS[selectedCityOption] || []),
      ...existingZones,
      'Centro',
    ])
  )
  const [icpSegment, setIcpSegment] = useState<CRMICP>('A')
  const [targetPlan, setTargetPlan] = useState<CRMPlan>('carta_15')
  const [status, setStatus] = useState<CRMStatus>('lead_por_visitar')
  const [contactName, setContactName] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [score, setScore] = useState(7.5)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('El nombre del establecimiento es obligatorio')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      await onSave({
        name: name.trim(),
        city: activeCity,
        address: address.trim() || activeCity,
        zone: activeZone,
        icp_segment: icpSegment,
        contact_name: contactName.trim() || null,
        contact_phone: contactPhone.trim() || null,
        contact_whatsapp: contactPhone.trim() || null,
        instagram: null,
        google_rating: null,
        google_reviews_count: null,
        score: score,
        status: status,
        target_plan: targetPlan,
        mrr_projected: PLAN_PRICING[targetPlan] ?? 15,
        review_stand_mode: isOneTimePlan(targetPlan) ? 'standalone_20' : null,
        review_stand_fee_eur: isOneTimePlan(targetPlan) ? REVIEW_STAND_PRICE_EUR : null,
        pilot_start_date: status === 'piloto_14_dias' ? new Date().toISOString().split('T')[0] : null,
        pilot_end_date: status === 'piloto_14_dias' ? new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0] : null,
        last_visit_date: status !== 'lead_por_visitar' ? new Date().toISOString() : null,
        next_contact_date: null,
        notes: notes.trim() || null,
        lost_reason: null,
      })

      // Reset
      setName('')
      setAddress('')
      setContactName('')
      setContactPhone('')
      setNotes('')
      onClose()
    } catch (err: any) {
      setError(err.message || 'Error al guardar el nuevo local')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-apple-fade-in">
      <div className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-800 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Cabecera */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Nuevo Local en Prospección</h3>
              <p className="text-xs text-slate-400">Captura rápida a pie de calle (30 segundos)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4 flex-1">
          {error && (
            <div className="p-3 text-xs bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Nombre del Local *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Mesón O Galo"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Ciudad y Zona (100% extensible a cualquier ciudad nueva) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Ciudad
              </label>
              {!isCustomCity ? (
                <div className="space-y-1">
                  <select
                    value={selectedCityOption}
                    onChange={(e) => {
                      const val = e.target.value
                      setSelectedCityOption(val)
                      if (val !== '__custom_city__') {
                        const defaultZone = CITY_ZONES_PRESETS[val]?.[0] || 'Centro'
                        setSelectedZoneOption(defaultZone)
                      }
                    }}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500 font-medium"
                  >
                    {availableCities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                    <option value="__custom_city__">➕ Escribir otra ciudad...</option>
                  </select>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    placeholder="Ej: A Coruña, Vigo..."
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-blue-500 text-sm text-white placeholder-slate-500 focus:outline-none font-medium"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCityOption(defaultCity)
                      setCustomCity('')
                    }}
                    className="px-2.5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs shrink-0"
                    title="Volver a lista de ciudades"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Zona / Barrio
              </label>
              {!isCustomZone ? (
                <div className="space-y-1">
                  <select
                    value={selectedZoneOption}
                    onChange={(e) => setSelectedZoneOption(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500 font-medium"
                  >
                    {cityZones.map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                    <option value="__custom_zone__">➕ Escribir otra zona...</option>
                  </select>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={customZone}
                    onChange={(e) => setCustomZone(e.target.value)}
                    placeholder="Ej: Ensanche, Casco Vello..."
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-blue-500 text-sm text-white placeholder-slate-500 focus:outline-none font-medium"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedZoneOption(cityZones[0] || 'Centro')
                      setCustomZone('')
                    }}
                    className="px-2.5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs shrink-0"
                    title="Volver a lista de zonas"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Dirección */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Dirección o Calle
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={`Rúa Principal, 12 (${activeCity})`}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Segmento ICP y Plan Objetivo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Perfil de Cliente (ICP)
              </label>
              <select
                value={icpSegment}
                onChange={(e) => setIcpSegment(e.target.value as CRMICP)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
              >
                <option value="A">ICP A — Alta Aptitud (Alto volumen, marisco, terraza)</option>
                <option value="B">ICP B — Media Aptitud (Restaurante tradicional, menú del día)</option>
                <option value="C">ICP C — Básica (Cafetería, copas, ideal Carta QR)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Plan Objetivo (Escalera Comercial)
              </label>
              <select
                value={targetPlan}
                onChange={(e) => setTargetPlan(e.target.value as CRMPlan)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500 font-medium"
              >
                {CRM_PLAN_LADDER.map((pl) => (
                  <option key={pl.id} value={pl.id}>
                    {pl.step <= 4 ? `${pl.step}. ` : '★ '}
                    {pl.name} — {pl.priceText}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Contacto directo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Nombre de Contacto / Dueño
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Manuel / Dueño"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Teléfono / WhatsApp
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="654 321 000"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Estado inicial */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Estado Inicial en Pipeline
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'lead_por_visitar', label: 'Por Visitar' },
                { id: 'contactado', label: 'Contactado' },
                { id: 'piloto_14_dias', label: 'Piloto (14 Días)' },
              ].map((st) => (
                <button
                  type="button"
                  key={st.id}
                  onClick={() => setStatus(st.id as CRMStatus)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition text-center ${
                    status === st.id
                      ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/30'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notas de la visita */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Notas Rápidas de Calle / Puntos de Dolor
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej: Mucha cola en terraza los domingos. Carta plastificada vieja. Dueño receptivo a prueba de 14 días..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm transition shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Añadir Lead al CRM</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
