import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { inter } from "@/lib/fonts";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ConsentBanner } from "@/components/analytics/consent-banner";
import { OrganizationJsonLd } from "@/components/seo/organization-jsonld";
import { routing } from "@/i18n/routing";
import { resolveLocale, type LocaleParams } from "@/lib/page-locale";
import { SITE_NAME, SITE_URL, htmlLang } from "@/lib/social-metadata";
import "../globals.css";

// Páginas estáticas, refeitas uma vez por dia (anos de mercado e ano do rodapé).
export const revalidate = 86400;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: `%s · ${SITE_NAME}` },
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const locale = await resolveLocale(params);
  setRequestLocale(locale);
  const t = await getTranslations("common");

  return (
    <html
      lang={htmlLang(locale)}
      className={inter.variable}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <noscript>
          <style>{"[data-card-details]{display:block!important}[data-card-toggle]{display:none!important}"}</style>
        </noscript>
        <OrganizationJsonLd />
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-black focus:px-4 focus:py-2 focus:text-white"
            >
              {t("skip")}
            </a>
            <LenisProvider>
              {/* Logo após o "pular": quem usa teclado encontra a escolha antes do menu. */}
              <ConsentBanner />
              <Header />
              <main id="main" className="pt-16">
                {children}
              </main>
              <Footer />
            </LenisProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
