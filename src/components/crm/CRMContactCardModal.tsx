'use client'

import React, { useMemo, useState } from 'react'
import {
  X,
  QrCode,
  Sparkles,
  MessageCircle,
  UserPlus,
  ExternalLink,
  Copy,
  Check,
  Phone,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-3 sm:p-4 animate-apple-fade-in select-none">
      <div
        className="w-full max-w-sm rounded-[26px] bg-[#0c1118] text-white shadow-2xl overflow-hidden flex flex-col"
        style={{
          border: '1px solid rgba(0, 255, 136, 0.28)',
          boxShadow: '0 0 28px rgba(0, 255, 136, 0.16), 0 20px 50px rgba(0,0,0,0.7)',
        }}
      >
        {/* Cabecera */}
        <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FluxoLogo size={30} />
            <div>
              <h3 className="font-extrabold text-sm text-white leading-tight">
                {FOUNDER_CONTACT.fullName}
              </h3>
              <p className="text-[10.5px] font-bold text-[#00ff88]">
                FLUXO · Digitalización Gastronómica
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cuerpo con QR instantáneo */}
        <div className="p-5 flex flex-col items-center text-center space-y-3">
          {/* Toggle Agendar directo vs Tarjeta web */}
          <div className="inline-flex items-center p-1 rounded-full bg-white/[0.06] border border-white/10">
            <button
              type="button"
              onClick={() => setQrMode('vcard')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1 ${
                qrMode === 'vcard'
                  ? 'bg-[#00ff88] text-[#03110a]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <QrCode className="w-3 h-3" />
              <span>Agendar directo</span>
            </button>
            <button
              type="button"
              onClick={() => setQrMode('web')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1 ${
                qrMode === 'web'
                  ? 'bg-[#00e5ff] text-[#03110a]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Tarjeta web</span>
            </button>
          </div>

          {/* QR Vectorial local (0 ms, funciona sin internet) */}
          <div
            className="p-3 rounded-[20px] bg-white"
            style={{
              border: `2px solid ${qrMode === 'vcard' ? '#00ff88' : '#00e5ff'}`,
              boxShadow: '0 0 18px rgba(0, 255, 136, 0.3)',
            }}
          >
            <InlineQrSvg value={qrValue} size={184} />
          </div>

          <p className="text-[11px] font-medium text-[#00e5ff]">
            {qrMode === 'vcard'
              ? 'Escanea con la cámara para agendarme al instante (sin internet)'
              : 'Escanea para abrir /contacto con WhatsApp y demo'}
          </p>

          {/* Teléfonos con copia 1 toque */}
          <div className="w-full grid grid-cols-2 gap-2 text-left">
            <button
              type="button"
              onClick={() => handleCopy(FOUNDER_CONTACT.phoneSpainDisplay, 'es')}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition cursor-pointer"
            >
              <span className="text-[10px] text-slate-400 flex items-center justify-between">
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-2.5 h-2.5 text-[#00e5ff]" /> España
                </span>
                {copiedField === 'es' ? (
                  <Check className="w-3 h-3 text-[#00ff88]" />
                ) : (
                  <Copy className="w-3 h-3 text-slate-500" />
                )}
              </span>
              <span className="font-mono text-[11px] font-bold text-white block mt-0.5">
                {FOUNDER_CONTACT.phoneSpainDisplay}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopy(FOUNDER_CONTACT.whatsappDisplay, 'wa')}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition cursor-pointer"
            >
              <span className="text-[10px] text-emerald-400 flex items-center justify-between">
                <span>WhatsApp</span>
                {copiedField === 'wa' ? (
                  <Check className="w-3 h-3 text-[#00ff88]" />
                ) : (
                  <Copy className="w-3 h-3 text-slate-500" />
                )}
              </span>
              <span className="font-mono text-[11px] font-bold text-emerald-300 block mt-0.5">
                {FOUNDER_CONTACT.whatsappDisplay}
              </span>
            </button>
          </div>

          {/* Acciones */}
          <div className="w-full space-y-2 pt-1">
            <a
              href="/api/contact/vcard"
              className="w-full py-2.5 px-3 rounded-xl text-[#03110a] text-xs font-extrabold flex items-center justify-center gap-1.5 transition active:scale-95"
              style={{
                background: 'linear-gradient(90deg, #00ff88, #00e5ff)',
                boxShadow: '0 0 16px rgba(0, 255, 136, 0.3)',
              }}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Guardar contacto (.vcf)</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#00ff88]" />
                <span>WhatsApp</span>
              </a>

              <a
                href="/contacto"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#00e5ff]" />
                <span>Abrir /contacto</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
