"use client";

import { useTranslations } from "next-intl";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { openPrivacyPreferences } from "@/components/analytics/preferences-event";
import { useConsent } from "@/components/analytics/use-consent";

/** Link discreto do rodapé que reabre a escolha sobre a medição. */
export function PrivacyPreferencesButton() {
  const t = useTranslations("consent");
  const consent = useConsent();
  if (!GA_MEASUREMENT_ID || consent === "unavailable") return null;
  return (
    <button
      type="button"
      onClick={(event) => openPrivacyPreferences(event.currentTarget)}
      disabled={consent === null}
      className="press-ink inline-flex min-h-6 cursor-pointer items-center text-left underline underline-offset-4 disabled:cursor-default self-start"
    >
      {t("preferences")}
    </button>
  );
}
