import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ProductPage } from "@/components/composites/product-page";
import { cognita } from "@/content/data/products/cognita";
import { cognitaEn } from "@/content/data/products/cognita-en";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page-locale";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "cognita", "/cognita");
}

export default async function CognitaPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("common");
  return (
    <>
      <Breadcrumbs
        items={[
          { label: t("home"), href: "/" },
          { label: "Cases", href: "/cases" },
          { label: "Cognita", href: "/cognita" },
        ]}
      />
      <ProductPage data={locale === "en" ? cognitaEn : cognita} />
    </>
  );
}
