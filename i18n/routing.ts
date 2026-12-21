import { defineRouting } from "next-intl/routing";

/**
 * Português fica nas URLs de sempre (/cases) e o inglês ganha endereço próprio (/en/cases).
 * O idioma vem só da URL: sem detecção por navegador ou cookie, nenhuma URL em português redireciona.
 */
export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  // hreflang é declarado em lib/social-metadata.ts e no sitemap.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
