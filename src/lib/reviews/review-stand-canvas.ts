/**
 * Renderizador a 300 DPI (Canvas 2D nativo) para descargar los expositores
 * de reseñas Google (Peana 10x15 cm y Tarjeta PVC 85.6x54 mm) listos para imprenta/librería.
 */

import { getQrMatrix, drawQrMatrix, downloadCanvasPng } from '@/lib/billing/print-canvas-renderer'

export type ReviewStandFormat = 'stand_10x15' | 'card_pvc'
export type ReviewStandLanguage = 'es' | 'gl' | 'bilingual'

export interface ReviewStandCanvasOptions {
  slug: string
  restaurantName: string
  targetUrl: string
  logoUrl?: string
  showLogo: boolean
  language: ReviewStandLanguage
  isDefaultTemplate?: boolean
  includeNfc?: boolean
}

// 300 DPI: 1 mm = 11.811 px
const PX_PER_MM = 300 / 25.4
const mm = (val: number) => Math.round(val * PX_PER_MM)

// Dimensiones exactas a 300 DPI
const STAND_W = mm(100) // 1181 px
const STAND_H = mm(150) // 1772 px
const PVC_W = mm(85.6)  // 1011 px
const PVC_H = mm(54)    // 638 px
const A4_LANDSCAPE_W = mm(297) // 3508 px
const A4_LANDSCAPE_H = mm(210) // 2480 px

const FONT_SANS = '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif'

function getCopy(language: ReviewStandLanguage, includeNfc: boolean) {
  if (!includeNfc) {
    return {
      es: {
        thanks: 'GRACIAS',
        subtitle: 'por ayudarnos a mejorar',
        importance: 'Tu opinión es muy importante para nosotros',
        actionPrompt: 'Escanea el código QR con tu cámara',
        backTitle: '¿CÓMO USARLO?',
        backSubtitle: 'Deja tu reseña en 5 segundos',
        step1Title: '1. Abre la cámara de tu móvil',
        step1Desc: 'Apunta al código QR de la cara delantera hasta que aparezca el enlace en pantalla.',
        step1Hint: 'Sin instalar apps · Compatible con iPhone y Android',
        step2Title: '2. Toca el enlace y valora',
        step2Desc: 'Pulsa la notificación de Google Maps, elige tus estrellas y comparte tu experiencia.',
        stepDone: 'Elige tus estrellas en Google y pulsa Publicar',
      },
      gl: {
        thanks: 'GRAZAS',
        subtitle: 'por axudarnos a mellorar',
        importance: 'A túa opinión é moi importante para nós',
        actionPrompt: 'Escanea o código QR coa túa cámara',
        backTitle: 'COMO USALO?',
        backSubtitle: 'Deixa a túa reseña en 5 segundos',
        step1Title: '1. Abre a cámara do teu móbil',
        step1Desc: 'Apunta ao código QR da cara dianteira ata que apareza a ligazón na pantalla.',
        step1Hint: 'Sen instalar apps · Compatible con iPhone e Android',
        step2Title: '2. Toca a ligazón e valora',
        step2Desc: 'Preme a notificación de Google Maps, elixe as túas estrelas e comparte a túa experiencia.',
        stepDone: 'Elixe as túas estrelas en Google e preme Publicar',
      },
      bilingual: {
        thanks: 'GRACIAS',
        subtitle: 'por ayudarnos a mejorar · por axudarnos a mellorar',
        importance: 'Tu opinión es muy importante para nosotros',
        actionPrompt: 'Escanea el QR · Escanea o QR',
        backTitle: '¿CÓMO USARLO? · COMO USALO?',
        backSubtitle: '5 segundos · Código QR',
        step1Title: '1. Abre la cámara · Abre a cámara',
        step1Desc: 'Apunta al código QR delantero con tu móvil hasta que aparezca el enlace.',
        step1Hint: 'Sin instalar apps · Sen instalar apps',
        step2Title: '2. Toca el enlace y publica',
        step2Desc: 'Abre Google Maps, elige tus estrellas y pulsa Publicar.',
        stepDone: 'Valora tu visita y pulsa Publicar · Grazas!',
      },
    }[language]
  }

  return {
    es: {
      thanks: 'GRACIAS',
      subtitle: 'por ayudarnos a mejorar',
      importance: 'Tu opinión es muy importante para nosotros',
      actionPrompt: 'Acerca tu móvil o escanea el QR',
      backTitle: '¿CÓMO USARLO?',
      backSubtitle: 'Deja tu reseña en 5 segundos',
      step1Title: '1. Con NFC (sin abrir cámara)',
      step1Desc: 'Acerca la parte trasera de tu móvil al centro de la cara delantera y pulsa la notificación.',
      step1Hint: 'iPhone: parte superior (cámara) · Android: centro trasero',
      step2Title: '2. Con Código QR (cámara)',
      step2Desc: 'Abre la cámara de tu móvil, apunta al código QR de la cara delantera y toca el enlace.',
      stepDone: 'Elige tus estrellas en Google y pulsa Publicar',
    },
    gl: {
      thanks: 'GRAZAS',
      subtitle: 'por axudarnos a mellorar',
      importance: 'A túa opinión é moi importante para nós',
      actionPrompt: 'Achega o teu móbil ou escanea o QR',
      backTitle: 'COMO USALO?',
      backSubtitle: 'Deixa a túa reseña en 5 segundos',
      step1Title: '1. Con NFC (sen abrir cámara)',
      step1Desc: 'Achega a parte traseira do teu móbil ao centro da cara dianteira e preme a notificación.',
      step1Hint: 'iPhone: parte superior (cámara) · Android: centro traseiro',
      step2Title: '2. Con Código QR (cámara)',
      step2Desc: 'Abre a cámara do teu móbil, apunta ao código QR da cara dianteira e toca a ligazón.',
      stepDone: 'Elixe as túas estrelas en Google e preme Publicar',
    },
    bilingual: {
      thanks: 'GRACIAS',
      subtitle: 'por ayudarnos a mejorar · por axudarnos a mellorar',
      importance: 'Tu opinión es muy importante para nosotros',
      actionPrompt: 'Acerca tu móvil o escanea el QR',
      backTitle: '¿CÓMO USARLO? · COMO USALO?',
      backSubtitle: '5 segundos · NFC o QR',
      step1Title: '1. Acerca tu móvil (NFC)',
      step1Desc: 'Toca el centro delantero con tu teléfono desbloqueado (iPhone arriba · Android centro) y abre el aviso.',
      step1Hint: 'Sin abrir apps · Sen abrir apps',
      step2Title: '2. Escanea el QR (Cámara)',
      step2Desc: 'Abre la cámara, apunta al QR delantero y pulsa el enlace de Google Maps.',
      stepDone: 'Valora tu visita y pulsa Publicar · Grazas!',
    },
  }[language]
}

async function loadImageSafe(src?: string): Promise<HTMLImageElement | null> {
  if (!src) return null
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + w - radius, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius)
  ctx.lineTo(x + w, y + h - radius)
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h)
  ctx.lineTo(x + radius, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

function drawGoogleRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  lineWidth: number
) {
  const quadrants: Array<{ start: number; end: number; color: string }> = [
    { start: Math.PI, end: Math.PI * 1.5, color: '#4285F4' },       // Top-Left: Blue
    { start: Math.PI * 1.5, end: Math.PI * 2, color: '#EA4335' },   // Top-Right: Red
    { start: 0, end: Math.PI * 0.5, color: '#FBBC05' },             // Bottom-Right: Yellow
    { start: Math.PI * 0.5, end: Math.PI, color: '#34A853' },       // Bottom-Left: Green
  ]
  ctx.save()
  ctx.lineWidth = lineWidth
  ctx.lineCap = 'butt'
  for (const q of quadrants) {
    ctx.beginPath()
    ctx.arc(cx, cy, radius, q.start, q.end)
    ctx.strokeStyle = q.color
    ctx.stroke()
  }
  ctx.restore()
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  color = '#FBBC05'
) {
  const innerR = outerR * 0.42
  ctx.save()
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR
    const angle = (Math.PI / 5) * i - Math.PI / 2
    const x = cx + Math.cos(angle) * r
    const y = cy + Math.sin(angle) * r
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
  ctx.restore()
}

function drawStarsRow(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  starRadius: number,
  gap: number
) {
  const step = starRadius * 2 + gap
  const startX = centerX - step * 2
  for (let i = 0; i < 5; i++) {
    drawStar(ctx, startX + i * step, centerY, starRadius)
  }
}

function drawNfcIcon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
) {
  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = Math.max(2, size * 0.1)
  ctx.lineCap = 'round'

  const cy = y + size / 2
  ctx.beginPath()
  ctx.arc(x + size * 0.18, cy, size * 0.08, 0, Math.PI * 2)
  ctx.fill()

  const arcs = [0.28, 0.48, 0.68]
  for (const rFrac of arcs) {
    ctx.beginPath()
    ctx.arc(x + size * 0.12, cy, size * rFrac, -Math.PI / 3.2, Math.PI / 3.2)
    ctx.stroke()
  }
  ctx.restore()
}

function getWrappedLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  const lines: string[] = []
  let line = ''

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = testLine
    }
  }
  if (line) lines.push(line)
  return lines
}

function fitCanvasFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  weight: number,
  startPx: number,
  maxWidth: number
): number {
  let size = startPx
  for (let i = 0; i < 30 && size > 14; i++) {
    ctx.font = `${weight} ${size}px ${FONT_SANS}`
    if (ctx.measureText(text).width <= maxWidth) break
    size = Math.round(size * 0.94)
  }
  ctx.font = `${weight} ${size}px ${FONT_SANS}`
  return size
}

function drawQrMiniIcon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
) {
  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  const s = size
  const stroke = Math.max(2, s * 0.1)
  ctx.lineWidth = stroke
  const box = s * 0.36
  const dot = s * 0.12

  // 3 esquinas buscadoras huecas tipo QR real
  const finders: Array<[number, number]> = [
    [x, y],
    [x + s - box, y],
    [x, y + s - box],
  ]
  for (const [fx, fy] of finders) {
    drawRoundedRect(ctx, fx + stroke / 2, fy + stroke / 2, box - stroke, box - stroke, s * 0.06)
    ctx.stroke()
    ctx.fillRect(fx + (box - dot) / 2, fy + (box - dot) / 2, dot, dot)
  }

  // Esquina inferior derecha con módulos QR
  const brX = x + s - box
  const brY = y + s - box
  const cell = box * 0.42
  ctx.fillRect(brX, brY, cell, cell)
  ctx.fillRect(brX + box - cell, brY + box - cell, cell, cell)
  ctx.fillRect(brX + box - cell, brY, cell * 0.85, cell * 0.85)
  ctx.restore()
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const lines = getWrappedLines(ctx, text, maxWidth)
  let currentY = y
  for (const line of lines) {
    ctx.fillText(line, x, currentY)
    currentY += lineHeight
  }
  return currentY
}

function drawFluxoFooterMark(ctx: CanvasRenderingContext2D, rightX: number, centerY: number) {
  ctx.save()
  ctx.font = `800 30px ${FONT_SANS}`
  ctx.fillStyle = '#64748b'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  ctx.fillText('FLUXO', rightX, centerY)
  const textW = ctx.measureText('FLUXO').width

  const boxSize = 50
  const boxX = rightX - textW - 14 - boxSize
  const boxY = centerY - boxSize / 2
  drawRoundedRect(ctx, boxX, boxY, boxSize, boxSize, 12)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  ctx.lineWidth = 2.5
  ctx.strokeStyle = '#cbd5e1'
  ctx.stroke()

  ctx.font = `900 32px ${FONT_SANS}`
  ctx.fillStyle = '#1D4ED8'
  ctx.textAlign = 'center'
  ctx.fillText('F', boxX + boxSize / 2, centerY + 2)
  ctx.restore()
}

export async function renderStand10x15FrontCanvas(
  opts: ReviewStandCanvasOptions
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas')
  canvas.width = STAND_W
  canvas.height = STAND_H
  const ctx = canvas.getContext('2d')!
  const includeNfc = opts.includeNfc ?? false
  const copy = getCopy(opts.language, includeNfc)

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, STAND_W, STAND_H)

  const logoImg = opts.showLogo ? await loadImageSafe(opts.logoUrl) : null
  const cx = STAND_W / 2

  let topY = logoImg ? mm(6.5) : mm(10.5)
  if (logoImg) {
    const logoSize = mm(15.5)
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, topY + logoSize / 2, logoSize / 2, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(logoImg, cx - logoSize / 2, topY, logoSize, logoSize)
    ctx.restore()

    ctx.beginPath()
    ctx.arc(cx, topY + logoSize / 2, logoSize / 2, 0, Math.PI * 2)
    ctx.lineWidth = 3
    ctx.strokeStyle = '#e2e8f0'
    ctx.stroke()

    topY += logoSize + mm(3.5)
  }

  // GRACIAS
  ctx.fillStyle = '#0f172a'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const titleSize = fitCanvasFont(ctx, copy.thanks, 800, 86, STAND_W - mm(12))
  ctx.fillText(copy.thanks, cx, topY)

  // Subtítulo
  ctx.fillStyle = '#1f2937'
  const subTopY = topY + titleSize + 12
  const subSize = fitCanvasFont(
    ctx,
    copy.subtitle,
    500,
    opts.language === 'bilingual' ? 40 : 52,
    STAND_W - mm(12)
  )
  ctx.fillText(copy.subtitle, cx, subTopY)
  const headerBottomY = subTopY + subSize + 8

  // Bloque inferior (espaciado armónico respetando >= 16 mm libres abajo para peana de madera)
  const starsY = STAND_H - mm(36.5)
  const starR = 34
  drawStarsRow(ctx, cx, starsY, starR, 18)
  const starsTopY = starsY - starR

  // Aro Google + QR centrado exactamente entre la cabecera y las 5 estrellas
  const availableRingH = starsTopY - headerBottomY
  const strokeW = mm(3.2)
  const maxRingR = Math.floor((availableRingH - mm(10)) / 2 - strokeW / 2)
  const ringR = Math.min(logoImg ? mm(29) : mm(31.5), maxRingR)
  const ringCy = Math.round((headerBottomY + starsTopY) / 2)
  drawGoogleRing(ctx, cx, ringCy, ringR, strokeW)

  const qrSize = Math.round(ringR * 1.24)
  const qrMatrix = getQrMatrix(opts.targetUrl)
  drawQrMatrix(ctx, qrMatrix, cx - qrSize / 2, ringCy - qrSize / 2, qrSize)

  const importanceY = starsY + 90
  ctx.fillStyle = '#0f172a'
  fitCanvasFont(ctx, copy.importance, 600, 44, STAND_W - mm(12))
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.fillText(copy.importance, cx, importanceY)

  // Aviso discreto inferior (Solo QR por defecto, o NFC + QR si está activado)
  fitCanvasFont(ctx, copy.actionPrompt, 600, 38, STAND_W - mm(16))
  const promptTextW = ctx.measureText(copy.actionPrompt).width
  const promptIconSize = includeNfc ? 40 : 38
  const iconTextGap = 16
  const totalW = promptIconSize + iconTextGap + promptTextW
  const startX = cx - totalW / 2
  const promptY = importanceY + 108
  if (includeNfc) {
    drawNfcIcon(ctx, startX, promptY, promptIconSize, '#475569')
  } else {
    drawQrMiniIcon(ctx, startX, promptY, promptIconSize, '#475569')
  }
  ctx.fillStyle = '#334155'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText(copy.actionPrompt, startX + promptIconSize + iconTextGap, promptY + promptIconSize / 2)

  return canvas
}

export async function renderStand10x15BackCanvas(
  opts: ReviewStandCanvasOptions
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas')
  canvas.width = STAND_W
  canvas.height = STAND_H
  const ctx = canvas.getContext('2d')!
  const includeNfc = opts.includeNfc ?? false
  const copy = getCopy(opts.language, includeNfc)
  const cx = STAND_W / 2

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, STAND_W, STAND_H)

  // Barra superior 4 colores Google
  const barH = mm(3)
  const segW = STAND_W / 4
  const colors = ['#4285F4', '#EA4335', '#FBBC05', '#34A853']
  colors.forEach((c, idx) => {
    ctx.fillStyle = c
    ctx.fillRect(idx * segW, 0, segW + 1, barH)
  })

  // Cabecera
  ctx.fillStyle = '#0f172a'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const backTitleY = mm(9.5)
  const backTitleSize = fitCanvasFont(
    ctx,
    copy.backTitle,
    800,
    opts.language === 'bilingual' ? 54 : 66,
    STAND_W - mm(14)
  )
  ctx.fillText(copy.backTitle, cx, backTitleY)

  ctx.fillStyle = '#475569'
  const backSubY = backTitleY + backTitleSize + 12
  const backSubSize = fitCanvasFont(ctx, copy.backSubtitle, 500, 42, STAND_W - mm(14))
  ctx.fillText(copy.backSubtitle, cx, backSubY)
  const headerBottomY = backSubY + backSubSize + 8

  // Pie inferior (manteniendo >= 18 mm libres abajo para la peana de madera)
  const lineY = STAND_H - mm(26)
  const starsRadius = 26
  const stepDoneY = lineY - mm(8.5)
  const starsCenterY = stepDoneY - mm(6.2)
  const starsTopY = starsCenterY - starsRadius

  // Medidas reales del texto para ajustar las 2 tarjetas sin huecos ni solapes
  const padX = mm(7)
  const cardW = STAND_W - padX * 2
  const innerPadX = 40
  const innerTextMaxW = cardW - innerPadX * 2
  const descFontSize = 35
  const descLineH = 46
  const hintFontSize = 30
  const titleFontSize = 40
  const headerBlockH = 122
  const bottomPad = 36

  ctx.font = `500 ${descFontSize}px ${FONT_SANS}`
  const step1DescLines = getWrappedLines(ctx, copy.step1Desc, innerTextMaxW)
  const step2DescLines = getWrappedLines(ctx, copy.step2Desc, innerTextMaxW)

  const card1H =
    headerBlockH + step1DescLines.length * descLineH + 14 + hintFontSize + bottomPad
  const card2H = headerBlockH + step2DescLines.length * descLineH + bottomPad
  const cardGap = mm(5.5)
  const stackH = card1H + cardGap + card2H

  // Centrar verticalmente entre cabecera y estrellas, garantizando respiro mínimo
  const windowTop = headerBottomY + mm(4.5)
  const windowBottom = starsTopY - mm(6.5)
  const card1Y = Math.max(
    windowTop,
    Math.round(windowTop + Math.max(0, windowBottom - windowTop - stackH) / 2)
  )

  // Paso 1
  drawRoundedRect(ctx, padX, card1Y, cardW, card1H, 28)
  ctx.fillStyle = '#f8fafc'
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = '#cbd5e1'
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(padX + 68, card1Y + 66, 33, 0, Math.PI * 2)
  ctx.fillStyle = '#dbeafe'
  ctx.fill()
  if (includeNfc) {
    drawNfcIcon(ctx, padX + 47, card1Y + 45, 42, '#1d4ed8')
  } else {
    drawQrMiniIcon(ctx, padX + 51, card1Y + 49, 34, '#1d4ed8')
  }

  ctx.fillStyle = '#0f172a'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  fitCanvasFont(ctx, copy.step1Title, 800, titleFontSize, cardW - 150)
  ctx.fillText(copy.step1Title, padX + 120, card1Y + 66)

  ctx.fillStyle = '#1e293b'
  ctx.textBaseline = 'top'
  ctx.font = `500 ${descFontSize}px ${FONT_SANS}`
  const afterDescY = drawWrappedText(
    ctx,
    copy.step1Desc,
    padX + innerPadX,
    card1Y + headerBlockH,
    innerTextMaxW,
    descLineH
  )

  ctx.fillStyle = '#475569'
  fitCanvasFont(ctx, copy.step1Hint, 600, hintFontSize, innerTextMaxW)
  ctx.fillText(copy.step1Hint, padX + innerPadX, afterDescY + 12)

  // Paso 2
  const card2Y = card1Y + card1H + cardGap
  drawRoundedRect(ctx, padX, card2Y, cardW, card2H, 28)
  ctx.fillStyle = '#f8fafc'
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = '#cbd5e1'
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(padX + 68, card2Y + 66, 33, 0, Math.PI * 2)
  ctx.fillStyle = '#fef3c7'
  ctx.fill()
  if (includeNfc) {
    drawQrMiniIcon(ctx, padX + 51, card2Y + 49, 34, '#b45309')
  } else {
    drawStar(ctx, padX + 68, card2Y + 66, 19, '#d97706')
  }

  ctx.fillStyle = '#0f172a'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  fitCanvasFont(ctx, copy.step2Title, 800, titleFontSize, cardW - 150)
  ctx.fillText(copy.step2Title, padX + 120, card2Y + 66)

  ctx.fillStyle = '#1e293b'
  ctx.textBaseline = 'top'
  ctx.font = `500 ${descFontSize}px ${FONT_SANS}`
  drawWrappedText(
    ctx,
    copy.step2Desc,
    padX + innerPadX,
    card2Y + headerBlockH,
    innerTextMaxW,
    descLineH
  )

  // Cierre + Estrellas + Pie Fluxo
  drawStarsRow(ctx, cx, starsCenterY, starsRadius, 14)

  ctx.fillStyle = '#0f172a'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  fitCanvasFont(ctx, copy.stepDone, 700, 38, STAND_W - mm(14))
  ctx.fillText(copy.stepDone, cx, stepDoneY)

  ctx.strokeStyle = '#e2e8f0'
  ctx.lineWidth = 2.5
  ctx.beginPath()
  ctx.moveTo(padX, lineY)
  ctx.lineTo(STAND_W - padX, lineY)
  ctx.stroke()

  ctx.fillStyle = '#64748b'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  const footerLabel = opts.isDefaultTemplate ? 'Google Reviews' : opts.restaurantName
  fitCanvasFont(ctx, footerLabel, 700, 32, cardW - 220)
  ctx.fillText(footerLabel, padX, lineY + mm(5.5))
  drawFluxoFooterMark(ctx, STAND_W - padX, lineY + mm(5.5))

  return canvas
}

export async function renderPvcFrontCanvas(
  opts: ReviewStandCanvasOptions
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas')
  canvas.width = PVC_W
  canvas.height = PVC_H
  const ctx = canvas.getContext('2d')!
  const includeNfc = opts.includeNfc ?? false
  const copy = getCopy(opts.language, includeNfc)

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, PVC_W, PVC_H)

  const logoImg = opts.showLogo ? await loadImageSafe(opts.logoUrl) : null
  const padX = mm(5)
  let textY = logoImg ? mm(5) : mm(9)

  if (logoImg) {
    const logoSize = mm(9)
    ctx.save()
    ctx.beginPath()
    ctx.arc(padX + logoSize / 2, textY + logoSize / 2, logoSize / 2, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(logoImg, padX, textY, logoSize, logoSize)
    ctx.restore()
    textY += logoSize + mm(2.5)
  }

  ctx.fillStyle = '#0f172a'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.font = `800 54px ${FONT_SANS}`
  ctx.fillText(copy.thanks, padX, textY)

  ctx.fillStyle = '#1f2937'
  ctx.font = `500 34px ${FONT_SANS}`
  ctx.fillText(
    opts.language === 'bilingual' ? 'por ayudarnos a mejorar' : copy.subtitle,
    padX,
    textY + 62
  )

  drawStarsRow(ctx, padX + 106, textY + 142, 20, 10)

  ctx.fillStyle = '#1e293b'
  ctx.font = `600 26px ${FONT_SANS}`
  drawWrappedText(ctx, copy.importance, padX, textY + 180, mm(42), 34)

  // Aro Google + QR derecho
  const ringCx = PVC_W - mm(24)
  const ringCy = PVC_H / 2
  const ringR = mm(18.5)
  drawGoogleRing(ctx, ringCx, ringCy, ringR, mm(2))
  const qrSize = mm(21.5)
  const qrMatrix = getQrMatrix(opts.targetUrl)
  drawQrMatrix(ctx, qrMatrix, ringCx - qrSize / 2, ringCy - qrSize / 2, qrSize)

  const promptY = PVC_H - mm(9.5)
  if (includeNfc) {
    drawNfcIcon(ctx, padX, promptY, 32, '#475569')
  } else {
    drawQrMiniIcon(ctx, padX, promptY + 3, 26, '#475569')
  }
  ctx.fillStyle = '#334155'
  const textOffsetX = includeNfc ? 40 : 36
  fitCanvasFont(ctx, copy.actionPrompt, 600, 24, ringCx - ringR - (padX + textOffsetX + 14))
  ctx.textBaseline = 'middle'
  ctx.fillText(copy.actionPrompt, padX + textOffsetX, promptY + 16)

  return canvas
}

export async function renderPvcBackCanvas(
  opts: ReviewStandCanvasOptions
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas')
  canvas.width = PVC_W
  canvas.height = PVC_H
  const ctx = canvas.getContext('2d')!
  const includeNfc = opts.includeNfc ?? false
  const copy = getCopy(opts.language, includeNfc)

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, PVC_W, PVC_H)

  const barH = mm(2)
  const segW = PVC_W / 4
  ;['#4285F4', '#EA4335', '#FBBC05', '#34A853'].forEach((c, idx) => {
    ctx.fillStyle = c
    ctx.fillRect(idx * segW, 0, segW + 1, barH)
  })

  const padX = mm(5)
  ctx.fillStyle = '#0f172a'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  fitCanvasFont(ctx, copy.backTitle, 800, 36, PVC_W - padX * 2 - 200)
  ctx.fillText(copy.backTitle, padX, mm(5))
  drawStarsRow(ctx, PVC_W - padX - 88, mm(7), 16, 8)

  ctx.fillStyle = '#0f172a'
  ctx.font = `700 28px ${FONT_SANS}`
  ctx.fillText(copy.step1Title, padX, mm(14))
  ctx.fillStyle = '#334155'
  ctx.font = `500 24px ${FONT_SANS}`
  const afterPvcStep1Y = drawWrappedText(ctx, copy.step1Desc, padX, mm(18.8), PVC_W - padX * 2, 31)

  const step2TitleY = Math.max(mm(31), afterPvcStep1Y + 14)
  ctx.fillStyle = '#0f172a'
  ctx.font = `700 28px ${FONT_SANS}`
  ctx.fillText(copy.step2Title, padX, step2TitleY)
  ctx.fillStyle = '#334155'
  ctx.font = `500 24px ${FONT_SANS}`
  drawWrappedText(ctx, copy.step2Desc, padX, step2TitleY + mm(4.8), PVC_W - padX * 2, 31)

  const lineY = PVC_H - mm(9.5)
  ctx.strokeStyle = '#e2e8f0'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(padX, lineY)
  ctx.lineTo(PVC_W - padX, lineY)
  ctx.stroke()

  ctx.fillStyle = '#475569'
  fitCanvasFont(ctx, copy.stepDone, 700, 24, PVC_W - padX * 2)
  ctx.textBaseline = 'middle'
  ctx.fillText(copy.stepDone, padX, lineY + mm(4.8))

  return canvas
}

/**
 * Compone una lámina A4 apaisada (297x210 mm a 300 DPI) con Frente + Reverso
 * lado a lado con marcas de corte discontinuas, lista para llevar a la librería.
 */
export async function renderA4PrintSheetCanvas(
  format: ReviewStandFormat,
  opts: ReviewStandCanvasOptions
): Promise<HTMLCanvasElement> {
  const frontCanvas =
    format === 'stand_10x15'
      ? await renderStand10x15FrontCanvas(opts)
      : await renderPvcFrontCanvas(opts)
  const backCanvas =
    format === 'stand_10x15'
      ? await renderStand10x15BackCanvas(opts)
      : await renderPvcBackCanvas(opts)

  const a4 = document.createElement('canvas')
  a4.width = A4_LANDSCAPE_W
  a4.height = A4_LANDSCAPE_H
  const ctx = a4.getContext('2d')!

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, A4_LANDSCAPE_W, A4_LANDSCAPE_H)

  const gap = mm(12)
  const totalW = frontCanvas.width * 2 + gap
  const startX = Math.round((A4_LANDSCAPE_W - totalW) / 2)
  const startY = Math.round((A4_LANDSCAPE_H - frontCanvas.height) / 2)

  // Instrucción discreta arriba fuera de la zona de corte
  ctx.fillStyle = '#64748b'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.font = `600 32px ${FONT_SANS}`
  ctx.fillText(
    `FLUXO · Imprimir en A4 apaisado al 100% (tamaño real) en cartulina 300 g · Recortar por línea discontinua`,
    A4_LANDSCAPE_W / 2,
    mm(10)
  )

  ctx.drawImage(frontCanvas, startX, startY)
  ctx.drawImage(backCanvas, startX + frontCanvas.width + gap, startY)

  // Líneas discontinuas de corte exacto
  ctx.save()
  ctx.strokeStyle = '#94a3b8'
  ctx.lineWidth = 3
  ctx.setLineDash([16, 12])
  ctx.strokeRect(startX, startY, frontCanvas.width, frontCanvas.height)
  ctx.strokeRect(startX + frontCanvas.width + gap, startY, backCanvas.width, backCanvas.height)
  ctx.restore()

  // Etiquetas discretas debajo del recorte
  ctx.fillStyle = '#94a3b8'
  ctx.font = `600 28px ${FONT_SANS}`
  ctx.textAlign = 'center'
  ctx.fillText('CARA DELANTERA (Frente)', startX + frontCanvas.width / 2, startY + frontCanvas.height + 24)
  ctx.fillText(
    'PARTE DE ATRÁS (Reverso)',
    startX + frontCanvas.width + gap + backCanvas.width / 2,
    startY + backCanvas.height + 24
  )

  return a4
}

/**
 * Compone una imagen de presentación (Boceto WhatsApp 2000x1600) con Frente + Reverso
 * enmarcados con sombra sobre fondo slate suave, lista para enviar por WhatsApp al dueño.
 */
export async function renderWhatsappPreviewCanvas(
  format: ReviewStandFormat,
  opts: ReviewStandCanvasOptions
): Promise<HTMLCanvasElement> {
  const frontCanvas =
    format === 'stand_10x15'
      ? await renderStand10x15FrontCanvas(opts)
      : await renderPvcFrontCanvas(opts)
  const backCanvas =
    format === 'stand_10x15'
      ? await renderStand10x15BackCanvas(opts)
      : await renderPvcBackCanvas(opts)

  const W = 2000
  const H = 1600
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!

  const grad = ctx.createLinearGradient(0, 0, W, H)
  grad.addColorStop(0, '#e2e8f0')
  grad.addColorStop(1, '#cbd5e1')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, W, H)

  const title = `Boceto Expositor Reseñas Google — ${
    opts.isDefaultTemplate ? 'Tu Local' : opts.restaurantName
  }`
  ctx.fillStyle = '#0f172a'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  fitCanvasFont(ctx, title, 800, 48, W - 160)
  ctx.fillText(title, W / 2, 74)

  ctx.fillStyle = '#334155'
  const sub =
    format === 'stand_10x15'
      ? 'Formato 10×15 cm a doble cara · Listo para imprimir con enlace directo a Google Maps'
      : 'Formato Tarjeta PVC 85,6×54 mm a doble cara · Enlace directo a Google Maps'
  fitCanvasFont(ctx, sub, 600, 27, W - 160)
  ctx.fillText(sub, W / 2, 140)

  const gap = 76
  const maxCardW = Math.floor((W - 220 - gap) / 2)
  const maxCardH = H - 360
  const scale = Math.min(maxCardW / frontCanvas.width, maxCardH / frontCanvas.height)
  const cardW = Math.round(frontCanvas.width * scale)
  const cardH = Math.round(frontCanvas.height * scale)
  const startX = Math.round((W - (cardW * 2 + gap)) / 2)
  const startY = Math.round(220 + (maxCardH - cardH) / 2)

  const cards: Array<{ img: HTMLCanvasElement; x: number; label: string }> = [
    { img: frontCanvas, x: startX, label: 'CARA DELANTERA (FRENTE)' },
    { img: backCanvas, x: startX + cardW + gap, label: 'PARTE DE ATRÁS (REVERSO)' },
  ]

  for (const item of cards) {
    ctx.save()
    ctx.shadowColor = 'rgba(15, 23, 42, 0.22)'
    ctx.shadowBlur = 46
    ctx.shadowOffsetY = 20
    drawRoundedRect(ctx, item.x, startY, cardW, cardH, 28)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.restore()

    ctx.save()
    drawRoundedRect(ctx, item.x, startY, cardW, cardH, 28)
    ctx.clip()
    ctx.drawImage(item.img, item.x, startY, cardW, cardH)
    ctx.restore()

    ctx.save()
    drawRoundedRect(ctx, item.x, startY, cardW, cardH, 28)
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.1)'
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.restore()

    ctx.fillStyle = '#475569'
    ctx.font = `800 22px ${FONT_SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    ctx.fillText(item.label, item.x + cardW / 2, startY + cardH + 28)
  }

  return canvas
}

export async function downloadReviewStandAsset(
  kind: 'a4_sheet' | 'front' | 'back' | 'whatsapp_preview',
  format: ReviewStandFormat,
  opts: ReviewStandCanvasOptions
): Promise<void> {
  const baseName = `${opts.isDefaultTemplate ? 'predeterminada' : opts.slug}_${
    format === 'stand_10x15' ? 'peana-10x15' : 'tarjeta-pvc'
  }`

  if (kind === 'whatsapp_preview') {
    const canvas = await renderWhatsappPreviewCanvas(format, opts)
    downloadCanvasPng(canvas, `fluxo_resenas_${baseName}_boceto_whatsapp.png`)
    return
  }

  if (kind === 'a4_sheet') {
    const canvas = await renderA4PrintSheetCanvas(format, opts)
    downloadCanvasPng(canvas, `fluxo_resenas_${baseName}_A4_imprenta_300dpi.png`)
    return
  }

  if (kind === 'front') {
    const canvas =
      format === 'stand_10x15'
        ? await renderStand10x15FrontCanvas(opts)
        : await renderPvcFrontCanvas(opts)
    downloadCanvasPng(canvas, `fluxo_resenas_${baseName}_frente_300dpi.png`)
    return
  }

  const canvas =
    format === 'stand_10x15'
      ? await renderStand10x15BackCanvas(opts)
      : await renderPvcBackCanvas(opts)
  downloadCanvasPng(canvas, `fluxo_resenas_${baseName}_reverso_300dpi.png`)
}
