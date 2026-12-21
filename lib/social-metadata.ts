import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import type { ShareImageKey } from "@/content/data/share-images";

export const SITE_URL = "https://tingledigital.com";
export const SITE_NAME = "Tingle Digital";

const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en" };

/** URL pública de uma rota: português sem prefixo, inglês em /en. */
export function localizedUrl(path: string, locale: Locale): string {
  const suffix = path === "/" ? "" : path;
  if (locale === "en") return `${SITE_URL}/en${suffix}`;
  return `${SITE_URL}${suffix || "/"}`;
}

/** hreflang recíproco; o português também é o padrão para os demais idiomas. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    [HTML_LANG.pt]: localizedUrl(path, "pt"),
    [HTML_LANG.en]: localizedUrl(path, "en"),
    "x-default": localizedUrl(path, "pt"),
  };
}

export function htmlLang(locale: Locale): string {
  return HTML_LANG[locale];
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  /** Imagem de compartilhamento própria da página (app/og). */
  image: ShareImageKey;
  absoluteTitle?: boolean;
  /** Endereço oficial em outro domínio: vira o canonical e dispensa hreflang. */
  officialUrl?: string;
  robots?: Metadata["robots"];
}

export function buildPageMetadata({
  title,
  description,
  path,
  locale,
  image,
  absoluteTitle = false,
  officialUrl,
  robots,
}: BuildMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${SITE_NAME}`;
  const url = officialUrl ?? localizedUrl(path, locale);
  const images = [
    { url: `/og/${locale}/${image}.png`, width: 1200, height: 630, alt: fullTitle },
  ];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: officialUrl
      ? { canonical: officialUrl }
      : { canonical: url, languages: languageAlternates(path) },
    ...(robots ? { robots } : {}),
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: locale === "en" ? "en_US" : "pt_BR",
      alternateLocale: locale === "en" ? "pt_BR" : "en_US",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((img) => img.url),
    },
  };
}
