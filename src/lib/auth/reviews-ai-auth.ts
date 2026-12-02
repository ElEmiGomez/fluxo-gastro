import type { NextRequest } from 'next/server'
import { verifyFounderRequest } from '@/lib/auth/crm-auth'
import { verifyStaffRequest } from '@/lib/auth/pin-security'

/**
 * Autoriza peticiones al módulo de Reseñas IA / Cerebro del Local
 * tanto desde el CRM Fundador (verifyFounderRequest) como desde el
 * Panel de Administración del propio restaurante (verifyStaffRequest).
 */
export function verifyReviewsAiAccess(req: NextRequest, slug?: string): boolean {
  if (verifyFounderRequest(req)) {
    return true
  }
  if (slug && verifyStaffRequest(req, slug, ['admin'])) {
    return true
  }
  return false
}
