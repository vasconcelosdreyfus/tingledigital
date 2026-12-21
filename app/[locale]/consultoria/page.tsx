import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ServicePage } from "@/components/composites/service-page";
import { consultoria } from "@/content/data/services/consultoria";
import { consultoriaEn } from "@/content/data/services/consultoria-en";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page-locale";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "consultoria", "/consultoria");
}

export default async function ConsultoriaPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const nav = await getTranslations("header.nav");
  return (
    <>
      <Breadcrumbs
        items={[
          { label: t("home"), href: "/" },
          { label: nav("consultoria"), href: "/consultoria" },
        ]}
      />
      <ServicePage data={locale === "en" ? consultoriaEn : consultoria} />
    </>
  );
}
