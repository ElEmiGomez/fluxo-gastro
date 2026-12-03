'use client'

import React, { useMemo, useState } from 'react'
import {
  X,
  QrCode,
  Globe,
  MessageCircle,
  UserPlus,
  ExternalLink,
  Copy,
  Check,
  Phone,
  MapPin,
} from 'lucide-react'
import { FluxoLogo } from '@/components/common/FluxoLogo'
import { InlineQrSvg } from '@/components/contact/InlineQrSvg'
import {
  FOUNDER_CONTACT,
  buildFounderVCard,
  getFounderWhatsappUrl,
} from '@/lib/contact/founder-contact'

interface CRMContactCardModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CRMContactCardModal({ isOpen, onClose }: CRMContactCardModalProps) {
  const [qrMode, setQrMode] = useState<'vcard' | 'web'>('vcard')
  const [copiedField, setCopiedField] = useState<'es' | 'wa' | null>(null)

  const qrValue = useMemo(() => {
    if (qrMode === 'vcard') return buildFounderVCard(true)
    if (typeof window !== 'undefined' && window.location.origin) {
      return `${window.location.origin}/contacto`
    }
    return FOUNDER_CONTACT.contactCardUrl
  }, [qrMode])

  if (!isOpen) return null

  const whatsappUrl = getFounderWhatsappUrl()

  const handleCopy = async (val: string, field: 'es' | 'wa') => {
    try {
      await navigator.clipboard.writeText(val)
      setCopiedField(field)
      setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000)
    } catch {
      // ignore
    }
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-3 sm:p-4 animate-apple-fade-in select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[376px] rounded-[28px] overflow-hidden shadow-2xl ring-1 ring-white/15 flex flex-col"
      >
        {/* Cabecera física mate grafito (coherente con /contacto) */}
        <div
          className="relative px-5 pt-4 pb-5 text-white overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #131B2E 0%, #0B111E 65%, #0F172A 100%)',
          }}
        >
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2.5">
              <FluxoLogo size={30} />
              <div className="leading-none">
                <span className="block text-[10.5px] font-black tracking-[0.16em] uppercase">
                  FLUXO
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 mt-0.5">
                  <MapPin className="w-2.5 h-2.5 text-blue-400" /> Santiago · Noia
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Cerrar tarjeta"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h3 className="font-black text-xl tracking-tight text-white leading-tight">
            {FOUNDER_CONTACT.fullName}
          </h3>
          <p className="text-[11.5px] font-semibold text-blue-300 mt-0.5">
            Fundador · Digitalización para Hostelería
          </p>
        </div>

        {/* Línea de perforación */}
        <div className="relative h-4 bg-white flex items-center">
          <div className="absolute inset-x-0 top-0 h-2 bg-[#0F172A]" />
          <div className="relative z-10 w-full border-t-[1.5px] border-dashed border-slate-300 mx-4" />
        </div>

        {/* Cuerpo blanco de alta legibilidad */}
        <div className="bg-white px-5 pt-2 pb-5 text-slate-900 flex flex-col items-center text-center space-y-3">
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => setQrMode('vcard')}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1 ${
                qrMode === 'vcard'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <QrCode className="w-3 h-3" />
              <span>Agendar directo</span>
            </button>
            <button
              type="button"
              onClick={() => setQrMode('web')}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1 ${
                qrMode === 'web'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Globe className="w-3 h-3" />
              <span>Tarjeta web</span>
            </button>
          </div>

          <div className="relative p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-blue-600 rounded-tl-sm" />
            <span className="pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-blue-600 rounded-tr-sm" />
            <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-blue-600 rounded-bl-sm" />
            <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-blue-600 rounded-br-sm" />
            <InlineQrSvg value={qrValue} size={172} />
          </div>

          <p className="text-[11px] font-medium text-slate-500">
            {qrMode === 'vcard'
              ? 'Apunta con la cámara · Guarda contacto sin internet'
              : 'Escanea para abrir /contacto con WhatsApp y demo'}
          </p>

          <div className="w-full grid grid-cols-2 gap-2 text-left">
            <button
              type="button"
              onClick={() => handleCopy(FOUNDER_CONTACT.phoneSpainDisplay, 'es')}
              className="p-2.5 rounded-xl bg-blue-50/70 hover:bg-blue-50 border border-blue-200/80 transition cursor-pointer"
            >
              <span className="text-[10px] font-bold text-blue-700 flex items-center justify-between">
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-2.5 h-2.5" /> España
                </span>
                {copiedField === 'es' ? (
                  <Check className="w-3 h-3 text-blue-600" />
                ) : (
                  <Copy className="w-3 h-3 text-blue-400" />
                )}
              </span>
              <span className="font-mono text-[11px] font-bold text-slate-900 block mt-0.5">
                {FOUNDER_CONTACT.phoneSpainDisplay}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopy(FOUNDER_CONTACT.whatsappDisplay, 'wa')}
              className="p-2.5 rounded-xl bg-emerald-50/75 hover:bg-emerald-50 border border-emerald-200/80 transition cursor-pointer"
            >
              <span className="text-[10px] font-bold text-emerald-700 flex items-center justify-between">
                <span>WhatsApp</span>
                {copiedField === 'wa' ? (
                  <Check className="w-3 h-3 text-emerald-600" />
                ) : (
                  <Copy className="w-3 h-3 text-emerald-500" />
                )}
              </span>
              <span className="font-mono text-[11px] font-bold text-slate-900 block mt-0.5">
                {FOUNDER_CONTACT.whatsappDisplay}
              </span>
            </button>
          </div>

          <div className="w-full space-y-2 pt-0.5">
            <a
              href="/api/contact/vcard"
              className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95"
            >
              <UserPlus className="w-3.5 h-3.5 text-blue-400" />
              <span>Guardar contacto (.vcf)</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp</span>
              </a>

              <a
                href="/contacto"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                <span>Abrir /contacto</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
