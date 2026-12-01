export type CRMStatus =
  | 'lead_por_visitar'
  | 'contactado'
  | 'piloto_14_dias'
  | 'en_negociacion'
  | 'ganado'
  | 'perdido'

export type CRMPlan =
  | 'tarjeta_resenas'
  | 'carta_15'
  | 'fundador_50'
  | 'mozo_47'
  | 'full_97'
  // Compatibilidad hacia atrás
  | 'carta_39'
  | 'sala_69'
  | 'full_99'
  | 'suite_139'

export type CRMICP = 'A' | 'B' | 'C' | 'CARLOS' | 'MARTIN' | 'LUCIA'

export type CRMCity = string

export const DEFAULT_CITIES: string[] = [
  'Santiago de Compostela',
  'Noia',
]

export type OnlineMenuStatus = 'none' | 'pdf' | 'web_interactive' | 'unknown'

export type RecommendedPitch = 'carta_qr' | 'cartel_resenas' | 'ambos'

export const normalizeLeadCity = (lead: {
  city?: string | null
  zone?: string | null
  address?: string | null
}): string => {
  const explicitCity = (lead.city || '').trim()
  if (explicitCity) {
    if (explicitCity.toLowerCase().includes('santiago')) return 'Santiago de Compostela'
    if (explicitCity.toLowerCase() === 'noia') return 'Noia'
    return explicitCity
  }

  const rawZone = (lead.zone || '').toLowerCase()
  const rawAddress = (lead.address || '').toLowerCase()

  if (
    rawZone.includes('ensanche') ||
    rawZone.includes('san pedro') ||
    rawZone.includes('zona vella') ||
    rawAddress.includes('santiago')
  ) {
    return 'Santiago de Compostela'
  }

  if (
    rawZone.includes('alameda') ||
    rawZone.includes('malecón') ||
    rawZone.includes('malecon') ||
    rawZone.includes('cantón') ||
    rawZone.includes('canton') ||
    rawZone.includes('curro') ||
    rawAddress.includes('noia')
  ) {
    return 'Noia'
  }

  return 'Noia'
}

export const ONLINE_MENU_STATUS_CONFIG: Record<
  OnlineMenuStatus,
  { label: string; badge: string; badgeLight: string }
> = {
  none: {
    label: 'Sin carta online',
    badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    badgeLight: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  pdf: {
    label: 'Carta en PDF',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    badgeLight: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  web_interactive: {
    label: 'Carta web',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    badgeLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  unknown: {
    label: 'Menú sin verificar',
    badge: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
    badgeLight: 'bg-slate-100 text-slate-600 border-slate-200',
  },
}

export const RECOMMENDED_PITCH_CONFIG: Record<
  RecommendedPitch,
  { label: string; shortLabel: string; badge: string; badgeLight: string }
> = {
  carta_qr: {
    label: 'Carta QR Viva',
    shortLabel: 'Carta QR',
    badge: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    badgeLight: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  cartel_resenas: {
    label: 'Tarjeta / Expositor Reseñas',
    shortLabel: 'Reseñas',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    badgeLight: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  ambos: {
    label: 'Carta QR + Cartel Reseñas',
    shortLabel: 'Ambos',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    badgeLight: 'bg-purple-50 text-purple-700 border-purple-200',
  },
}

export const normalizeICP = (icp: string | null | undefined): 'A' | 'B' | 'C' => {
  if (!icp) return 'B'
  if (icp === 'A' || icp === 'CARLOS') return 'A'
  if (icp === 'B' || icp === 'MARTIN') return 'B'
  if (icp === 'C' || icp === 'LUCIA') return 'C'
  return 'B'
}

export const ICP_CONFIG: Record<
  'A' | 'B' | 'C',
  { label: string; shortLabel: string; badge: string; badgeLight: string; description: string }
> = {
  A: {
    label: 'ICP A (Alta Aptitud)',
    shortLabel: 'ICP A',
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    badgeLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description: 'Máxima aptitud: Alto volumen de raciones/marisco y terraza. Dolor crítico en comandas y cobro.',
  },
  B: {
    label: 'ICP B (Aptitud Media)',
    shortLabel: 'ICP B',
    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    badgeLight: 'bg-blue-50 text-blue-700 border-blue-200',
    description: 'Aptitud media: Restaurantes tradicionales y mesones con menú del día. Dolor en impresión de cartas.',
  },
  C: {
    label: 'ICP C (Básica / Carta QR)',
    shortLabel: 'ICP C',
    badge: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
    badgeLight: 'bg-slate-100 text-slate-700 border-slate-300',
    description: 'Aptitud básica: Cafeterías, locales de copas o picoteo. Aplica para Carta QR digital y reseñas.',
  },
}

export type CRMPosSystem =
  | 'papel_libreta'             // Libreta de papel / comanda manual
  | 'tpv_tradicional'           // TPV tradicional (Ágora, ICG, Hosteltáctil, BDP)
  | 'caja_registradora'        // Caja registradora simple
  | 'qr_pdf_estatico'           // QR que abre un PDF estático
  | 'carta_fisica_plastificada' // Solo carta física en mesa
  | 'otro'                      // Otro sistema

export const POS_SYSTEM_CONFIG: Record<
  CRMPosSystem,
  { label: string; icon: string; pitchHint: string }
> = {
  papel_libreta: {
    label: 'Libreta de papel',
    icon: '📝',
    pitchHint: 'Ahorra hasta 8 paseos por mesa en terraza y elimina comandas ilegibles en cocina.',
  },
  tpv_tradicional: {
    label: 'TPV tradicional (Ágora / ICG)',
    icon: '🖥️',
    pitchHint: 'Complementa su TPV con carta digital y aviso al camarero sin cambiar su software contable.',
  },
  caja_registradora: {
    label: 'Caja registradora simple',
    icon: '📠',
    pitchHint: 'Digitaliza el local sin comprar hardware costoso ni pagar licencias abusivas.',
  },
  qr_pdf_estatico: {
    label: 'QR con PDF estático',
    icon: '📄',
    pitchHint: 'Un PDF tarda en cargar, cuesta leerlo en móvil y no permite alérgenos ni fotos dinámicas.',
  },
  carta_fisica_plastificada: {
    label: 'Carta física plastificada',
    icon: '📋',
    pitchHint: 'Elimina los costes de reimprimir cartas cada vez que cambian precios o productos de temporada.',
  },
  otro: {
    label: 'Otro sistema',
    icon: '⚙️',
    pitchHint: 'Carta interactiva de carga ultrarrápida y motor de reseñas en Google Maps.',
  },
}

export interface DecisionMaker {
  role: string        // ej: 'Dueño / Gerente', 'Jefe de Cocina', 'Socio / Hermano', 'Gestor'
  name: string
  schedule?: string   // ej: 'Mañanas de 11:00 a 13:00', 'Tardes a partir de las 17:30'
  is_primary: boolean
}

export type BeverageDistributor =
  | 'estrella_galicia'
  | 'mahou'
  | 'heineken'
  | 'coca_cola'
  | 'sin_patrocinio'
  | 'otro'

export const DISTRIBUTOR_CONFIG: Record<
  BeverageDistributor,
  { label: string; icon: string; counterPitch: string }
> = {
  estrella_galicia: {
    label: 'Hijos de Rivera (Estrella Galicia)',
    icon: '🍺',
    counterPitch: 'La cervecera imprime cartas estáticas 1 vez al año con su logo. Con Fluxo actualizas precios cuando quieras y mantienes tu identidad propia.',
  },
  mahou: {
    label: 'Mahou San Miguel',
    icon: '🍻',
    counterPitch: 'Una carta patrocinada no permite fotos atractivas de marisco ni alérgenos dinámicos. Fluxo es tuyo y proyecta calidad gastronómica.',
  },
  heineken: {
    label: 'Heineken / Cruzcampo',
    icon: '🍾',
    counterPitch: 'Evita depender de los plazos de la distribuidora para modificar tus platos de temporada o sugerencias del día.',
  },
  coca_cola: {
    label: 'Coca-Cola / Refrescos',
    icon: '🥤',
    counterPitch: 'Las cartas patrocinadas limitan el espacio para tus raciones estrella. Con Fluxo el protagonismo es 100% de tu cocina.',
  },
  sin_patrocinio: {
    label: 'Sin patrocinio (Independiente)',
    icon: '⭐',
    counterPitch: 'Perfil óptimo: Valoran su autonomía e imagen propia, encajan directamente con la propuesta de valor de Fluxo.',
  },
  otro: {
    label: 'Otra distribuidora o bodega',
    icon: '🍷',
    counterPitch: 'Control total de tus márgenes y precios sin ataduras comerciales ni publicidad impuesta.',
  },
}

export interface NoiaEvent {
  id: string
  name: string
  period: string
  approxMonth: number
  description: string
  commercialAdvice: string
}

export const NOIA_COMMERCIAL_EVENTS: NoiaEvent[] = [
  {
    id: 'festa_berberecho',
    name: 'Campaña Gastronómica del Berberecho y Marisco',
    period: 'Octubre - Noviembre (Campaña Activa)',
    approxMonth: 10,
    description: 'Apertura de la campaña de marisqueo en la Ría de Noia. Máxima afluencia en taperías.',
    commercialAdvice: 'Momento de oro: Los locales cambian precios de marisco según lonja. La carta digital les permite actualizar el precio del día en 5 segundos.',
  },
  {
    id: 'san_marcos',
    name: 'Festas de San Marcos',
    period: 'Finales de Abril',
    approxMonth: 4,
    description: 'Feria tradicional y masiva afluencia en terrazas de Noia.',
    commercialAdvice: 'Activar pruebas 2 semanas antes para evitar colapsos de comanda en terraza.',
  },
  {
    id: 'feira_medieval',
    name: 'Feira Medieval de Noia',
    period: 'Mediados de Julio',
    approxMonth: 7,
    description: 'El evento de mayor saturación hostelera del año en el casco histórico.',
    commercialAdvice: 'Cierre prioritario en Rúa do Cantón y Alameda para agilizar comandas y rotación.',
  },
  {
    id: 'verano_turismo',
    name: 'Campaña Estival / Ría de Muros-Noia',
    period: 'Julio - Agosto',
    approxMonth: 8,
    description: 'Pico de turismo náutico, veraneantes y visitantes de la ría.',
    commercialAdvice: 'Carta multilingüe obligatoria para captar turismo nacional y extranjero sin barreras.',
  },
]

export const CARTA_QR_PRICE_EUR = 15
export const REVIEW_STAND_PRICE_EUR = 25

export type ReviewStandMode = 'none' | 'included_carta' | 'standalone_20'

export const PLAN_PRICING: Record<CRMPlan, number> = {
  tarjeta_resenas: REVIEW_STAND_PRICE_EUR,
  carta_15: 15,
  mozo_47: 47,
  fundador_50: 50,
  full_97: 97,
  // Compatibilidad hacia atras
  carta_39: 15,
  sala_69: 47,
  full_99: 97,
  suite_139: 97,
}

export interface CRMPlanLadderItem {
  id: CRMPlan
  step: number
  name: string
  shortName: string
  priceEur: number
  isOneTime: boolean
  priceText: string
  tagline: string
}

/**
 * Escalera comercial oficial de menor a mayor entrada:
 * 1. Tarjeta Reseñas (puerta de entrada, 25 € pago único)
 * 2. Carta QR (15 €/mes)
 * 3. Plan Mozo (47 €/mes)
 * 4. Sistema Completo (97 €/mes) + Promo Fundador (50 €/mes)
 */
export const CRM_PLAN_LADDER: readonly CRMPlanLadderItem[] = [
  {
    id: 'tarjeta_resenas',
    step: 1,
    name: 'Tarjeta Reseñas',
    shortName: 'Tarjeta Reseñas',
    priceEur: REVIEW_STAND_PRICE_EUR,
    isOneTime: true,
    priceText: `${REVIEW_STAND_PRICE_EUR} € único`,
    tagline: 'Puerta de entrada · QR Google',
  },
  {
    id: 'carta_15',
    step: 2,
    name: 'Carta QR',
    shortName: 'Carta QR',
    priceEur: CARTA_QR_PRICE_EUR,
    isOneTime: false,
    priceText: `${CARTA_QR_PRICE_EUR} €/mes`,
    tagline: 'Carta digital editable',
  },
  {
    id: 'mozo_47',
    step: 3,
    name: 'Plan Mozo',
    shortName: 'Plan Mozo',
    priceEur: 47,
    isOneTime: false,
    priceText: '47 €/mes',
    tagline: 'Sala, llamador y comandero',
  },
  {
    id: 'full_97',
    step: 4,
    name: 'Sistema Completo',
    shortName: 'Sistema Completo',
    priceEur: 97,
    isOneTime: false,
    priceText: '97 €/mes',
    tagline: 'Carta + Sala + Cocina KDS',
  },
  {
    id: 'fundador_50',
    step: 5,
    name: 'Promo Fundador',
    shortName: 'Fundador',
    priceEur: 50,
    isOneTime: false,
    priceText: '50 €/mes',
    tagline: 'Completo · Tarifa fundador',
  },
] as const

export const isOneTimePlan = (plan: CRMPlan | null | undefined): boolean =>
  plan === 'tarjeta_resenas'

export const getCRMPlanLabel = (plan: CRMPlan | null | undefined): string => {
  switch (plan) {
    case 'tarjeta_resenas':
      return 'Tarjeta Reseñas'
    case 'carta_15':
    case 'carta_39':
      return 'Carta QR'
    case 'mozo_47':
    case 'sala_69':
      return 'Plan Mozo'
    case 'fundador_50':
      return 'Promo Fundador'
    case 'full_97':
    case 'full_99':
    case 'suite_139':
      return 'Sistema Completo'
    default:
      return 'Carta QR'
  }
}

export const formatCRMLeadPrice = (lead: {
  target_plan?: CRMPlan | null
  mrr_projected?: number | null
  review_stand_fee_eur?: number | null
}): string => {
  const plan = lead.target_plan || 'carta_15'
  if (isOneTimePlan(plan)) {
    const amount =
      (typeof lead.review_stand_fee_eur === 'number' && lead.review_stand_fee_eur > 0
        ? lead.review_stand_fee_eur
        : lead.mrr_projected) ?? REVIEW_STAND_PRICE_EUR
    return `${amount} € único`
  }
  const monthly = lead.mrr_projected ?? PLAN_PRICING[plan] ?? CARTA_QR_PRICE_EUR
  return `${monthly} €/mes`
}

export interface PilotChecklist {
  qr_placed: boolean          // 1. Pegatinas QR colocadas en mesas y barra
  menu_uploaded: boolean      // 2. Carta inicial y precios verificados
  staff_trained: boolean      // 3. Explicación rápida al personal de sala (3 min)
  review_date_set: boolean    // 4. Fecha de balance de cierre agendada
}

export interface PilotAgreement {
  signed_at: string           // Timestamp ISO de firma
  signee_name: string         // Nombre del titular o responsable que firma
  signee_phone?: string       // Teléfono de contacto
  signature_data?: string     // Trazo o imagen base64 de la firma táctil
  agreed_plan: CRMPlan        // Plan que evalúa
  trial_duration_days: number // 14 días
}

export interface LocalAttachment {
  id: string
  name: string
  url: string
  type: 'image' | 'document' | 'other'
  size?: number
  created_at: string
}

export interface CRMLead {
  id: string
  name: string
  address: string
  zone: string
  icp_segment: CRMICP
  contact_name: string | null
  contact_phone: string | null
  contact_whatsapp: string | null
  instagram: string | null
  google_rating: number | null
  google_reviews_count: number | null
  score: number
  status: CRMStatus
  target_plan: CRMPlan
  mrr_projected: number
  pilot_start_date: string | null
  pilot_end_date: string | null
  last_visit_date: string | null
  next_contact_date: string | null
  notes: string | null
  lost_reason: string | null
  lat?: number | null
  lng?: number | null
  google_place_id?: string | null
  google_profile_url?: string | null
  google_review_url?: string | null
  website_url?: string | null
  online_menu_status?: OnlineMenuStatus | null
  online_menu_url?: string | null
  instagram_url?: string | null
  facebook_url?: string | null
  city?: CRMCity | null
  saturday_hours?: string | null
  saturday_closed?: boolean | null
  lead_score?: number | null
  recommended_pitch?: RecommendedPitch | null
  primary_type?: string | null
  route_block?: string | null
  route_order?: number | null
  current_pos_system?: CRMPosSystem | null
  beverage_distributor?: BeverageDistributor | null
  decision_makers?: DecisionMaker[] | null
  google_complaint_tags?: string[] | null
  pilot_checklist?: PilotChecklist | null
  pilot_agreement?: PilotAgreement | null
  attachments?: LocalAttachment[] | null
  custom_slug?: string | null
  logo_url?: string | null
  enable_review_gatekeeper?: boolean | null
  review_stand_mode?: ReviewStandMode | null
  review_stand_fee_eur?: number | null
  created_at: string
  updated_at: string
}

export interface CRMMetrics {
  totalLeads: number
  wonCount: number
  wonMRR: number
  activePilotsCount: number
  pipelineMRR: number
  conversionRate: number
  pipelineCounts: Record<CRMStatus, number>
}

export interface CRMFilterOptions {
  searchQuery: string
  statusFilter: CRMStatus | 'all'
  cityFilter?: CRMCity | 'all'
  zoneFilter: string | 'all'
  planFilter: CRMPlan | 'all'
  icpFilter: CRMICP | 'all'
}
