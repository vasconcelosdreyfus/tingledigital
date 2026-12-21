import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { Container } from "@/components/primitives/container";
import { apps } from "@/content/data/apps";
import { TINGLE_FOUNDED } from "@/content/data/home";

/** "11.632" (pt-BR) -> 11632 */
function parseMetric(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const n = Number(value.replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) ? n : undefined;
}

function yearsSince(isoDate: string): number {
  const start = new Date(`${isoDate}T00:00:00-03:00`);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const anniversary = new Date(start);
  anniversary.setFullYear(now.getFullYear());
  if (now < anniversary) years -= 1;
  return years;
}

/** Todo número sai de apps.ts ou da data de abertura (CNPJ); sem fonte, o item não aparece. */
export async function CompanyNumbers() {
  const t = await getTranslations("stats");
  const locale = (await getLocale()) as Locale;
  const cognita = apps.find((app) => app.slug === "cognita");
  const storeApps = apps.filter((app) =>
    app.links.some((link) => link.label === "App Store" || link.label === "Google Play"),
  ).length;

  const items: { value: number | undefined; label: string }[] = [
    { value: yearsSince(TINGLE_FOUNDED), label: t("years") },
    { value: storeApps || undefined, label: t("storeApps") },
    { value: parseMetric(cognita?.metrics?.[0]?.value), label: t("cognitaOrgs") },
    { value: parseMetric(cognita?.metrics?.[1]?.value), label: t("surveyResponses") },
  ];
  const stats = items.filter((item): item is { value: number; label: string } => item.value !== undefined);

  return (
    <section id="numeros" aria-labelledby="numbers-title" className="scroll-mt-16 border-t border-[var(--border)] py-16 lg:py-24">
      <Container>
        <h2 id="numbers-title" className="text-display-2 mb-10">{t("title")}</h2>
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2 border-t-2 border-[var(--text)] pt-4">
              <dt className="order-2 text-sm text-[var(--text-secondary)]">{stat.label}</dt>
              <dd className="tracking-tight text-4xl leading-none font-semibold tabular-nums lg:text-5xl">
                <AnimatedNumber value={stat.value} locale={locale} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
