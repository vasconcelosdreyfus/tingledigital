"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

/**
 * No celular, o detalhe do cartão começa recolhido e abre no botão. Do tablet para cima fica
 * sempre aberto e o botão some. O conteúdo está sempre no HTML; sem JavaScript, aparece aberto.
 * Um link para `#anchor` (outra página, esta mesma ou o botão Voltar) abre o cartão sozinho.
 */
export function CardDetails({ anchor, name, children }: { anchor: string; name: string; children: ReactNode }) {
  const t = useTranslations("common");
  const id = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function openIfTarget() {
      if (decodeURIComponent(window.location.hash.slice(1)) === anchor) setOpen(true);
    }
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      // O Link do Next troca a URL sem disparar hashchange.
      if (link?.getAttribute("href")?.endsWith(`#${anchor}`)) setOpen(true);
    }
    openIfTarget();
    window.addEventListener("hashchange", openIfTarget);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", openIfTarget);
      document.removeEventListener("click", onClick);
    };
  }, [anchor]);

  return (
    <>
      <button
        type="button"
        data-card-toggle
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="press-ink mt-2 inline-flex min-h-11 rounded-md focus-visible:outline-offset-0 items-center gap-1.5 justify-self-start text-sm font-semibold md:hidden"
      >
        {t(open ? "hideDetails" : "showDetails")}
        <span className="sr-only">: {name}</span>
        <ChevronDown
          className={`size-4 transition-transform duration-150 ease-[var(--ease-out)] motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
      <div id={id} data-card-details className={`md:contents ${open ? "motion-fade card-details-open" : "max-md:hidden"}`}>
        {children}
      </div>
    </>
  );
}
