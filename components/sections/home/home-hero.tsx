import type { CSSProperties, ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BackgroundPaths } from "@/components/motion/background-paths";
import { Container } from "@/components/primitives/container";
import { HeroStage } from "@/components/sections/home/hero-stage";
import { Button } from "@/components/ui/button";

function sector(color: string, order: number) {
  return function Sector(chunks: ReactNode) {
    return (
      <span
        className="sector"
        style={{ textDecorationColor: `var(--brand-${color})`, "--sector": order } as CSSProperties}
      >
        {chunks}
      </span>
    );
  };
}

export async function HomeHero() {
  const t = await getTranslations("hero");

  return (
    <HeroStage background={<BackgroundPaths />}>
      <Container className="relative">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-display-1 hero-title text-balance">
            {t.rich("title", {
              // A pontuação nunca se separa da palavra sublinhada.
              keep: (chunks) => <span className="whitespace-nowrap">{chunks}</span>,
              education: sector("teal", 0),
              energy: sector("yellow", 1),
              events: sector("red", 2),
            })}
          </h1>
          <p className="hero-arrive mx-auto mt-5 max-w-2xl text-base leading-relaxed text-pretty text-[var(--text-secondary)] sm:mt-7 sm:text-xl">
            {t("subtitle")}
          </p>
          <div className="hero-arrive mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-9">
            <Button size="lg" asChild>
              <Link href="#projetos" data-primary-cta>
                {t("primaryCta")}
                <ArrowRight size={16} aria-hidden />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contato">{t("secondaryCta")}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </HeroStage>
  );
}
