'use client'

import React, { useMemo } from 'react'
import QRCode from 'qrcode'

interface InlineQrSvgProps {
  value: string
  size?: number
  className?: string
  ariaLabel?: string
}

/**
 * Genera un QR vectorial inline 100% en cliente (0 ms, nítido en Retina y
 * funcional sin conexión a servicios externos como qrserver.com).
 */
export function InlineQrSvg({
  value,
  size = 196,
  className = '',
  ariaLabel = 'Código QR de contacto',
}: InlineQrSvgProps) {
  const { modules, pathData } = useMemo(() => {
    const level = value.length > 140 ? 'L' : 'M'
    const qr = QRCode.create(value, { errorCorrectionLevel: level })
    const count = qr.modules.size
    const data = qr.modules.data
    const chunks: string[] = []
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (data[row * count + col]) {
          chunks.push(`M${col},${row}h1v1h-1z`)
        }
      }
    }
    return { modules: count, pathData: chunks.join('') }
  }, [value])

  return (
    <svg
      viewBox={`-2 -2 ${modules + 4} ${modules + 4}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      role="img"
      aria-label={ariaLabel}
      className={className}
      style={{ display: 'block', backgroundColor: '#ffffff' }}
    >
      <rect x={-2} y={-2} width={modules + 4} height={modules + 4} fill="#ffffff" />
      <path d={pathData} fill="#05070a" />
    </svg>
  )
}
