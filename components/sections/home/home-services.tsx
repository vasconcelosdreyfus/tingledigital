import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/primitives/container";

const areas = [
  { key: "technology", color: "var(--brand-teal)", href: "/contato" },
  { key: "energy", color: "var(--brand-yellow)", href: "/utilities" },
  { key: "strategy", color: "var(--brand-red)", href: "/consultoria" },
] as const;

/** Único bloco de serviços da home. */
export async function HomeServices() {
  const t = await getTranslations("homeServices");
  return (
    <section
      id="atuacao"
      aria-labelledby="home-services-title"
      className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--surface-elevated)] py-14 lg:py-24"
    >
      <Container>
        <h2 id="home-services-title" className="text-display-2 max-w-2xl text-balance">
          {t("title")}
        </h2>
        <ul className="mt-8 border-b border-[var(--border-strong)] lg:mt-12">
          {areas.map(({ key, color, href }) => (
            <li key={key} className="border-t border-[var(--border-strong)]">
              <Link
                href={href}
                className="link-arrow group grid gap-x-10 gap-y-2.5 py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] lg:items-baseline lg:py-8"
              >
                <h3 className="flex items-center gap-3.5 text-2xl font-semibold lg:text-3xl">
                  <span aria-hidden className="size-3.5 shrink-0" style={{ backgroundColor: color }} />
                  {t(`${key}.title`)}
                </h3>
                <p className="leading-relaxed text-pretty text-[var(--text-secondary)]">{t(`${key}.description`)}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 group-hover:underline lg:min-w-56 lg:justify-end">
                  {t(`${key}.cta`)}
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {/* As âncoras antigas da home (#produtos e #parceiros) caem aqui, nos links para as novas páginas. */}
        <p className="mt-6 flex flex-col gap-x-8 gap-y-1 sm:flex-row">
          <Link id="produtos" href="/cases" className="link-arrow inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
            {t("allWork")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link id="parceiros" href="/sobre#numeros" className="link-arrow inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
            {t("numbers")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </Container>
    </section>
  );
}
