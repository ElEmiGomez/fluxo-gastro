import crypto from 'crypto'

export interface FetchedGoogleReview {
  external_review_id: string
  reviewer_name: string
  rating: number
  review_text: string
  review_time_text: string | null
  detected_language: string
}

export interface GooglePlaceSyncResult {
  placeId: string
  displayName?: string
  rating: number | null
  userRatingCount: number | null
  openingHoursText: string | null
  reviews: FetchedGoogleReview[]
  apiUsed: 'places_v1' | 'places_legacy'
}

export function extractPlaceIdFromUrl(url?: string | null): string | null {
  if (!url) return null
  const match = url.match(/[?&](?:placeid|query_place_id)=([^&]+)/i)
  if (!match) return null
  try {
    return decodeURIComponent(match[1]).trim() || null
  } catch {
    return match[1].trim() || null
  }
}

function makeFallbackExternalId(author: string, rating: number, text: string, timeText: string): string {
  const hash = crypto
    .createHash('sha1')
    .update(`${author}|${rating}|${text.slice(0, 140)}|${timeText}`)
    .digest('hex')
    .slice(0, 16)
  return `gp_${hash}`
}

/**
 * Sincroniza reseñas reales (hasta las 5 que devuelve Google Places), nota media,
 * total de reseñas y horarios oficiales usando GOOGLE_MAPS_API_KEY.
 */
export async function fetchGooglePlaceReviews(placeId: string): Promise<GooglePlaceSyncResult> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY?.trim()
  if (!apiKey) {
    throw new Error('Falta configurar GOOGLE_MAPS_API_KEY en el servidor')
  }

  const cleanPlaceId = placeId.trim()
  if (!cleanPlaceId) {
    throw new Error('Este local no tiene un Google Place ID configurado')
  }

  // 1. Intentar Google Places API (New v1)
  try {
    const v1Url = `https://places.googleapis.com/v1/places/${encodeURIComponent(cleanPlaceId)}`
    const v1Res = await fetch(v1Url, {
      method: 'GET',
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask':
          'id,displayName,rating,userRatingCount,regularOpeningHours.weekdayDescriptions,reviews',
      },
      cache: 'no-store',
    })

    if (v1Res.ok) {
      const data = await v1Res.json()
      const weekdayLines: string[] = Array.isArray(data?.regularOpeningHours?.weekdayDescriptions)
        ? data.regularOpeningHours.weekdayDescriptions
        : []

      const rawReviews: any[] = Array.isArray(data?.reviews) ? data.reviews : []
      const reviews: FetchedGoogleReview[] = rawReviews.map((r) => {
        const author = r?.authorAttribution?.displayName || 'Cliente Google'
        const rating = Math.min(5, Math.max(1, Number(r?.rating) || 5))
        // Preferimos originalText para responder en el idioma real del cliente
        const text = (r?.originalText?.text || r?.text?.text || '').trim()
        const lang = (r?.originalText?.languageCode || r?.text?.languageCode || 'es').toLowerCase().slice(0, 5)
        const timeText = r?.relativePublishTimeDescription || null
        const externalId =
          typeof r?.name === 'string' && r.name.trim()
            ? r.name.trim()
            : makeFallbackExternalId(author, rating, text, timeText || '')

        return {
          external_review_id: externalId,
          reviewer_name: author,
          rating,
          review_text: text,
          review_time_text: timeText,
          detected_language: lang,
        }
      })

      return {
        placeId: cleanPlaceId,
        displayName: data?.displayName?.text,
        rating: typeof data?.rating === 'number' ? data.rating : null,
        userRatingCount: typeof data?.userRatingCount === 'number' ? data.userRatingCount : null,
        openingHoursText: weekdayLines.length > 0 ? weekdayLines.join('\n') : null,
        reviews,
        apiUsed: 'places_v1',
      }
    }
  } catch (err) {
    console.warn('[GooglePlacesSync] Places v1 fallback a Legacy:', err)
  }

  // 2. Fallback a Google Places Details Legacy API
  const legacyUrl =
    `https://maps.googleapis.com/maps/api/place/details/json` +
    `?place_id=${encodeURIComponent(cleanPlaceId)}` +
    `&fields=name,rating,user_ratings_total,opening_hours,reviews` +
    `&reviews_no_translations=true` +
    `&key=${encodeURIComponent(apiKey)}`

  const legacyRes = await fetch(legacyUrl, { cache: 'no-store' })
  if (!legacyRes.ok) {
    throw new Error(`Error al consultar Google Places (${legacyRes.status})`)
  }

  const legacyData = await legacyRes.json()
  if (legacyData?.status !== 'OK' || !legacyData?.result) {
    throw new Error(
      `Google Places devolvió estado "${legacyData?.status || 'UNKNOWN'}"${
        legacyData?.error_message ? `: ${legacyData.error_message}` : ''
      }`
    )
  }

  const result = legacyData.result
  const weekdayLines: string[] = Array.isArray(result?.opening_hours?.weekday_text)
    ? result.opening_hours.weekday_text
    : []

  const rawReviews: any[] = Array.isArray(result?.reviews) ? result.reviews : []
  const reviews: FetchedGoogleReview[] = rawReviews.map((r) => {
    const author = r?.author_name || 'Cliente Google'
    const rating = Math.min(5, Math.max(1, Number(r?.rating) || 5))
    const text = (r?.text || '').trim()
    const lang = (r?.language || 'es').toLowerCase().slice(0, 5)
    const timeText = r?.relative_time_description || null
    const externalId = r?.time
      ? `gp_legacy_${cleanPlaceId}_${r.time}_${author.slice(0, 12)}`
      : makeFallbackExternalId(author, rating, text, timeText || '')

    return {
      external_review_id: externalId,
      reviewer_name: author,
      rating,
      review_text: text,
      review_time_text: timeText,
      detected_language: lang,
    }
  })

  return {
    placeId: cleanPlaceId,
    displayName: result?.name,
    rating: typeof result?.rating === 'number' ? result.rating : null,
    userRatingCount:
      typeof result?.user_ratings_total === 'number' ? result.user_ratings_total : null,
    openingHoursText: weekdayLines.length > 0 ? weekdayLines.join('\n') : null,
    reviews,
    apiUsed: 'places_legacy',
  }
}
