"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { GA_MEASUREMENT_ID, startAnalytics, stopAnalytics, trackPageView } from "@/lib/analytics";
import { setConsent, type ConsentChoice } from "@/lib/analytics-consent";
import { onOpenPrivacyPreferences } from "@/components/analytics/preferences-event";
import { useConsent } from "@/components/analytics/use-consent";

/** Marca o botão principal da primeira tela, que o aviso não pode cobrir. */
const PRIMARY_CTA = "[data-primary-cta]";
/** Respiro mínimo entre o aviso e o botão, em px. */
const GAP = 8;

/** Liga ou desliga a medição conforme a escolha e pergunta quando ainda não há escolha. */
export function ConsentBanner() {
  const consent = useConsent();
  const pathname = usePathname();
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (consent === "granted") {
      startAnalytics();
      trackPageView();
    } else if (consent !== null) {
      stopAnalytics();
    }
  }, [consent, pathname]);

  useEffect(() => onOpenPrivacyPreferences(setTrigger), []);

  if (!GA_MEASUREMENT_ID || consent === null || consent === "unavailable") return null;
  if (consent !== "pending" && !trigger) return null;

  function choose(choice: ConsentChoice) {
    setConsent(choice);
    trigger?.focus({ preventScroll: true });
    setTrigger(null);
  }

  return (
    <ConsentCard
      key={trigger ? "reopened" : "first"}
      current={consent === "pending" ? null : consent}
      reopened={trigger !== null}
      onChoose={choose}
    />
  );
}

interface ConsentCardProps {
  current: ConsentChoice | null;
  reopened: boolean;
  onChoose: (choice: ConsentChoice) => void;
}

function ConsentCard({ current, reopened, onChoose }: ConsentCardProps) {
  const t = useTranslations("consent");
  const titleId = useId();
  const card = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(reopened);

  // Em telas baixas o cartão alcançaria o botão principal: espera a rolagem liberar o espaço.
  useLayoutEffect(() => {
    if (visible) return;
    function revealWhenClear() {
      const cta = document.querySelector(PRIMARY_CTA)?.getBoundingClientRect();
      const area = card.current?.getBoundingClientRect();
      const covers =
        cta &&
        area &&
        cta.bottom > area.top - GAP &&
        cta.top < area.bottom + GAP &&
        cta.right > area.left - GAP &&
        cta.left < area.right + GAP;
      if (!covers) setVisible(true);
    }
    revealWhenClear();
    window.addEventListener("scroll", revealWhenClear, { passive: true });
    window.addEventListener("resize", revealWhenClear);
    return () => {
      window.removeEventListener("scroll", revealWhenClear);
      window.removeEventListener("resize", revealWhenClear);
    };
  }, [visible]);

  // Só quem pediu para reabrir recebe o foco; na primeira visita ele não sai de onde está.
  useEffect(() => {
    if (reopened) card.current?.focus({ preventScroll: true });
  }, [reopened]);

  return (
    <section
      ref={card}
      tabIndex={-1}
      aria-labelledby={titleId}
      data-consent-banner
      data-visible={visible}
      className="consent-card fixed right-3 bottom-3 left-3 z-40 rounded-2xl p-4 sm:right-auto sm:bottom-5 sm:left-5 sm:w-[25rem] sm:p-5"
    >
      <p id={titleId} className="font-semibold">
        {t("title")}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-pretty">
        {t("body")}{" "}
        <Link href="/privacidade" className="font-medium underline underline-offset-4">
          {t("privacy")}
        </Link>
      </p>
      {current && (
        <p className="mt-2 text-sm font-medium">{t(current === "granted" ? "currentGranted" : "currentDenied")}</p>
      )}
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Button variant="secondary" className="h-11 cursor-pointer" onClick={() => onChoose("denied")}>
          {t("deny")}
        </Button>
        <Button variant="secondary" className="h-11 cursor-pointer" onClick={() => onChoose("granted")}>
          {t("accept")}
        </Button>
      </div>
    </section>
  );
}
