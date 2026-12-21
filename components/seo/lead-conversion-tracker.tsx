"use client";

import { useEffect, useRef } from "react";
import { useConsent } from "@/components/analytics/use-consent";
import { startAnalytics, trackEvent, trackPageView } from "@/lib/analytics";

/** Conta o contato enviado, uma vez por visita à página e só com a medição aceita. */
export function LeadConversionTracker() {
  const consent = useConsent();
  const sent = useRef(false);

  useEffect(() => {
    if (consent !== "granted" || sent.current) return;
    sent.current = true;
    // Este efeito roda antes do efeito do layout: garante o gtag pronto e a visita
    // contada antes do contato. As duas chamadas são idempotentes.
    startAnalytics();
    trackPageView();
    trackEvent("generate_lead");
  }, [consent]);

  return null;
}
