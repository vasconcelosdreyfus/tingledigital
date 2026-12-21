import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AppCard } from "@/components/apps/app-card";
import cardStyles from "@/components/apps/app-card.module.css";
import { Container } from "@/components/primitives/container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FeaturedCases } from "@/components/shared/featured-cases";
import { PageHero } from "@/components/shared/page-hero";
import { ServiceCases } from "@/components/shared/service-cases";
import { getPortfolio } from "@/content/data/portfolio";
import { gridSpan } from "@/lib/grid-span";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page-locale";
import styles from "../justified-copy.module.css";

/** Ordem da página. Os ids são âncoras públicas: não renomear. */
const groups = [
  { key: "products", id: "aplicacoes" },
  { key: "experiences", id: "experiencias-digitais" },
  { key: "energy", id: "energia-negocios" },
  { key: "culture", id: "cultura-impacto" },
  { key: "testing", id: "em-teste" },
] as const;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "cases", "/cases");
}

export default async function CasesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("portfolio");
  const common = await getTranslations("common");
  const portfolio = getPortfolio(locale);

  function appsSection(key: "products" | "experiences" | "testing", id: string) {
    const testing = key === "testing";
    return (
      <section
        id={id}
        data-portfolio-group={key}
        aria-labelledby={`${id}-title`}
        className={`scroll-mt-16 border-t py-12 lg:py-24 ${
          testing ? "border-dashed border-[var(--text-secondary)] bg-[var(--surface-elevated)]" : "border-[var(--border)]"
        }`}
      >
        <Container>
          <p className="text-eyebrow mb-3">{t(`${key}.label`)}</p>
          <h2 id={`${id}-title`} className="text-display-2 max-w-3xl text-balance">{t(`${key}.title`)}</h2>
          <p className="mt-4 mb-7 lg:mb-10 max-w-2xl text-lg text-[var(--text-secondary)]">{t(`${key}.description`)}</p>
          <div className={cardStyles.grid}>
            {portfolio[key].map((app, index, group) => (
              <div
                key={app.slug}
                className={cardStyles.item}
                style={{ "--span": gridSpan(index, group.length, key === "products") } as CSSProperties}
                data-wide={gridSpan(index, group.length, key === "products") === 6}
                data-app={app.slug}
              >
                <AppCard app={app} />
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <div className={styles.page}>
      <Breadcrumbs
        items={[
          { label: common("home"), href: "/" },
          { label: "Cases", href: "/cases" },
        ]}
      />
      <PageHero title={t("title")} subtitle={t("subtitle")}>
        <nav aria-label={t("navLabel")} className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
            {groups.map(({ key, id }) => (
              <li key={key}>
                <Link href={`#${id}`} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline underline-offset-4">
                  {t(`${key}.label`)}
                  <span className="font-normal text-[var(--text-secondary)] tabular-nums">{portfolio[key].length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <FeaturedCases />
      {appsSection("products", "aplicacoes")}
      {appsSection("experiences", "experiencias-digitais")}
      <div id="projetos" className="scroll-mt-16">
        <ServiceCases cases={portfolio.energy} id="energia-negocios" eyebrow={t("energy.label")} title={t("energy.title")} />
        <ServiceCases cases={portfolio.culture} id="cultura-impacto" eyebrow={t("culture.label")} title={t("culture.title")} />
      </div>
      {appsSection("testing", "em-teste")}
    </div>
  );
}
