-- Cerebro Único del Local + Sistema de Respuestas IA a Reseñas (base reutilizable para Voz/WhatsApp)
CREATE TABLE IF NOT EXISTS public.business_ai_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  crm_lead_id uuid REFERENCES public.crm_leads(id) ON DELETE SET NULL,
  restaurant_name text NOT NULL,
  city text NOT NULL DEFAULT '',
  google_place_id text,
  google_review_url text,
  brand_tone text NOT NULL DEFAULT 'cercano' CHECK (brand_tone IN ('cercano', 'formal', 'gallego', 'familiar', 'moderno')),
  signature_text text NOT NULL DEFAULT '',
  signature_dishes text[] NOT NULL DEFAULT '{}',
  opening_hours_text text NOT NULL DEFAULT '',
  reservation_policy text NOT NULL DEFAULT '',
  allergen_policy text NOT NULL DEFAULT '',
  pets_terrace_policy text NOT NULL DEFAULT '',
  escalation_phone text NOT NULL DEFAULT '',
  custom_instructions text NOT NULL DEFAULT '',
  auto_reply_positive boolean NOT NULL DEFAULT false,
  google_rating numeric(2,1),
  google_reviews_count integer,
  last_google_sync_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_business_ai_profiles_slug ON public.business_ai_profiles (slug);
CREATE INDEX IF NOT EXISTS idx_business_ai_profiles_crm_lead ON public.business_ai_profiles (crm_lead_id);

CREATE TABLE IF NOT EXISTS public.review_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL,
  profile_id uuid REFERENCES public.business_ai_profiles(id) ON DELETE CASCADE,
  external_review_id text,
  source text NOT NULL DEFAULT 'manual' CHECK (source IN ('google_places', 'manual', 'gbp_api')),
  reviewer_name text NOT NULL,
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  review_text text NOT NULL DEFAULT '',
  review_time_text text,
  detected_language text NOT NULL DEFAULT 'es',
  sentiment text NOT NULL DEFAULT 'positive' CHECK (sentiment IN ('positive', 'neutral', 'negative')),
  topic_tags text[] NOT NULL DEFAULT '{}',
  requires_human_attention boolean NOT NULL DEFAULT false,
  crisis_note text,
  reply_short text NOT NULL DEFAULT '',
  reply_warm text NOT NULL DEFAULT '',
  selected_reply text NOT NULL DEFAULT '',
  ai_provider text NOT NULL DEFAULT 'local_fallback' CHECK (ai_provider IN ('gemini', 'local_fallback')),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'published', 'dismissed')),
  responded_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_review_responses_slug ON public.review_responses (slug);
CREATE INDEX IF NOT EXISTS idx_review_responses_status ON public.review_responses (slug, status);
CREATE UNIQUE INDEX IF NOT EXISTS idx_review_responses_slug_external
  ON public.review_responses (slug, external_review_id)
  WHERE external_review_id IS NOT NULL;

ALTER TABLE public.business_ai_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_responses ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'business_ai_profiles' AND policyname = 'Permitir acceso administrativo y de servicio a business_ai_profiles'
  ) THEN
    CREATE POLICY "Permitir acceso administrativo y de servicio a business_ai_profiles"
      ON public.business_ai_profiles FOR ALL TO public USING (true) WITH CHECK (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'review_responses' AND policyname = 'Permitir acceso administrativo y de servicio a review_responses'
  ) THEN
    CREATE POLICY "Permitir acceso administrativo y de servicio a review_responses"
      ON public.review_responses FOR ALL TO public USING (true) WITH CHECK (true);
  END IF;
END $$;
