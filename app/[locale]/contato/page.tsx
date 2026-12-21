import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/primitives/container";
import { ContactForm } from "@/components/forms/contact-form";
import { getContato } from "@/content/data/contato";
import type { Locale } from "@/i18n/routing";
import type { ContactInput } from "@/lib/validation/contact";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page-locale";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "contato", "/contato");
}

interface ContactContext {
  ideia?: string | string[];
  produto?: string | string[];
  servico?: string | string[];
}

function pickParam(value?: string | string[]): string {
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value) && typeof value[0] === "string") return value[0].trim();
  return "";
}

function resolveInitialContactContext(
  params: ContactContext,
  locale: Locale,
): { initialMessage: string; initialProjectType?: ContactInput["projectType"] } {
  const { prefill } = getContato(locale);
  const ideia = pickParam(params.ideia).slice(0, 4000);
  const produto = pickParam(params.produto);
  const servico = pickParam(params.servico);

  if (ideia) return { initialMessage: ideia, initialProjectType: "outro" };

  if (produto) {
    const normalized = produto.toLowerCase();
    const initialMessage =
      normalized === "cognita" || normalized === "eter"
        ? prefill[normalized]
        : prefill.product.replace("{name}", () => produto.slice(0, 80));
    return { initialMessage, initialProjectType: "produto" };
  }

  if (servico) {
    const normalized = servico.toLowerCase();
    if (normalized === "consultoria" || normalized === "utilities") {
      return { initialMessage: prefill[normalized], initialProjectType: normalized };
    }
    return {
      initialMessage: prefill.service.replace("{name}", () => servico.slice(0, 80)),
      initialProjectType: "outro",
    };
  }

  return { initialMessage: "" };
}

export default async function ContatoPage({
  params,
  searchParams,
}: LocaleParams & { searchParams: Promise<ContactContext> }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const contato = getContato(locale);
  const { initialMessage, initialProjectType } = resolveInitialContactContext(await searchParams, locale);
  const { location, channels } = contato;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t("home"), href: "/" },
          { label: contato.breadcrumb, href: "/contato" },
        ]}
      />
      <PageHero title={contato.hero.title} subtitle={contato.hero.subtitle} piece="teal" />

      <section className="pb-16 lg:pb-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
            <ContactForm
              key={`${initialProjectType ?? ""}:${initialMessage}`}
              initialMessage={initialMessage}
              initialProjectType={initialProjectType}
            />
            <div>
              <h2 className="text-xl font-semibold">{channels.title}</h2>
              <ul className="mt-5 border-b border-[var(--border)]">
                {channels.items.map((channel) => (
                  <li key={channel.label} className="border-t border-[var(--border)]">
                    <a
                      href={channel.href}
                      {...(channel.href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="press-ink block py-4 underline-offset-4 hover:underline"
                    >
                      <span className="block text-sm text-[var(--text-secondary)]">{channel.label}</span>
                      <span className="mt-0.5 block font-semibold">{channel.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--surface-elevated)] py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
            <div>
              <h2 className="text-display-2 text-balance">{location.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-[var(--text-secondary)]">{location.body}</p>
              <h3 className="mt-8 text-lg font-semibold">{location.directions}</h3>
              <div className="mt-2 space-y-2 leading-relaxed text-[var(--text-secondary)]">
                <p>{location.address}</p>
                <p>{location.service}</p>
              </div>
              <a
                href={location.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-4"
              >
                {location.openMap}
                <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">{t("newTab")}</span>
              </a>
            </div>
            <div className="overflow-hidden rounded-xl border border-[var(--border)]">
              <iframe
                title={location.mapTitle}
                src={`https://www.google.com/maps?q=Rua+Visconde+de+Piraj%C3%A1+414+Ipanema+Rio+de+Janeiro+RJ+22410-002&hl=${locale === "en" ? "en" : "pt-BR"}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[16/10] w-full border-0"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
