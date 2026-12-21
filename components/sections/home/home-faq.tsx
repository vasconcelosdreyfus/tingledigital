import { Fragment } from "react";
import { ChevronDown } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/primitives/container";

interface FaqItem {
  question: string;
  answer: string;
}

const PRODUCT_LINKS: Record<string, string> = {
  Eter: "https://eter.social",
  "The Candidate": "https://thecandidate.app",
};

function renderAnswerWithProductLinks(answer: string) {
  const parts = answer.split(/\b(The Candidate|Eter)\b/g);
  return parts.map((part, index) => {
    const href = PRODUCT_LINKS[part];
    if (!href) {
      return <Fragment key={index}>{part}</Fragment>;
    }
    return (
      <a
        key={`${part}-${index}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-[var(--text)] underline underline-offset-4 transition-opacity hover:opacity-80"
      >
        {part}
      </a>
    );
  });
}

export async function HomeFaq() {
  const t = await getTranslations("faq");
  const items = t.raw("items") as FaqItem[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-16 border-t border-[var(--border)] py-14 lg:py-24"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <h2 id="faq-title" className="text-display-2 text-balance">
            {t("title")}
          </h2>
          <div className="border-b border-[var(--border-strong)]">
            {items.map((item) => (
              <details key={item.question} className="faq-item group border-t border-[var(--border-strong)]">
                <summary className="press-ink flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-semibold sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="size-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-150 ease-[var(--ease-out)] group-open:rotate-180 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>
                <div className="max-w-prose pb-6 leading-relaxed text-[var(--text-secondary)]">
                  {renderAnswerWithProductLinks(item.answer)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
