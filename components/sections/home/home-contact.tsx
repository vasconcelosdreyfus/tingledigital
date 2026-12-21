import { getTranslations } from "next-intl/server";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/primitives/container";

export async function HomeContact() {
  const t = await getTranslations("finalCta");
  return (
    <section id="contato" aria-labelledby="home-contact-title" className="scroll-mt-16 pb-14 lg:pb-24">
      <Container>
        <div className="rounded-3xl bg-[#0a0a0a] px-6 py-14 text-center text-white sm:px-8 lg:px-16 lg:py-24 dark:border dark:border-[var(--border)] dark:bg-[var(--surface)]">
          <h2 id="home-contact-title" className="text-display-2 text-balance">{t("title")}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-white/75">{t("body")}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contato" className="button-feedback inline-flex h-12 items-center gap-2 rounded-md bg-white px-6 font-medium text-[#0a0a0a] hover:bg-white/90">
              {t("primaryCta")}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href="https://wa.me/5521996953940"
              target="_blank"
              rel="noopener noreferrer"
              className="button-feedback inline-flex h-12 items-center gap-2 rounded-md border border-white/35 px-6 font-medium hover:border-white"
            >
              <MessageCircle className="size-4" aria-hidden />
              {t("whatsapp")}
            </a>
          </div>
          <p className="mt-6 text-sm text-white/75">
            <a href="mailto:contato@tingledigital.com" className="inline-flex min-h-11 items-center font-medium text-white underline underline-offset-4">contato@tingledigital.com</a>
            <span className="block">{t("responseTime")}</span>
          </p>
        </div>
      </Container>
    </section>
  );
}
