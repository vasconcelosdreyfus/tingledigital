import { getTranslations } from "next-intl/server";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/primitives/container";
import { BrandStage } from "@/components/brand/brand-shapes";

export async function HomeContact() {
  const t = await getTranslations("finalCta");
  return (
    <section id="contato" aria-labelledby="home-contact-title" className="scroll-mt-16 overflow-hidden bg-[#0a0a0a] text-white dark:bg-[var(--surface)]">
      <Container className="relative py-16 lg:py-28">
        <BrandStage still className="mb-8 h-16 w-auto lg:absolute lg:top-1/2 lg:right-0 lg:mb-0 lg:h-[24rem] lg:translate-x-[18%] lg:-translate-y-1/2" />
        <div className="max-w-xl">
          <h2 id="home-contact-title" className="text-display-2 text-balance">{t("title")}</h2>
          <p className="mt-5 text-lg text-pretty text-white/75">{t("body")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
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
