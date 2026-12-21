import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/primitives/container";
import { Reveal } from "@/components/motion/reveal";
import { StatusBadge } from "@/components/apps/status-badge";
import { AppIcon } from "@/components/apps/app-icon";
import { AppsLivePlane } from "@/components/sections/home/apps-live-plane";
import { getApps } from "@/content/data/portfolio";
import type { AppEntry } from "@/types/app";

/** 4×2 no desktop e 2×4 no celular: sempre linhas completas. */
const TILES = 8;

function AppTile({ app }: { app: AppEntry }) {
  const metric = app.metrics?.[0];
  return (
    <Link href={app.page ?? `/cases#${app.slug}`} className="app-tile flex h-full flex-col rounded-2xl p-4 sm:p-6">
      <AppIcon app={app} size={56} className="app-tile-icon w-11 sm:w-14" decorative />
      <h3 className="mt-3.5 leading-tight font-semibold sm:mt-5 sm:text-lg">{app.name}</h3>
      <p className="mt-1 text-[0.8125rem] leading-snug text-[var(--text-secondary)] sm:text-sm sm:leading-relaxed">
        {app.tagline}
      </p>
      {/* No celular o cartão fica no essencial; estágio e números continuam em /cases. */}
      <div className="mt-auto hidden pt-4 sm:block">
        <StatusBadge kind={app.status.kind} label={app.status.label} />
        {metric && (
          <p className="mt-4 flex items-baseline gap-2">
            <span className="text-2xl leading-none font-semibold tracking-[-0.014em] tabular-nums">{metric.value}</span>
            <span className="text-xs text-[var(--text-secondary)]">{metric.label}</span>
          </p>
        )}
      </div>
    </Link>
  );
}

export async function HomeAppsLive() {
  const t = await getTranslations("appsLive");
  const locale = (await getLocale()) as Locale;
  const live = getApps(locale)
    .filter((app) => app.status.kind === "publicado" || app.status.kind === "realizado")
    .slice(0, TILES);

  return (
    <section
      id="produtos"
      aria-labelledby="apps-live-title"
      className="scroll-mt-16 overflow-x-clip border-t border-[var(--border)] py-14 lg:py-24"
    >
      <Container>
        <div className="mx-auto mb-8 max-w-2xl text-center lg:mb-14">
          <p className="text-eyebrow mb-3">{t("eyebrow")}</p>
          <h2 id="apps-live-title" className="text-display-2 text-balance">{t("title")}</h2>
        </div>
        <Reveal>
          <AppsLivePlane>
            {live.map((app) => (
              <AppTile key={app.slug} app={app} />
            ))}
          </AppsLivePlane>
        </Reveal>
        <p className="mt-6 text-center lg:mt-10">
          <Link href="/cases" className="link-arrow inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
            {t("cta")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </Container>
    </section>
  );
}
