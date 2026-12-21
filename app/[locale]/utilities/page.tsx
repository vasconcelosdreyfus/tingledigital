import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ServicePage } from "@/components/composites/service-page";
import { utilities } from "@/content/data/services/utilities";
import { utilitiesEn } from "@/content/data/services/utilities-en";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page-locale";
import styles from "../justified-copy.module.css";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "utilities", "/utilities");
}

export default async function UtilitiesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const nav = await getTranslations("header.nav");
  return (
    <div className={styles.page}>
      <Breadcrumbs
        items={[
          { label: t("home"), href: "/" },
          { label: nav("utilities"), href: "/utilities" },
        ]}
      />
      <ServicePage data={locale === "en" ? utilitiesEn : utilities} />
    </div>
  );
}
