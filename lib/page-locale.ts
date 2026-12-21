import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import type { ShareImageKey } from "@/content/data/share-images";
import { buildPageMetadata } from "./social-metadata";

export interface LocaleParams {
  params: Promise<{ locale: string }>;
}

export async function resolveLocale(params: LocaleParams["params"]): Promise<Locale> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return locale;
}

/** Título e descrição vêm de `meta` em messages/*.json; canonical, hreflang e imagem saem do caminho. */
export async function pageMetadata(
  locale: Locale,
  page: ShareImageKey | "obrigado",
  path: string,
  options: Pick<Parameters<typeof buildPageMetadata>[0], "robots" | "officialUrl"> = {},
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `meta.${page}` });
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path,
    locale,
    image: page === "obrigado" ? "contato" : page,
    absoluteTitle: page === "home",
    ...options,
  });
}
