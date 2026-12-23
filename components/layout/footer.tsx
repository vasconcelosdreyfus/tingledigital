import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { PrivacyPreferencesButton } from "@/components/analytics/privacy-preferences-button";
import { TingleMark } from "@/components/brand/tingle-mark";
import { Container } from "@/components/primitives/container";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  const columns = [
    {
      title: t("columns.products"),
      items: [
        { href: "/cases#aplicacoes", label: t("links.apps") },
      ],
    },
    {
      title: t("columns.services"),
      items: [
        { href: "/consultoria", label: t("links.consultoria") },
        { href: "/utilities", label: t("links.utilities") },
      ],
    },
    {
      title: t("columns.company"),
      items: [
        { href: "/cases", label: t("links.cases") },
        { href: "/sobre", label: t("links.sobre") },
        { href: "/contato", label: t("links.contato") },
        { href: "/privacidade", label: t("links.privacidade") },
        {
          href: "https://www.linkedin.com/company/tingledigitalltda",
          label: t("links.linkedin"),
        },
      ],
    },
  ];

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        backgroundColor: "var(--surface-elevated)",
      }}
    >
      <Container size="xl" className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr]">
          <div className="space-y-4">
            <p
              className="text-wordmark inline-flex items-center gap-2 text-2xl font-bold"
              style={{ color: "var(--text)" }}
            >
              <TingleMark className="h-9 w-auto" />
              tingle.
            </p>
            <p
              className="max-w-sm text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("tagline")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3
                  className="mb-4 text-sm font-semibold"
                  style={{ color: "var(--text-muted)" }}
                >
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      {item.href.startsWith("https://") ? (
                        <a
                          href={item.href}
                          className="press-ink inline-flex min-h-6 items-center text-sm underline-offset-4 hover:underline"
                          style={{ color: "var(--text)" }}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="press-ink inline-flex min-h-6 items-center text-sm underline-offset-4 hover:underline"
                          style={{ color: "var(--text)" }}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div
          className="mt-12 flex flex-col sm:flex-row justify-between gap-4 pt-8 text-xs"
          style={{
            borderTop: "1px solid var(--border)",
            color: "var(--text-muted)",
          }}
        >
          <p>
            © {year} {t("copyright")}
          </p>
          <PrivacyPreferencesButton />
          <p>CNPJ 33.486.049/0001-55 · contato@tingledigital.com</p>
        </div>
      </Container>
    </footer>
  );
}
