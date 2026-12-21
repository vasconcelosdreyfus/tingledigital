import type { MARK_LARGE_PATHS } from "@/components/brand/tingle-mark-data";
import type { Locale } from "@/i18n/routing";

export const SHARE_IMAGE_KEYS = [
  "home",
  "cases",
  "consultoria",
  "utilities",
  "sobre",
  "contato",
  "cognita",
  "eter",
  "privacidade",
] as const;

export type ShareImageKey = (typeof SHARE_IMAGE_KEYS)[number];

interface ShareImage {
  piece: keyof typeof MARK_LARGE_PATHS | "all";
  title: Record<Locale, string>;
}

/** Frase de cada imagem de compartilhamento (1200×630), gerada em app/og. */
export const shareImages: Record<ShareImageKey, ShareImage> = {
  home: {
    piece: "all",
    title: {
      pt: "Software próprio e projetos digitais para educação, energia e grandes eventos.",
      en: "Our own software and digital projects for education, energy and major events.",
    },
  },
  cases: {
    piece: "pink",
    title: { pt: "Cases: do problema ao resultado.", en: "Cases: from problem to result." },
  },
  consultoria: {
    piece: "green",
    title: {
      pt: "Consultoria: estratégia que entrega, execução que mantém o impacto vivo.",
      en: "Consulting: strategy that delivers, execution that keeps the impact alive.",
    },
  },
  utilities: {
    piece: "orange",
    title: {
      pt: "Energia e água: P&D, eficiência energética e hiperautomação.",
      en: "Energy and water: R&D, energy efficiency and hyperautomation.",
    },
  },
  sobre: {
    piece: "all",
    title: { pt: "Do Maranhão ao Rio. Tecnologia com alma criativa.", en: "From Maranhão to Rio. Technology with a creative soul." },
  },
  contato: {
    piece: "teal",
    title: { pt: "Vamos conversar? Resposta em até 5 dias úteis.", en: "Shall we talk? Reply within 5 business days." },
  },
  cognita: {
    piece: "teal",
    title: { pt: "Cognita: gestão pensada para projetos sociais de verdade.", en: "Cognita: management designed for real social projects." },
  },
  eter: {
    piece: "orange",
    title: { pt: "Eter: conversas que ninguém mais ouve.", en: "Eter: conversations nobody else can hear." },
  },
  privacidade: {
    piece: "all",
    title: { pt: "Política de Privacidade", en: "Privacy Policy" },
  },
};
