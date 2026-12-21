"use client";

import * as React from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Menu, MessageCircle, X } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LocaleToggle } from "@/components/layout/locale-toggle";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { TingleMark } from "@/components/brand/tingle-mark";

export function Header() {
  const t = useTranslations("header");
  const common = useTranslations("common");
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const menuButton = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (!open) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [open]);
  const navItems = [
    { href: "/cases#aplicacoes", label: t("nav.produtos") },
    { href: "/consultoria", label: t("nav.consultoria") },
    { href: "/utilities", label: t("nav.utilities") },
    { href: "/cases", label: t("nav.cases") },
    { href: "/sobre", label: t("nav.sobre") },
  ];

  return (
    <header className="chrome-bar fixed inset-x-0 top-0 z-50">
      <ScrollProgress />
      <Container size="xl" className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={t("homeLabel")}
          className="press-ink text-wordmark inline-flex items-center gap-2 text-lg font-bold"
          style={{ color: "var(--text)" }}
        >
          <TingleMark className="h-7 w-auto" />
          tingle.
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={t("label")}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="chrome-link press-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LocaleToggle />
          </div>
          {/* No celular o WhatsApp mora na barra: sempre à mão e nunca por cima do conteúdo. */}
          <a
            href="https://wa.me/5521996953940"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={common("whatsapp")}
            className="pressable inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 text-xs font-medium md:hidden"
          >
            <MessageCircle className="size-4 shrink-0" aria-hidden />
            <span className="max-[359px]:sr-only">WhatsApp</span>
          </a>
          <ThemeToggle />
          <Button size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/contato">{t("cta")}</Link>
          </Button>
          <button
            ref={menuButton}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
            className="pressable rounded-md p-2 lg:hidden"
            style={{ color: "var(--text)" }}
            aria-label={open ? t("close") : t("open")}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <div
          className="chrome-sheet border-t lg:hidden"
          style={{ borderColor: "var(--border)" }}
        >
          <Container size="xl" className="py-4">
            <nav
              id="mobile-navigation"
              className="flex flex-col gap-1"
              aria-label={t("label")}
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="press-ink block rounded-md px-2 py-2.5 text-base"
                  style={{ color: "var(--text)" }}
                >
                  {item.label}
                </Link>
              ))}
              <div
                className="mt-4 flex items-center gap-2 border-t pt-4"
                style={{ borderColor: "var(--border)" }}
              >
                <LocaleToggle onNavigate={() => setOpen(false)} />
                <Button size="sm" asChild className="flex-1">
                  <Link href="/contato" onClick={() => setOpen(false)}>
                    {t("cta")}
                  </Link>
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
