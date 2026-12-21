import type { Locale } from "@/i18n/routing";

export type FeaturedCaseSlug = "rock-in-rio" | "epes" | "qbanho";

export interface FeaturedCase {
  slug: FeaturedCaseSlug;
  client: string;
  title: string;
  problem: string;
  role: string;
  results: { value: string; label: string }[];
  link: { label: string; href: string };
}

/**
 * Entregas abertas no topo de /cases. Nada aqui é novo: textos e números vêm de
 * apps.ts, service-cases.ts, products/cognita.ts e messages (featuredProjects).
 */
const pt: FeaturedCase[] = [
  {
    slug: "rock-in-rio",
    client: "Rock World · Casa Brasil · Educa Brasis",
    title: "Leitura Delas e Papo que Protege, no Rock in Rio 2026.",
    problem:
      "Conversar sobre relações com o público de um festival, indicar o canal 180 e registrar em pesquisa o que aconteceu.",
    role: "Criamos dois totens e um telão ao vivo no Espaço Plural, realizamos as pesquisas pelo Cognita e desenvolvemos os relatórios finais personalizados.",
    results: [
      { value: "2.687", label: "leituras nos dias de show" },
      { value: "578", label: "conversas no Papo que Protege" },
      { value: "78,3%", label: "das leituras abertas no celular" },
    ],
    link: { label: "Ver a ficha da entrega", href: "/cases#leitura-delas" },
  },
  {
    slug: "epes",
    client: "Casa Brasil · EPES",
    title: "O Cognita na escola de programação de Saquarema.",
    problem:
      "A coordenação de um projeto educacional social costuma se dividir entre planilhas, WhatsApp, PDF e e-mail.",
    role: "Construímos o Cognita com a Casa Brasil para reunir alunos, turmas, frequência e prestação de contas, e criamos os jogos e desafios da escola.",
    results: [
      { value: "2023", label: "início da operação na EPES" },
      { value: "39", label: "turmas no Studio Tycoon, em agosto de 2026" },
      { value: "8", label: "missões no EPES Summit 26" },
    ],
    link: { label: "Conhecer o Cognita", href: "/cognita" },
  },
  {
    slug: "qbanho",
    client: "QBANHO · Equatorial Energia",
    title: "Trocadores de calor que ganharam mercado.",
    problem: "Uma tecnologia de eficiência energética precisava chegar às oportunidades do setor elétrico.",
    role: "Conectamos a QBANHO à Equatorial Energia e conduzimos a articulação comercial para introduzir os trocadores de calor no portfólio de soluções do grupo.",
    results: [
      { value: "Milhares", label: "de trocadores vendidos" },
      { value: "Milhões", label: "em receita gerada" },
    ],
    link: { label: "Ver nossa atuação em energia e água", href: "/utilities#qbanho" },
  },
];

const en: FeaturedCase[] = [
  {
    slug: "rock-in-rio",
    client: "Rock World · Casa Brasil · Educa Brasis",
    title: "Leitura Delas and Papo que Protege, at Rock in Rio 2026.",
    problem:
      "Talk about relationships with a festival audience, point people to Brazil’s 180 helpline and record what happened through surveys.",
    role: "We created two kiosks and a live screen at Espaço Plural, conducted the surveys through Cognita and developed the customized final reports.",
    results: [
      { value: "2,687", label: "readings on show days" },
      { value: "578", label: "conversations in Papo que Protege" },
      { value: "78.3%", label: "of readings opened on a phone" },
    ],
    link: { label: "See the project details", href: "/cases#leitura-delas" },
  },
  {
    slug: "epes",
    client: "Casa Brasil · EPES",
    title: "Cognita at the Saquarema programming school.",
    problem:
      "Coordinating a social education project usually means juggling spreadsheets, WhatsApp, PDFs and e-mail.",
    role: "We built Cognita with Casa Brasil to bring together students, classes, attendance and accountability, and created the school’s games and challenges.",
    results: [
      { value: "2023", label: "start of operations at EPES" },
      { value: "39", label: "classes in Studio Tycoon, August 2026" },
      { value: "8", label: "missions in EPES Summit 26" },
    ],
    link: { label: "Discover Cognita", href: "/cognita" },
  },
  {
    slug: "qbanho",
    client: "QBANHO · Equatorial Energia",
    title: "Heat exchangers that found their market.",
    problem: "An energy efficiency technology needed to reach opportunities in the electricity sector.",
    role: "We connected QBANHO with Equatorial Energia and led the commercial engagement to introduce heat exchangers into the group’s solutions portfolio.",
    results: [
      { value: "Thousands", label: "of heat exchangers sold" },
      { value: "Millions", label: "in revenue generated (BRL)" },
    ],
    link: { label: "Explore our energy and water expertise", href: "/utilities#qbanho" },
  },
];

export function getFeaturedCases(locale: Locale): FeaturedCase[] {
  return locale === "en" ? en : pt;
}
