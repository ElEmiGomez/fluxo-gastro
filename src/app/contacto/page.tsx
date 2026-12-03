'use client'

import React, { useMemo, useState } from 'react'
import {
  UserPlus,
  MessageCircle,
  Phone,
  Globe,
  Instagram,
  Share2,
  Check,
  QrCode,
  Sparkles,
  Copy,
} from 'lucide-react'
import { FluxoLogo } from '@/components/common/FluxoLogo'
import { InlineQrSvg } from '@/components/contact/InlineQrSvg'
import {
  FOUNDER_CONTACT,
  buildFounderVCard,
  getFounderWhatsappUrl,
} from '@/lib/contact/founder-contact'

export default function ContactoPage() {
  const [qrMode, setQrMode] = useState<'vcard' | 'web'>('vcard')
  const [shareFeedback, setShareFeedback] = useState<string | null>(null)
  const [copiedPhone, setCopiedPhone] = useState<'es' | 'wa' | null>(null)

  const qrValue = useMemo(() => {
    if (qrMode === 'vcard') {
      return buildFounderVCard(true)
    }
    if (typeof window !== 'undefined' && window.location.origin) {
      return `${window.location.origin}/contacto`
    }
    return FOUNDER_CONTACT.contactCardUrl
  }, [qrMode])

  const whatsappUrl = useMemo(() => getFounderWhatsappUrl(), [])

  const handleCopy = async (value: string, which: 'es' | 'wa') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedPhone(which)
      setTimeout(() => setCopiedPhone((prev) => (prev === which ? null : prev)), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  const handleShare = async () => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.href : FOUNDER_CONTACT.contactCardUrl
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${FOUNDER_CONTACT.fullName} · ${FOUNDER_CONTACT.organization}`,
          text: 'Te dejo mi contacto y la demo de Fluxo:',
          url: shareUrl,
        })
        return
      } catch {
        // user cancelled share
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl)
      setShareFeedback('Enlace copiado')
      setTimeout(() => setShareFeedback(null), 2200)
    } catch {
      // ignore
    }
  }

  return (
    <main
      className="min-h-[100dvh] flex items-center justify-center p-4 sm:p-6 text-[#f8fafc] font-sans"
      style={{
        background: 'radial-gradient(circle at top, #0f1c2e 0%, #05070a 65%)',
      }}
    >
      <section
        data-testid="founder-contact-card"
        className="w-full max-w-[400px] rounded-[26px] bg-[#0c1118] px-5 py-7 text-center relative overflow-hidden"
        style={{
          border: '1px solid rgba(0, 255, 136, 0.28)',
          boxShadow:
            '0 0 28px rgba(0, 255, 136, 0.14), 0 20px 50px rgba(0, 0, 0, 0.65)',
        }}
      >
        {/* Resplandor superior sutil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-60 h-32 rounded-full blur-3xl opacity-20"
          style={{ background: 'linear-gradient(90deg, #00ff88, #00e5ff)' }}
        />

        {/* Identidad */}
        <div className="relative flex flex-col items-center">
          <div className="mb-3">
            <FluxoLogo size={42} />
          </div>

          <h1 className="text-[23px] font-extrabold tracking-tight text-[#f8fafc] leading-tight">
            {FOUNDER_CONTACT.fullName}
          </h1>

          <p
            className="text-[13.5px] font-bold mt-1"
            style={{
              color: '#00ff88',
              textShadow: '0 0 12px rgba(0, 255, 136, 0.45)',
            }}
          >
            FLUXO · Digitalización Gastronómica
          </p>

          <p className="text-[12.5px] text-slate-400 leading-relaxed mt-2 mb-4 max-w-[330px]">
            {FOUNDER_CONTACT.bio}
          </p>

          {/* Selector de modo QR: Agendar directo (vCard offline) vs Tarjeta web */}
          <div className="inline-flex items-center p-1 rounded-full bg-white/[0.05] border border-white/10 mb-3.5">
            <button
              type="button"
              onClick={() => setQrMode('vcard')}
              data-testid="qr-mode-vcard"
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1 ${
                qrMode === 'vcard'
                  ? 'bg-[#00ff88] text-[#03110a] shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <QrCode className="w-3 h-3" />
              <span>Agendar directo</span>
            </button>
            <button
              type="button"
              onClick={() => setQrMode('web')}
              data-testid="qr-mode-web"
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1 ${
                qrMode === 'web'
                  ? 'bg-[#00e5ff] text-[#03110a] shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Tarjeta web</span>
            </button>
          </div>

          {/* Marco del QR con glow neón */}
          <div
            className="inline-block bg-white p-3 rounded-[20px] mb-2.5"
            style={{
              border: `2px solid ${qrMode === 'vcard' ? '#00ff88' : '#00e5ff'}`,
              boxShadow:
                qrMode === 'vcard'
                  ? '0 0 18px rgba(0, 255, 136, 0.35), 0 0 36px rgba(0, 229, 255, 0.14)'
                  : '0 0 18px rgba(0, 229, 255, 0.38), 0 0 36px rgba(0, 255, 136, 0.14)',
            }}
          >
            <InlineQrSvg
              value={qrValue}
              size={188}
              ariaLabel={
                qrMode === 'vcard'
                  ? 'QR vCard para agendar a Emiliano Gómez directamente'
                  : 'QR enlace a la tarjeta web de Emiliano Gómez'
              }
            />
          </div>

          <p className="text-[12px] font-medium text-[#00e5ff] mb-5">
            {qrMode === 'vcard'
              ? 'Escanea con la cámara (iPhone / Android) para agendarme al instante'
              : 'Escanea para abrir esta tarjeta con WhatsApp y demo en vivo'}
          </p>

          {/* CTA Principal: Descarga nativa .vcf (abre "Añadir contacto" en iPhone y Android) */}
          <a
            href="/api/contact/vcard"
            data-testid="btn-save-vcard"
            className="w-full rounded-[14px] py-3.5 px-4 text-[15px] font-extrabold text-[#03110a] flex items-center justify-center gap-2 transition active:scale-[0.98] mb-3"
            style={{
              background: 'linear-gradient(90deg, #00ff88, #00e5ff)',
              boxShadow: '0 0 20px rgba(0, 255, 136, 0.35)',
            }}
          >
            <UserPlus className="w-4.5 h-4.5" />
            <span>Guardar contacto en el móvil</span>
          </a>

          {/* Enlaces directos */}
          <div className="w-full flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white/[0.04] hover:border-[#00e5ff] border border-white/10 rounded-[14px] py-3 px-4 text-[13.5px] font-semibold text-white flex items-center justify-between transition"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#00ff88]" />
                <span>WhatsApp directo</span>
              </span>
              <span className="text-[12px] text-[#00e5ff] font-bold">Escribir →</span>
            </a>

            <a
              href={`tel:${FOUNDER_CONTACT.phoneSpainRaw}`}
              className="w-full bg-white/[0.04] hover:border-[#00e5ff] border border-white/10 rounded-[14px] py-3 px-4 text-[13.5px] font-semibold text-white flex items-center justify-between transition"
            >
              <span className="inline-flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00e5ff]" />
                <span>Llamar (España)</span>
              </span>
              <span className="text-[12px] text-slate-300 font-mono">
                {FOUNDER_CONTACT.phoneSpainDisplay}
              </span>
            </a>

            <a
              href="/demo"
              className="w-full bg-white/[0.04] hover:border-[#00e5ff] border border-white/10 rounded-[14px] py-3 px-4 text-[13.5px] font-semibold text-white flex items-center justify-between transition"
            >
              <span className="inline-flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#00e5ff]" />
                <span>Ver demo de Fluxo</span>
              </span>
              <span className="text-[12px] text-[#00e5ff] font-bold">Web →</span>
            </a>

            <a
              href={FOUNDER_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white/[0.04] hover:border-[#00e5ff] border border-white/10 rounded-[14px] py-3 px-4 text-[13.5px] font-semibold text-white flex items-center justify-between transition"
            >
              <span className="inline-flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-pink-400" />
                <span>Instagram</span>
              </span>
              <span className="text-[12px] text-[#00e5ff] font-semibold">
                @{FOUNDER_CONTACT.instagramHandle}
              </span>
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="w-full bg-white/[0.04] hover:border-[#00e5ff] border border-white/10 rounded-[14px] py-3 px-4 text-[13.5px] font-semibold text-white flex items-center justify-between transition cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5">
                {shareFeedback ? (
                  <Check className="w-4 h-4 text-[#00ff88]" />
                ) : (
                  <Share2 className="w-4 h-4 text-slate-300" />
                )}
                <span>{shareFeedback || 'Compartir tarjeta'}</span>
              </span>
              <span className="text-[12px] text-[#00e5ff] font-bold">Enviar ↗</span>
            </button>
          </div>

          {/* Copia rápida de números */}
          <div className="w-full mt-3 pt-3 border-t border-white/10 flex items-center justify-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => handleCopy(FOUNDER_CONTACT.phoneSpainDisplay, 'es')}
              className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-mono text-slate-300 inline-flex items-center gap-1 cursor-pointer"
            >
              {copiedPhone === 'es' ? (
                <Check className="w-3 h-3 text-[#00ff88]" />
              ) : (
                <Copy className="w-3 h-3 text-slate-400" />
              )}
              <span>{copiedPhone === 'es' ? 'Copiado ES' : FOUNDER_CONTACT.phoneSpainDisplay}</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopy(FOUNDER_CONTACT.whatsappDisplay, 'wa')}
              className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-mono text-emerald-300 inline-flex items-center gap-1 cursor-pointer"
            >
              {copiedPhone === 'wa' ? (
                <Check className="w-3 h-3 text-[#00ff88]" />
              ) : (
                <Copy className="w-3 h-3 text-emerald-400" />
              )}
              <span>{copiedPhone === 'wa' ? 'Copiado WA' : `WA ${FOUNDER_CONTACT.whatsappDisplay}`}</span>
            </button>
          </div>

          <footer className="mt-4 text-[11.5px] text-slate-500">
            {FOUNDER_CONTACT.location}
          </footer>
        </div>
      </section>
    </main>
  )
}
