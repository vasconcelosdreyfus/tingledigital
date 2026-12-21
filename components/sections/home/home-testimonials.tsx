"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Container } from "@/components/primitives/container";
import { testimonials } from "@/content/data/testimonials";
import { testimonialsEn } from "@/content/data/testimonials-en";

const CONTROL =
  "pressable grid size-11 place-items-center rounded-full border border-[var(--border-strong)] hover:bg-[var(--surface)]";

export function HomeTestimonials() {
  const t = useTranslations("testimonials");
  const english = useLocale() === "en";
  const reduce = useReducedMotion();
  const rail = useRef<HTMLUListElement>(null);
  const entries = Object.values(english ? testimonialsEn : testimonials);

  function move(direction: 1 | -1) {
    const step = rail.current?.firstElementChild?.getBoundingClientRect().width;
    if (!step) return;
    rail.current?.scrollBy({ left: direction * (step + 16), behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section aria-labelledby="testimonials-title" className="border-t border-[var(--border)] py-14 lg:py-24">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 id="testimonials-title" className="text-display-2 max-w-xl text-balance">
              {t("title")}
            </h2>
            {english && <p className="mt-3 text-sm text-[var(--text-secondary)]">{t("translated")}</p>}
          </div>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button type="button" className={CONTROL} aria-label={t("previous")} onClick={() => move(-1)}>
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <button type="button" className={CONTROL} aria-label={t("next")} onClick={() => move(1)}>
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
        <div role="region" aria-label={t("region")} className="mt-8 lg:mt-12">
          <ul ref={rail} tabIndex={0} className="quote-rail -mx-6 scroll-px-6 px-6 pb-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0">
            {entries.map((entry) => (
              <li key={entry.author} className="flex">
                <figure className="flex w-full flex-col border-t-2 border-[var(--text)] bg-[var(--surface-elevated)] p-6">
                  <blockquote className="leading-relaxed text-pretty">&ldquo;{entry.quote}&rdquo;</blockquote>
                  <figcaption className="mt-auto pt-6 text-sm">
                    <span className="block font-semibold">{entry.author}</span>
                    <span className="block text-[var(--text-secondary)]">
                      {entry.role} · {entry.company}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
