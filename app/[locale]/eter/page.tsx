import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ProductPage } from "@/components/composites/product-page";
import { eter } from "@/content/data/products/eter";
import { eterEn } from "@/content/data/products/eter-en";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page-locale";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "eter", "/eter", {
    // O Eter tem site próprio, que é o endereço oficial para os buscadores.
    officialUrl: "https://eter.social",
  });
}

export default async function EterPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("common");
  return (
    <>
      <Breadcrumbs
        items={[
          { label: t("home"), href: "/" },
          { label: "Cases", href: "/cases" },
          { label: "Eter", href: "/eter" },
        ]}
      />
      <ProductPage data={locale === "en" ? eterEn : eter} />
    </>
  );
}
