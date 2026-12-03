export const FOUNDER_CONTACT = {
  firstName: 'Emiliano',
  lastName: 'Gomez',
  fullName: 'Emiliano Gomez',
  organization: 'Fluxo',
  companyFull: 'Fluxo — Digitalización Gastronómica',
  title: 'Fundador · Digitalización Gastronómica',
  bio: 'Cartas QR interactivas, pantallas digitales y expositores de reseñas Google para hostelería.',
  phoneSpainDisplay: '+34 711 573 870',
  phoneSpainRaw: '+34711573870',
  whatsappDisplay: '+54 358 518 7430',
  whatsappVcard: '+5493585187430',
  whatsappWaMe: '5493585187430',
  email: 'contactofluxosystem@gmail.com',
  website: 'https://fluxo-gastro.vercel.app',
  contactCardUrl: 'https://fluxo-gastro.vercel.app/contacto',
  demoUrl: 'https://fluxo-gastro.vercel.app/demo',
  instagramHandle: 'emilianogomezn',
  instagramUrl: 'https://instagram.com/emilianogomezn',
  location: 'Santiago de Compostela · Noia',
  note: 'Fluxo — Cartas QR interactivas, pantallas digitales y expositores de reseñas Google para hostelería.',
} as const

/**
 * Genera una ficha vCard 3.0 con saltos CRLF (\r\n) compatible con iPhone (iOS)
 * y Android, incluyendo tanto el teléfono de llamadas (España) como WhatsApp.
 */
export function buildFounderVCard(compactForQr = false): string {
  // Usar String.fromCharCode(13, 10) evita que SWC/Terser convierta '\r\n' en LF al minificar template literals
  const CRLF = String.fromCharCode(13, 10)
  if (compactForQr) {
    // Formato compacto para que el QR tenga módulos grandes y escanee al instante en bares con poca luz
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${FOUNDER_CONTACT.lastName};${FOUNDER_CONTACT.firstName};;;`,
      `FN:${FOUNDER_CONTACT.fullName} - ${FOUNDER_CONTACT.organization}`,
      `ORG:${FOUNDER_CONTACT.organization}`,
      `TEL;TYPE=CELL:${FOUNDER_CONTACT.phoneSpainRaw}`,
      `TEL;TYPE=WORK:${FOUNDER_CONTACT.whatsappVcard}`,
      `EMAIL:${FOUNDER_CONTACT.email}`,
      `URL:${FOUNDER_CONTACT.website}`,
      'END:VCARD',
    ].join(CRLF)
  }

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${FOUNDER_CONTACT.lastName};${FOUNDER_CONTACT.firstName};;;`,
    `FN:${FOUNDER_CONTACT.fullName} (${FOUNDER_CONTACT.organization})`,
    `ORG:${FOUNDER_CONTACT.organization}`,
    `TITLE:${FOUNDER_CONTACT.title}`,
    `item1.TEL;TYPE=CELL,VOICE:${FOUNDER_CONTACT.phoneSpainRaw}`,
    'item1.X-ABLabel:Llamadas España',
    `item2.TEL;TYPE=CELL:${FOUNDER_CONTACT.whatsappVcard}`,
    'item2.X-ABLabel:WhatsApp',
    `EMAIL;TYPE=INTERNET:${FOUNDER_CONTACT.email}`,
    `URL:${FOUNDER_CONTACT.website}`,
    'ADR;TYPE=WORK:;;Santiago de Compostela / Noia;A Coruña;;Galicia;España',
    `NOTE:${FOUNDER_CONTACT.note}`,
    'END:VCARD',
  ]
  return lines.join(CRLF)
}

export function getFounderWhatsappUrl(customMessage?: string): string {
  const text =
    customMessage ||
    'Hola Emiliano, nos vimos recién en el local. Te escribo por Fluxo.'
  return `https://wa.me/${FOUNDER_CONTACT.whatsappWaMe}?text=${encodeURIComponent(text)}`
}
