'use client'

import React, { useMemo, useState } from 'react'
import {
  UserPlus,
  MessageCircle,
  Phone,
  Instagram,
  Share2,
  Check,
  QrCode,
  Globe,
  Copy,
  Maximize2,
  X,
  ArrowUpRight,
  MapPin,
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
  const [qrExpanded, setQrExpanded] = useState(false)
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

  const handleCopy = async (e: React.MouseEvent, value: string, which: 'es' | 'wa') => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(value)
      setCopiedPhone(which)
      setTimeout(() => setCopiedPhone((prev) => (prev === which ? null : prev)), 1800)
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
          text: 'Te dejo mi tarjeta de contacto y la demo de Fluxo:',
          url: shareUrl,
        })
        return
      } catch {
        // user cancelled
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
      className="min-h-[100dvh] flex items-center justify-center p-3.5 sm:p-6 font-sans antialiased selection:bg-blue-600 selection:text-white"
      style={{
        backgroundColor: '#DDE3EC',
        backgroundImage:
          'radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px), linear-gradient(160deg, #EEF2F7 0%, #D5DDE8 100%)',
        backgroundSize: '20px 20px, 100% 100%',
      }}
    >
      {/* Tarjeta Física tipo Apple Wallet Pass */}
      <article
        data-testid="founder-contact-card"
        className="w-full max-w-[392px] rounded-[30px] overflow-hidden shadow-[0_28px_70px_-18px_rgba(15,23,42,0.34),0_6px_18px_-6px_rgba(15,23,42,0.14)] ring-1 ring-slate-900/10"
      >
        {/* MITAD SUPERIOR — Placa mate grafito editorial (identidad) */}
        <header
          className="relative px-6 pt-5 pb-6 text-white overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #131B2E 0%, #0B111E 62%, #0F172A 100%)',
          }}
        >
          {/* Textura sutil de micro-línea diagonal industrial */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 14px)',
            }}
          />
          {/* Acento de marca Fluxo Royal Blue muy contenido en la esquina */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full blur-3xl opacity-35"
            style={{ background: '#2563EB' }}
          />

          <div className="relative">
            {/* Barra superior de pase: Logo + Marca + Ubicación */}
            <div className="flex items-center justify-between gap-2 mb-5">
              <div className="inline-flex items-center gap-2.5">
                <FluxoLogo size={32} />
                <div className="leading-none">
                  <span className="block text-[11px] font-black tracking-[0.18em] text-white uppercase">
                    FLUXO
                  </span>
                  <span className="block text-[9.5px] font-medium tracking-[0.06em] text-slate-400 mt-0.5">
                    GASTRONOMIC SYSTEM
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/10 text-[10px] font-semibold text-slate-200 tracking-wide">
                <MapPin className="w-2.5 h-2.5 text-blue-400" />
                <span>Santiago · Noia</span>
              </span>
            </div>

            {/* Nombre editorial asimétrico (alineado a la izquierda, cero plantilla genérica) */}
            <div className="text-left">
              <h1 className="text-[26px] font-black tracking-[-0.03em] text-white leading-[1.08]">
                {FOUNDER_CONTACT.fullName}
              </h1>
              <p className="text-[12.5px] font-semibold text-blue-300 mt-1">
                Fundador · Digitalización para Hostelería
              </p>
              <p className="text-[12px] text-slate-300/85 leading-snug mt-2 max-w-[310px]">
                Cartas QR en movimiento, pantallas de televisión y expositores de reseñas Google.
              </p>
            </div>
          </div>
        </header>

        {/* LÍNEA DE PERFORACIÓN TIPO PASE FÍSICO (muescas laterales reales) */}
        <div className="relative h-5 bg-white flex items-center">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-2.5"
            style={{ backgroundColor: '#0F172A' }}
          />
          <div
            aria-hidden="true"
            className="relative z-10 w-full border-t-[1.5px] border-dashed border-slate-300 mx-5"
          />
          {/* Muesca semicircular izquierda */}
          <span
            aria-hidden="true"
            className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full z-20"
            style={{ backgroundColor: '#DDE3EC', boxShadow: 'inset -2px 0 3px rgba(15,23,42,0.08)' }}
          />
          {/* Muesca semicircular derecha */}
          <span
            aria-hidden="true"
            className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full z-20"
            style={{ backgroundColor: '#DDE3EC', boxShadow: 'inset 2px 0 3px rgba(15,23,42,0.08)' }}
          />
        </div>

        {/* MITAD INFERIOR — Papel blanco táctil de alta legibilidad */}
        <div className="bg-white px-5 pt-2 pb-5 text-slate-900">
          {/* Selector sobrio estilo iOS + Botón Ampliar QR */}
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/80">
              <button
                type="button"
                onClick={() => setQrMode('vcard')}
                data-testid="qr-mode-vcard"
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                  qrMode === 'vcard'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <QrCode className="w-3 h-3" />
                <span>Agendar directo</span>
              </button>
              <button
                type="button"
                onClick={() => setQrMode('web')}
                data-testid="qr-mode-web"
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                  qrMode === 'web'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Globe className="w-3 h-3" />
                <span>Tarjeta web</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setQrExpanded(true)}
              data-testid="btn-expand-qr"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 text-slate-700 transition cursor-pointer"
              title="Ampliar QR a pantalla completa para escanear desde lejos"
              aria-label="Ampliar código QR"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* QR limpio enmarcado con 4 escuadras arquitectónicas Fluxo Blue */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setQrExpanded(true)}
              className="group relative p-3.5 rounded-2xl bg-slate-50/70 border border-slate-200/90 transition hover:border-blue-300 cursor-pointer"
              title="Pulsa para ampliar el QR"
            >
              {/* 4 escuadras de visor fotográfico */}
              <span className="pointer-events-none absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-blue-600 rounded-tl-md" />
              <span className="pointer-events-none absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-blue-600 rounded-tr-md" />
              <span className="pointer-events-none absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-blue-600 rounded-bl-md" />
              <span className="pointer-events-none absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-blue-600 rounded-br-md" />

              <InlineQrSvg
                value={qrValue}
                size={172}
                ariaLabel={
                  qrMode === 'vcard'
                    ? 'QR vCard para agendar a Emiliano Gomez directamente'
                    : 'QR enlace a la tarjeta web de Emiliano Gomez'
                }
              />
            </button>

            <p className="text-[11.5px] font-medium text-slate-500 mt-2.5 text-center">
              {qrMode === 'vcard'
                ? 'Apunta con la cámara · Guarda mi contacto sin internet'
                : 'Escanea para abrir esta tarjeta con WhatsApp y demo'}
            </p>
          </div>

          {/* Botón Principal Autoritativo (estilo Apple Pay / Wallet) */}
          <a
            href="/api/contact/vcard"
            data-testid="btn-save-vcard"
            className="mt-4 w-full py-3.5 px-4 rounded-2xl bg-slate-950 hover:bg-slate-800 active:scale-[0.985] text-white text-[14px] font-bold flex items-center justify-center gap-2 shadow-lg shadow-slate-950/15 transition"
          >
            <UserPlus className="w-4 h-4 text-blue-400" />
            <span>Guardar contacto en el móvil</span>
          </a>

          {/* Bento Grid Asimétrico: WhatsApp + Llamar España lado a lado */}
          <div className="grid grid-cols-2 gap-2.5 mt-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-3 rounded-2xl bg-emerald-50/75 hover:bg-emerald-50 border border-emerald-200/80 transition text-left flex flex-col justify-between min-h-[78px]"
            >
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                  <MessageCircle className="w-3.5 h-3.5" />
                </span>
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, FOUNDER_CONTACT.whatsappDisplay, 'wa')}
                  className="p-1.5 rounded-lg bg-white/80 hover:bg-white border border-emerald-200/80 text-emerald-700 transition cursor-pointer"
                  title="Copiar WhatsApp"
                  aria-label="Copiar WhatsApp"
                >
                  {copiedPhone === 'wa' ? (
                    <Check className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
              <div className="mt-2">
                <span className="block text-[12px] font-extrabold text-slate-900 leading-tight">
                  WhatsApp
                </span>
                <span className="block text-[10.5px] font-mono font-semibold text-emerald-700 mt-0.5 truncate">
                  {copiedPhone === 'wa' ? '¡Copiado!' : FOUNDER_CONTACT.whatsappDisplay}
                </span>
              </div>
            </a>

            <a
              href={`tel:${FOUNDER_CONTACT.phoneSpainRaw}`}
              className="group relative p-3 rounded-2xl bg-blue-50/70 hover:bg-blue-50 border border-blue-200/80 transition text-left flex flex-col justify-between min-h-[78px]"
            >
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, FOUNDER_CONTACT.phoneSpainDisplay, 'es')}
                  className="p-1.5 rounded-lg bg-white/80 hover:bg-white border border-blue-200/80 text-blue-700 transition cursor-pointer"
                  title="Copiar teléfono España"
                  aria-label="Copiar teléfono España"
                >
                  {copiedPhone === 'es' ? (
                    <Check className="w-3 h-3 text-blue-600" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
              <div className="mt-2">
                <span className="block text-[12px] font-extrabold text-slate-900 leading-tight">
                  Llamar (ES)
                </span>
                <span className="block text-[10.5px] font-mono font-semibold text-blue-700 mt-0.5 truncate">
                  {copiedPhone === 'es' ? '¡Copiado!' : FOUNDER_CONTACT.phoneSpainDisplay}
                </span>
              </div>
            </a>
          </div>

          {/* Banner destacado hacia la Demo en Vivo */}
          <a
            href="/demo"
            className="mt-2.5 w-full p-3 rounded-2xl bg-slate-50 hover:bg-slate-100/90 border border-slate-200/90 flex items-center justify-between gap-2 transition group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4 text-blue-600" />
              </span>
              <div className="text-left min-w-0">
                <span className="block text-[12.5px] font-extrabold text-slate-900 leading-tight">
                  Ver demo interactiva de Fluxo
                </span>
                <span className="block text-[10.5px] text-slate-500 truncate mt-0.5">
                  Carta QR · Pantalla TV · Reseñas Google
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 transition" />
          </a>

          {/* Fila inferior: Instagram + Compartir */}
          <div className="grid grid-cols-2 gap-2.5 mt-2.5">
            <a
              href={FOUNDER_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[12px] font-bold flex items-center justify-center gap-1.5 transition"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-600 shrink-0" />
              <span className="truncate">@{FOUNDER_CONTACT.instagramHandle}</span>
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[12px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              {shareFeedback ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              ) : (
                <Share2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              )}
              <span>{shareFeedback || 'Compartir'}</span>
            </button>
          </div>
        </div>
      </article>

      {/* Modal Escaneo Rápido a Pantalla Completa (máximo contraste en bares oscuros o terrazas) */}
      {qrExpanded && (
        <div
          data-testid="qr-fullscreen-modal"
          onClick={() => setQrExpanded(false)}
          className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center p-6 text-slate-950 animate-in fade-in duration-150"
        >
          <button
            type="button"
            onClick={() => setQrExpanded(false)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
            aria-label="Cerrar modo escaneo"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center text-center max-w-xs w-full"
          >
            <div className="inline-flex items-center gap-2 mb-3">
              <FluxoLogo size={28} />
              <span className="text-xs font-black tracking-[0.16em] uppercase text-slate-900">
                FLUXO
              </span>
            </div>

            <h2 className="text-xl font-black tracking-tight text-slate-950">
              {FOUNDER_CONTACT.fullName}
            </h2>
            <p className="text-xs font-medium text-slate-500 mt-1 mb-5">
              {qrMode === 'vcard'
                ? 'Apunta con tu cámara para añadir mi contacto'
                : 'Escanea para abrir mi tarjeta web y demo'}
            </p>

            <div className="p-4 rounded-3xl bg-white border-2 border-slate-900/10 shadow-xl">
              <InlineQrSvg value={qrValue} size={260} />
            </div>

            <div className="mt-5 inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setQrMode('vcard')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  qrMode === 'vcard' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                Agendar directo
              </button>
              <button
                type="button"
                onClick={() => setQrMode('web')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  qrMode === 'web' ? 'bg-blue-600 text-white' : 'text-slate-600'
                }`}
              >
                Tarjeta web
              </button>
            </div>

            <button
              type="button"
              onClick={() => setQrExpanded(false)}
              className="mt-6 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              Toca fuera para volver
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
