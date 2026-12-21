import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/primitives/container";

export async function PartnerExperience() {
  const t = await getTranslations("servicePage.experience");
  return (
    <section aria-labelledby="experience-title" className="py-16 lg:py-24" style={{ borderTop: "1px solid var(--border)" }}>
      <Container>
        <p className="text-eyebrow mb-4" style={{ color: "var(--text-secondary)" }}>{t("eyebrow")}</p>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 id="experience-title" className="text-display-2 text-balance">{t("title")}</h2>
          <div className="space-y-6 text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            <p>{t("p1")}</p>
            <p>{t("p2")}</p>
            <Link href="/sobre" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline" style={{ color: "var(--text)" }}>{t("cta")} <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
