import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/primitives/container";
import { Reveal } from "@/components/motion/reveal";
import { CandidateScreens, CognitaScreens, EterScreens, PhotoPanel } from "@/components/shared/product-screens";
import { cognitaImpactThousands } from "@/content/data/cognita-impact";
import { apps } from "@/content/data/apps";
import { cn } from "@/lib/utils";

type ProjectKey = "cognita" | "eter" | "candidate" | "rock";

/** Os dois primeiros números da aplicação no catálogo (fonte única em apps.ts). */
function firstMetrics(slug: string): [number, number] {
  const [first, second] = apps.find((app) => app.slug === slug)!.metrics!;
  return [first!, second!].map((metric) => Number(metric.value.replace(/\./g, ""))) as [number, number];
}

const rockMetrics = firstMetrics("leitura-delas");
const candidateMetrics = firstMetrics("the-candidate");

const projects: { key: ProjectKey; href: string }[] = [
  { key: "cognita", href: "/cognita" },
  { key: "eter", href: "https://eter.social" },
  { key: "candidate", href: "https://thecandidate.app" },
  { key: "rock", href: "/cases#leitura-delas" },
];

export async function HomeFeaturedProjects() {
  const t = await getTranslations("featuredProjects");
  const format = await getFormatter();
  const locale = await getLocale();

  const values: Record<ProjectKey, [string, string]> = {
    cognita: [
      `${format.number(cognitaImpactThousands.enrollments)}${t("thousandPlus")}`,
      `${format.number(cognitaImpactThousands.surveyResponses)}${t("thousandPlus")}`,
    ],
    eter: [t("eter.metric0Value"), t("eter.metric1Value")],
    candidate: [format.number(candidateMetrics[0]), format.number(candidateMetrics[1])],
    rock: [format.number(rockMetrics[0]), format.number(rockMetrics[1])],
  };

  const media: Record<ProjectKey, ReactNode> = {
    cognita: <CognitaScreens alt={t("cognita.alt")} altPhone={t("cognita.altPhone")} />,
    eter: <EterScreens alt={t("eter.alt")} altPhone={t("eter.altPhone")} />,
    candidate: <CandidateScreens locale={locale} alt={t("candidate.alt")} altPhone={t("candidate.altPhone")} />,
    rock: (
      <PhotoPanel
        src="/cases/rock-in-rio-espaco-plural.webp"
        width={1440}
        height={961}
        alt={t("rock.alt")}
        color="var(--brand-red)"
      />
    ),
  };

  return (
    <section id="projetos" aria-labelledby="featured-projects-title" className="scroll-mt-16 border-t border-[var(--border)] py-14 lg:py-24">
      <Container>
        <h2 id="featured-projects-title" className="text-display-2 max-w-2xl text-balance">
          {t("title")}
        </h2>
        <div className="mt-9 space-y-14 lg:mt-14 lg:space-y-24">
          {projects.map(({ key, href }, index) => {
            const external = href.startsWith("https://");
            const Arrow = external ? ArrowUpRight : ArrowRight;
            return (
              <Reveal key={key}>
                <article data-featured-project={key} className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
                  <figure className={cn("lg:col-span-7", index % 2 === 1 && "lg:order-2")}>
                    {media[key]}
                    <figcaption className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {t(`${key}.caption`)}
                    </figcaption>
                  </figure>
                  <div className="lg:col-span-5">
                    <h3 className="text-[2rem] leading-none font-semibold sm:text-[2.75rem]">{t(`${key}.title`)}</h3>
                    <p className="mt-3 text-lg leading-snug font-medium text-pretty">{t(`${key}.lead`)}</p>
                    <p className="mt-3 leading-relaxed text-pretty text-[var(--text-secondary)]">{t(`${key}.delivery`)}</p>
                    <dl className="mt-5 grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-4">
                      {([0, 1] as const).map((metric) => (
                        <div key={metric} className="flex flex-col gap-1" data-project-metric={metric}>
                          <dt className="order-2 text-sm leading-snug text-[var(--text-secondary)]">
                            {t(`${key}.metric${metric}Label`)}
                          </dt>
                          <dd className="tracking-tight text-[1.75rem] leading-tight font-semibold whitespace-nowrap tabular-nums">
                            {values[key][metric]}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <Link
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="link-arrow mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                    >
                      {t(`${key}.cta`)}
                      <Arrow className="size-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
