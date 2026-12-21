"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";

/** Leva à mesma página no outro idioma (/cases e /en/cases). */
export function LocaleToggle({ onNavigate }: { onNavigate?: () => void }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("header");
  const english = locale === "en";
  // Endereço final, montado à mão: o Link do next-intl passaria por /pt/... e redirecionaria.
  const target = english ? pathname : `/en${pathname === "/" ? "" : pathname}`;
  return (
    <Link
      href={target}
      hrefLang={english ? "pt-BR" : "en"}
      lang={english ? "pt-BR" : "en"}
      aria-label={t("switchLocale")}
      onClick={onNavigate}
      className="pressable inline-flex min-h-10 items-center gap-1 rounded-full px-2 text-xs font-medium tracking-[0.04em]"
    >
      {(["pt", "en"] as const).map((code, index) => (
        <span key={code} className="inline-flex gap-1">
          {index > 0 && <span aria-hidden className="text-[var(--text-secondary)]">·</span>}
          <span className={code === locale ? "font-semibold text-[var(--text)] underline underline-offset-4" : "text-[var(--text-secondary)]"}>
            {code.toUpperCase()}
          </span>
        </span>
      ))}
    </Link>
  );
}
