import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { BrandStage, type BrandPieceName } from "@/components/brand/brand-shapes";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/ui/button";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Peça do símbolo que identifica a página; "all" mostra o símbolo inteiro em cores. */
  piece?: BrandPieceName | "all";
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, piece, primaryCta, secondaryCta, children }: PageHeroProps) {
  return (
    <section className="pt-8 pb-14 lg:pt-14 lg:pb-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
          <div className="max-w-3xl">
            {eyebrow && <p className="text-eyebrow mb-4">{eyebrow}</p>}
            <h1 className="text-display-1 text-balance">{title}</h1>
            {subtitle && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-[var(--text-secondary)]">{subtitle}</p>
            )}
            {(primaryCta || secondaryCta) && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {primaryCta && (
                  <Button size="lg" asChild>
                    <Link href={primaryCta.href}>{primaryCta.label}</Link>
                  </Button>
                )}
                {secondaryCta && (
                  <Button size="lg" variant="secondary" asChild>
                    <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                  </Button>
                )}
              </div>
            )}
            {children}
          </div>
          {piece && (
            <BrandStage
              still
              highlight={piece === "all" ? undefined : piece}
              className="hidden w-full max-w-72 justify-self-end lg:block"
            />
          )}
        </div>
      </Container>
    </section>
  );
}
