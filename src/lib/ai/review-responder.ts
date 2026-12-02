import { z } from 'zod'
import { buildBusinessSystemPrompt } from '@/lib/ai/business-brain'
import {
  BusinessAiProfile,
  GeneratedReviewAnalysis,
  ReviewSentiment,
} from '@/types/reviews-ai.types'

const ALLOWED_TAGS = new Set([
  'comida',
  'trato',
  'espera',
  'precio',
  'ambiente',
  'limpieza',
  'cafe',
  'tapas',
  'calidad_precio',
  'terraza',
  'reserva',
])

const GeminiReviewSchema = z.object({
  detected_language: z.string().min(2).max(12).default('es'),
  sentiment: z.enum(['positive', 'neutral', 'negative']),
  topic_tags: z.array(z.string()).default([]),
  crisis_note: z.string().nullable().optional(),
  reply_short: z.string().min(10),
  reply_warm: z.string().min(10),
})

export interface ReviewReplyInput {
  reviewer_name: string
  rating: number
  review_text: string
}

function detectLanguageHeuristic(text: string, fallbackTone: string): string {
  const t = ` ${text.toLowerCase()} `
  if (!text.trim()) return fallbackTone === 'gallego' ? 'gl' : 'es'

  if (/\b(the|very|great|food|service|staff|friendly|amazing|wait|slow|delicious|recommend|coffee)\b/.test(t)) {
    return 'en'
  }
  if (/\b(moito|moitas|grazas|bo|boa|mellorar|racións|servizo|atención|xenial|recomendo|comida moi)\b/.test(t)) {
    return 'gl'
  }
  if (/\b(muito|obrigado|atendimento|ótimo|otimo|comida boa|serviço|preço|recomendo muito)\b/.test(t)) {
    return 'pt'
  }
  if (/\b(très|tres|merci|accueil|cuisine|délicieux|delicieux|serveur|attente|superbe)\b/.test(t)) {
    return 'fr'
  }
  if (/\b(sehr|lecker|essen|freundlich|bedienung|wartezeit|empfehlen|danke|gut)\b/.test(t)) {
    return 'de'
  }
  if (/\b(molto|buono|grazie|servizio|cibo|ottimo|consiglio)\b/.test(t)) {
    return 'it'
  }
  return 'es'
}

function extractTopicsHeuristic(text: string): string[] {
  const norm = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
  const tags: string[] = []
  const check = (tag: string, re: RegExp) => {
    if (re.test(norm) && !tags.includes(tag)) tags.push(tag)
  }

  check('comida', /(comida|plato|pulpo|raxo|tortilla|tapa|empanada|food|dish|delicious|lecker|cuisine|ric[oa]|sabor|caliente|frio)/)
  check('trato', /(camarer|trato|atencion|personal|amable|simpati|staff|service|friendly|servizo|atendimento|servicio|maleducad)/)
  check('espera', /(espera|tard|lento|minuto|hora|wait|slow|wartezeit|attente|demora)/)
  check('precio', /(precio|caro|barato|cuenta|price|expensive|cheap|cobrar)/)
  check('calidad_precio', /(calidad.?precio|value for money|relacion calidad)/)
  check('ambiente', /(ambiente|local|musica|acogedor|bonito|atmosphere|cozy)/)
  check('limpieza', /(limpi|sucio|bano|clean|dirty)/)
  check('cafe', /(cafe|desayuno|coffee|breakfast|espresso|capuchino)/)
  check('terraza', /(terraza|terrace|exterior|fuera)/)
  check('reserva', /(reserva|mesa|booking|table)/)

  return tags.slice(0, 4)
}

function buildLocalFallback(
  profile: BusinessAiProfile,
  input: ReviewReplyInput
): GeneratedReviewAnalysis {
  const lang = detectLanguageHeuristic(input.review_text, profile.brand_tone)
  const firstName = input.reviewer_name.trim().split(/\s+/)[0] || ''
  const greetName = firstName ? ` ${firstName}` : ''
  const signature = profile.signature_text.trim() || `El equipo de ${profile.restaurant_name}`
  const topics = extractTopicsHeuristic(input.review_text)
  const isCrisis = input.rating <= 3
  const sentiment: ReviewSentiment =
    input.rating >= 4 ? 'positive' : input.rating === 3 ? 'neutral' : 'negative'

  const contactTailEs = profile.escalation_phone
    ? ` Si te apetece, escríbenos o llámanos al ${profile.escalation_phone} para revisarlo juntos.`
    : ' Si nos escribes en privado, nos encantará revisarlo contigo.'
  const contactTailEn = profile.escalation_phone
    ? ` Please feel free to reach us at ${profile.escalation_phone} so we can make this right.`
    : ' Please feel free to contact us directly so we can follow up properly.'
  const contactTailGl = profile.escalation_phone
    ? ` Se che parece ben, chámanos ou escríbenos ao ${profile.escalation_phone} para revisalo contigo.`
    : ' Se nos escribes en privado, estaremos encantados de revisalo contigo.'

  const crisisNote = isCrisis
    ? `Reseña de ${input.rating}★ (${topics.length ? `temas: ${topics.join(', ')}` : 'revisar motivo'}). Revisa el tono antes de publicar, evita justificarte y ofrece solución en privado.`
    : null

  if (lang === 'en') {
    if (isCrisis) {
      return {
        detected_language: 'en',
        sentiment,
        topic_tags: topics,
        requires_human_attention: true,
        crisis_note: crisisNote,
        reply_short: `Hi${greetName}, thank you for letting us know. We are sorry your visit was not up to our standard.${contactTailEn} — ${signature}`,
        reply_warm: `Hi${greetName}, thank you for taking the time to share your experience at ${profile.restaurant_name}. We truly regret that we fell short during your visit and we are already reviewing this with our team to improve.${contactTailEn} Best regards, ${signature}.`,
        ai_provider: 'local_fallback',
      }
    }
    return {
      detected_language: 'en',
      sentiment,
      topic_tags: topics,
      requires_human_attention: false,
      crisis_note: null,
      reply_short: `Thank you so much${greetName} for your ${input.rating}-star review! We hope to welcome you back soon at ${profile.restaurant_name}. — ${signature}`,
      reply_warm: `Hi${greetName}, thank you so much for your kind words and for visiting ${profile.restaurant_name}! Reading reviews like yours makes our whole team smile. Whenever you are back in ${profile.city || 'town'}, we will be delighted to welcome you again. Warm regards, ${signature}.`,
      ai_provider: 'local_fallback',
    }
  }

  if (lang === 'gl') {
    if (isCrisis) {
      return {
        detected_language: 'gl',
        sentiment,
        topic_tags: topics,
        requires_human_attention: true,
        crisis_note: crisisNote,
        reply_short: `Ola${greetName}, grazas por avisarnos. Sentimos moito que a túa visita non fose como esperabas.${contactTailGl} — ${signature}`,
        reply_warm: `Ola${greetName}, grazas por compartir a túa experiencia en ${profile.restaurant_name}. Lamentamos de verdade que nesta ocasión non estivésemos á altura; xa tomamos nota co equipo para corrixilo.${contactTailGl} Un saúdo, ${signature}.`,
        ai_provider: 'local_fallback',
      }
    }
    return {
      detected_language: 'gl',
      sentiment,
      topic_tags: topics,
      requires_human_attention: false,
      crisis_note: null,
      reply_short: `Moitas grazas${greetName} polas túas ${input.rating} estrelas! Vémonos pronto por ${profile.restaurant_name}. — ${signature}`,
      reply_warm: `Ola${greetName}, moitísimas grazas pola túa valoración e por pasar por ${profile.restaurant_name}! Comentarios así dan moito ánimo a todo o equipo. Agardámoste de volta cando queiras! Un saúdo, ${signature}.`,
      ai_provider: 'local_fallback',
    }
  }

  // Español (y resto de idiomas en fallback)
  if (isCrisis) {
    return {
      detected_language: lang,
      sentiment,
      topic_tags: topics,
      requires_human_attention: true,
      crisis_note: crisisNote,
      reply_short: `Hola${greetName}, gracias por tu comentario. Sentimos mucho que tu experiencia no estuviera a la altura.${contactTailEs} — ${signature}`,
      reply_warm: `Hola${greetName}, gracias por tomarte el tiempo de contarnos lo ocurrido en ${profile.restaurant_name}. Sentimos sinceramente que en esta ocasión no te llevaras la experiencia que buscamos ofrecer; ya lo estamos revisando con el equipo para mejorarlo.${contactTailEs} Un saludo, ${signature}.`,
      ai_provider: 'local_fallback',
    }
  }

  return {
    detected_language: lang,
    sentiment,
    topic_tags: topics,
    requires_human_attention: false,
    crisis_note: null,
    reply_short: `¡Muchas gracias${greetName} por tus ${input.rating} estrellas! Te esperamos pronto de vuelta en ${profile.restaurant_name}. — ${signature}`,
    reply_warm: `¡Hola${greetName}, mil gracias por pasarte por ${profile.restaurant_name} y dedicarnos unas palabras! Nos alegra muchísimo saber que disfrutaste de la visita; comentarios así motivan a todo el equipo cada día. ¡Aquí tienes tu casa cuando quieras volver! Un abrazo, ${signature}.`,
    ai_provider: 'local_fallback',
  }
}

export async function generateReviewReplyPack(
  profile: BusinessAiProfile,
  input: ReviewReplyInput
): Promise<GeneratedReviewAnalysis> {
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) {
    return buildLocalFallback(profile, input)
  }

  const systemPrompt = buildBusinessSystemPrompt(profile, 'reviews')
  const userPrompt = `Analiza esta reseña de Google Maps y devuelve EXCLUSIVAMENTE un objeto JSON válido con las claves exactas:
{
  "detected_language": "es" | "gl" | "en" | "pt" | "fr" | "de" | "it" | "other",
  "sentiment": "positive" | "neutral" | "negative",
  "topic_tags": string[],
  "crisis_note": string | null,
  "reply_short": string,
  "reply_warm": string
}

DATOS DE LA RESEÑA:
- Cliente: ${input.reviewer_name || 'Cliente'}
- Estrellas: ${input.rating}/5
- Texto: ${input.review_text.trim() ? `"${input.review_text.trim()}"` : '(Sin comentario escrito, solo puntuación en estrellas)'}`

  const candidateModels = Array.from(
    new Set([
      process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite',
      'gemini-3.5-flash',
      'gemini-3.8-flash',
    ])
  )

  try {
    let rawText: string | undefined

    for (const modelName of candidateModels) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
            generationConfig: {
              temperature: 0.45,
              maxOutputTokens: 1200,
              responseMimeType: 'application/json',
            },
          }),
          cache: 'no-store',
        }
      )

      if (!res.ok) {
        const errTxt = await res.text().catch(() => '')
        console.warn(`[ReviewResponder] Gemini (${modelName}) non-OK:`, res.status, errTxt.slice(0, 200))
        if (res.status === 404 || res.status === 400) continue
        break
      }

      const data = await res.json()
      const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text
      if (text) {
        rawText = text
        break
      }
    }

    if (!rawText) {
      return buildLocalFallback(profile, input)
    }

    const cleaned = rawText
      .trim()
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')

    const parsed = GeminiReviewSchema.safeParse(JSON.parse(cleaned))
    if (!parsed.success) {
      console.warn('[ReviewResponder] Gemini JSON schema mismatch:', parsed.error.issues)
      return buildLocalFallback(profile, input)
    }

    const v = parsed.data
    const normalizedLang = v.detected_language.toLowerCase().slice(0, 5)
    const filteredTags = v.topic_tags
      .map((t) => t.toLowerCase().trim())
      .filter((t) => ALLOWED_TAGS.has(t))
      .slice(0, 5)

    // Invariante de seguridad: toda reseña <= 3 estrellas o negativa exige revisión humana obligatoria
    const requiresHuman = input.rating <= 3 || v.sentiment === 'negative'

    return {
      detected_language: normalizedLang,
      sentiment: input.rating <= 2 ? 'negative' : v.sentiment,
      topic_tags: filteredTags,
      requires_human_attention: requiresHuman,
      crisis_note: requiresHuman
        ? v.crisis_note?.trim() ||
          `Reseña de ${input.rating}★: revisa el borrador antes de publicar y ofrece contacto privado sin poner excusas.`
        : null,
      reply_short: v.reply_short.trim(),
      reply_warm: v.reply_warm.trim(),
      ai_provider: 'gemini',
    }
  } catch (err) {
    console.warn('[ReviewResponder] Gemini error, falling back:', err)
    return buildLocalFallback(profile, input)
  }
}
