"use client";

import { useSyncExternalStore } from "react";
import { getConsent, subscribeConsent, type ConsentState } from "@/lib/analytics-consent";

/** `null` no servidor e na hidratação: nada do aviso entra no HTML estático. */
export function useConsent(): ConsentState | null {
  return useSyncExternalStore<ConsentState | null>(subscribeConsent, getConsent, () => null);
}
