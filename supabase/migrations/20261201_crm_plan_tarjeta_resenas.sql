-- ==============================================================================
-- FLUXO CRM: Añadir puerta de entrada 'tarjeta_resenas' en escalera comercial
-- Orden: Tarjeta Reseñas (25 € pago único) -> Carta QR (15 €/mes) ->
--        Plan Mozo (47 €/mes) -> Sistema Completo (97 €/mes / Promo Fundador 50 €)
-- ==============================================================================

ALTER TABLE public.crm_leads DROP CONSTRAINT IF EXISTS crm_leads_target_plan_check;

ALTER TABLE public.crm_leads ADD CONSTRAINT crm_leads_target_plan_check
  CHECK (target_plan IN (
    'tarjeta_resenas',
    'carta_15',
    'mozo_47',
    'fundador_50',
    'full_97',
    'carta_39',
    'sala_69',
    'full_99',
    'suite_139'
  ));
