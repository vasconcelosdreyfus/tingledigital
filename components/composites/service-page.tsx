import * as React from "react";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/primitives/container";
import { Timeline } from "@/components/shared/timeline";
import { FeatureGrid, type FeatureIconName } from "@/components/shared/feature-grid";
import { TestimonialBlock } from "@/components/shared/testimonial-block";
import { CtaSection } from "@/components/shared/cta-section";
import type { ServicePageData } from "@/types/service";
import { ServiceCases } from "@/components/shared/service-cases";
import { PartnerExperience } from "@/components/shared/partner-experience";
import type { Locale } from "@/i18n/routing";
import { getServiceCases } from "@/content/data/portfolio";

interface ServicePageProps {
  data: ServicePageData;
}

export async function ServicePage({ data }: ServicePageProps) {
  const t = await getTranslations("featuredProjects");
  const page = await getTranslations("servicePage");
  const quotes = await getTranslations("testimonials");
  const locale = (await getLocale()) as Locale;
  const photo = data.spotlightPhoto;
  const spotlightStats = photo ? [0, 1].map((index) => ({
    value: photo.kind === "qbanho" ? t(`scale.${index === 0 ? "thousands" : "millions"}`) : t(`circuito.metric${index}Value`),
    label: t(`${photo.kind}.metric${index}Label`),
  })) : data.spotlightStats;
  return (
    <>
      <PageHero
        eyebrow={data.heroEyebrow}
        title={data.heroTitle}
        subtitle={data.heroSubtitle}
        piece={data.pillar === "utilities" ? "orange" : "green"}
        primaryCta={{ label: data.heroCtaLabel, href: data.heroCtaHref }}
        secondaryCta={{ label: page("cases"), href: "/cases" }}
      />

      <Timeline
        eyebrow={data.methodEyebrow}
        title={data.methodTitle}
        steps={data.methodSteps}
      />

      <section id={photo?.kind === "qbanho" ? "qbanho" : photo?.kind === "circuito" ? "circuito-musical" : undefined} className="scroll-mt-24 py-16 lg:py-24" style={{ borderTop: "1px solid var(--border)", backgroundColor: "var(--surface-elevated)" }}>
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-eyebrow mb-4" style={{ color: "var(--text-secondary)" }}>{photo ? t(`${photo.kind}.category`) : data.spotlightEyebrow}</p>
              <h2 className="text-display-2 text-balance" style={{ color: "var(--text)" }}>{photo ? t(`${photo.kind}.title`) : data.spotlightTitle}</h2>
              <p className="mt-6 text-lg leading-relaxed text-pretty" style={{ color: "var(--text-secondary)" }}>{photo ? t(`${photo.kind}.delivery`) : data.spotlightBody}</p>
              <dl className="mt-10 grid grid-cols-2 gap-6">
                {spotlightStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-3xl font-semibold" style={{ color: "var(--text)" }}>{stat.value}</dt>
                    <dd className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {photo ? (
              <figure>
                <div className="relative aspect-[16/11] overflow-hidden rounded-xl"
                  style={{ backgroundColor: photo.kind === "qbanho" ? "#f3f3f1" : "var(--surface)" }}>
                  <Image src={photo.src} alt={t(`${photo.kind}.alt`)} fill sizes="(min-width: 1024px) 45vw, 100vw" className={photo.kind === "qbanho" ? "object-contain" : "object-cover"} />
                </div>
                <figcaption className="mt-3 text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  <a href={photo.creditHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{t(`${photo.kind}.caption`)}</a>
                </figcaption>
              </figure>
            ) : (
            <div
              className="min-h-72 rounded-2xl flex items-center justify-center p-8 sm:p-12"
              style={{ border: "1px solid var(--border)", backgroundColor: "var(--bg)" }}
            >
              {data.spotlightImage && (
                <Image {...data.spotlightImage} alt={data.spotlightImage.alt} sizes="(max-width: 639px) 65vw, 276px" className="h-auto w-full max-w-[276px]" />
              )}
              {data.spotlightPartners && (
                <ol className="w-full text-center" aria-label="A parceria dos trocadores de calor">
                  {data.spotlightPartners.map((partner, index) => (
                    <li key={partner.name}>
                      {index > 0 && <ArrowDown className="mx-auto my-5 size-5" style={{ color: "var(--text-muted)" }} aria-hidden />}
                      <p className="text-xl sm:text-2xl font-semibold tracking-tight">{partner.name}</p>
                      <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>{partner.role}</p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            )}
          </div>
        </Container>
      </section>

      <ServiceCases
        cases={getServiceCases(locale).filter((project) => project.pillar === data.pillar)}
        eyebrow={page("casesEyebrow")}
        title={page(data.pillar === "utilities" ? "utilitiesCases" : "consultoriaCases")}
      />

      <PartnerExperience />

      <FeatureGrid
        eyebrow={data.topicsEyebrow}
        title={data.topicsTitle}
        columns={data.topics.length === 4 ? 4 : 3}
        items={data.topics.map((t) => ({
          title: t.title,
          description: t.description,
          iconName: t.iconName as FeatureIconName,
        }))}
      />

      {data.testimonials.length > 0 && data.testimonials[0] && (
        <TestimonialBlock testimonial={data.testimonials[0]} eyebrow={quotes("fieldEyebrow")} />
      )}

      <CtaSection
        title={data.finalCtaTitle}
        body={data.finalCtaBody}
        primaryCta={{ label: page("talk"), href: "/contato" }}
        secondaryCta={{ label: page("allCases"), href: "/cases" }}
      />
    </>
  );
}
