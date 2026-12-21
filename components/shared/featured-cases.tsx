import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/primitives/container";
import { CognitaScreens, PhotoPanel } from "@/components/shared/product-screens";
import { getFeaturedCases, type FeaturedCaseSlug } from "@/content/data/featured-cases";

// Marcas oficiais publicadas pela Rock World.
const festivals = [
  { name: "The Town", src: "/apps/logos/the-town.png", width: 588, height: 124 },
  { name: "Lollapalooza", src: "/apps/logos/lollapalooza.png", width: 545, height: 129 },
  { name: "Rock in Rio", src: "/apps/logos/rock-in-rio-wordmark.png", width: 596, height: 154 },
];

export async function FeaturedCases() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("portfolio.featured");
  const project = await getTranslations("featuredProjects");

  const media: Record<FeaturedCaseSlug, { node: ReactNode; caption: string }> = {
    "rock-in-rio": {
      node: (
        <PhotoPanel src="/cases/rock-in-rio-espaco-plural.webp" width={1440} height={961} alt={project("rock.alt")} color="var(--brand-red)" />
      ),
      caption: project("rock.caption"),
    },
    epes: {
      node: <CognitaScreens alt={project("cognita.alt")} altPhone={project("cognita.altPhone")} />,
      caption: project("cognita.captionCase"),
    },
    qbanho: {
      node: (
        <PhotoPanel src="/cases/qbanho-trocador.webp" width={1440} height={1080} alt={project("qbanho.alt")} color="var(--brand-yellow)" />
      ),
      caption: project("qbanho.caption"),
    },
  };

  return (
    <section id="destaques" aria-labelledby="featured-cases-title" className="scroll-mt-20 border-t border-[var(--border)] py-10 lg:py-24">
      <Container>
        <h2 id="featured-cases-title" className="text-display-2 max-w-3xl text-balance">{t("title")}</h2>
        <div className="mt-7 space-y-12 lg:mt-14 lg:space-y-24">
          {getFeaturedCases(locale).map((entry) => (
            <article key={entry.slug} data-featured-case={entry.slug} className="grid gap-5 lg:grid-cols-12 lg:gap-14">
              <figure className="lg:col-span-6">
                {media[entry.slug].node}
                <figcaption className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {media[entry.slug].caption}
                </figcaption>
                {entry.slug === "rock-in-rio" && (
                  <div className="mt-4 lg:mt-6" data-rock-festivals>
                    <p className="mb-3 text-xs text-[var(--text-secondary)]">{project("rock.festivalsLabel")}</p>
                    <ul className="grid max-w-md grid-cols-3 items-center gap-6">
                      {festivals.map(({ name, ...logo }) => (
                        <li key={name}>
                          <Image {...logo} alt={name} sizes="160px" className="h-8 w-full object-contain object-left opacity-75 brightness-0 dark:opacity-90 dark:invert" />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </figure>
              <div className="lg:col-span-6">
                <p className="text-sm text-[var(--text-secondary)]">{entry.client}</p>
                <h3 className="mt-2 text-2xl font-semibold text-balance sm:text-3xl">{entry.title}</h3>
                <dl className="mt-4 space-y-3 lg:mt-6 lg:space-y-4">
                  {(["problem", "role"] as const).map((field) => (
                    <div key={field}>
                      <dt className="text-sm font-semibold">{t(field)}</dt>
                      <dd className="mt-1 leading-relaxed text-pretty text-[var(--text-secondary)]">{entry[field]}</dd>
                    </div>
                  ))}
                </dl>
                <h4 className="mt-4 border-t lg:mt-6 border-[var(--border)] pt-4 font-sans text-sm font-semibold">{t("result")}</h4>
                <dl className="mt-3 grid grid-cols-3 gap-x-4 gap-y-5 sm:gap-x-6">
                  {entry.results.map((result) => (
                    <div key={result.label} className="flex flex-col gap-1">
                      <dt className="order-2 text-xs leading-snug sm:text-sm text-[var(--text-secondary)]">{result.label}</dt>
                      <dd className="tracking-tight text-xl leading-tight font-semibold whitespace-nowrap tabular-nums sm:text-[1.75rem]">
                        {result.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link href={entry.link.href} className="link-arrow mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
                  {entry.link.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
