import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/ui/button";
import { BrandStage } from "@/components/brand/brand-shapes";

function sector(color: string) {
  return function Sector(chunks: ReactNode) {
    return (
      <span className="sector" style={{ textDecorationColor: `var(--brand-${color})` }}>
        {chunks}
      </span>
    );
  };
}

export async function HomeHero() {
  const t = await getTranslations("hero");

  return (
    <section className="overflow-hidden pt-7 pb-12 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
      <Container>
        <div className="grid items-center gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <BrandStage className="h-20 w-auto justify-self-start sm:h-32 lg:order-2 lg:h-auto lg:w-[calc(100%+9rem)]" />
          <div>
            <h1 className="text-display-1 text-pretty">
              {t.rich("title", {
                education: sector("teal"),
                energy: sector("yellow"),
                events: sector("red"),
              })}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-[var(--text-secondary)] sm:mt-7 sm:text-lg">
              {t("subtitle")}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-9">
              <Button size="lg" asChild>
                <Link href="#projetos">
                  {t("primaryCta")}
                  <ArrowRight size={16} aria-hidden />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contato">{t("secondaryCta")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
