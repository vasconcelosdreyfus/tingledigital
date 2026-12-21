import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/ui/button";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, primaryCta, secondaryCta, children }: PageHeroProps) {
  return (
    <section className="hero-arrive pt-10 pb-14 lg:pt-16 lg:pb-20">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          {eyebrow && <p className="text-eyebrow mb-5">{eyebrow}</p>}
          <h1 className="text-display-1 text-balance">{title}</h1>
          {subtitle && (
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-[var(--text-secondary)] sm:text-xl">
              {subtitle}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
      </Container>
    </section>
  );
}
