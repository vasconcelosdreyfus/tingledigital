import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { sobreEn } from "@/content/data/sobre-en";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page-locale";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/primitives/container";
import { TeamGrid } from "@/components/shared/team-grid";
import { Milestones } from "@/components/shared/milestones";
import { CompanyNumbers } from "@/components/shared/company-numbers";
import { Partners } from "@/components/shared/partners";
import { CtaSection } from "@/components/shared/cta-section";
import { sobre as sobrePt } from "@/content/data/sobre";
import styles from "../justified-copy.module.css";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "sobre", "/sobre");
}

export default async function SobrePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const english = locale === "en";
  const sobre = english ? sobreEn : sobrePt;
  const t = await getTranslations("common");
  return (
    <div className={styles.page}>
      <Breadcrumbs
        items={[
          { label: t("home"), href: "/" },
          { label: english ? "About" : "Sobre", href: "/sobre" },
        ]}
      />
      <PageHero
        eyebrow={sobre.hero.eyebrow}
        title={sobre.hero.title}
        subtitle={sobre.hero.subtitle}
        piece="all"
      >
        <p className="mt-5 max-w-2xl text-lg text-pretty leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {sobre.hero.productStatement}
        </p>
      </PageHero>

      <section className="py-16 lg:py-24" style={{ borderTop: "1px solid var(--border)", backgroundColor: "var(--surface-elevated)" }}>
        <Container>
          <p className="text-eyebrow mb-4" style={{ color: "var(--text-secondary)" }}>{sobre.values.eyebrow}</p>
          <h2 className="text-display-2 mb-12 max-w-3xl text-balance" style={{ color: "var(--text)" }}>{sobre.values.title}</h2>
          <div className="grid gap-12 lg:grid-cols-2">
            {sobre.values.items.map((v) => (
              <div key={v.title}>
                <h3 className="text-display-3" style={{ color: "var(--text)" }}>{v.title}</h3>
                <p className="mt-4 text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>{v.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <TeamGrid eyebrow={sobre.team.eyebrow} title={sobre.team.title} members={sobre.team.members} />

      <Milestones eyebrow={sobre.milestones.eyebrow} title={sobre.milestones.title} items={sobre.milestones.items} />

      <CompanyNumbers />
      <Partners />

      <section className="py-16 lg:py-24" style={{ borderTop: "1px solid var(--border)", backgroundColor: "var(--surface-elevated)" }}>
        <Container size="md">
          <p className="text-eyebrow mb-4" style={{ color: "var(--text-secondary)" }}>{sobre.location.eyebrow}</p>
          <h2 className="text-display-2 text-balance" style={{ color: "var(--text)" }}>{sobre.location.title}</h2>
          <p className="mt-6 text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>{sobre.location.body}</p>
        </Container>
      </section>

      <CtaSection
        title={sobre.finalCta.title}
        body={sobre.finalCta.body}
        primaryCta={{ label: english ? "Start a conversation" : "Iniciar conversa", href: "/contato" }}
        secondaryCta={{ label: english ? "View portfolio" : "Ver portfólio", href: "/cases" }}
      />
    </div>
  );
}
