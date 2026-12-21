import type { ServiceCase } from "./service-cases";

type ServiceCaseTranslation = Pick<
  ServiceCase,
  "category" | "partners" | "title" | "context" | "delivery" | "results"
> & { linkLabel: string };

const translations: Record<string, ServiceCaseTranslation> = {
  prealva: {
    category: "Energy · Consumer satisfaction",
    partners: "Tingle Digital · Prealva",
    title: "Estimate the IASC effect before going into the field.",
    context:
      "Before the annual survey run by ANEEL, the Brazilian electricity regulator, a utility needs to know whether an initiative is likely to show up in its IASC score.",
    delivery:
      "Tingle develops Prealva. The team describes the initiative; the product estimates the likely effect on IASC and suggests changes to the plan before execution.",
    results: [
      { value: "Pre-field", label: "the estimate comes before the survey" },
      { value: "Plan", label: "the initiative can be adjusted before it is executed" },
    ],
    linkLabel: "Discover Prealva",
  },
  "trocadores-de-calor": {
    category: "Energy efficiency · Business development",
    partners: "QBANHO + Equatorial Energia",
    title: "Heat exchangers that found their market.",
    context: "An energy efficiency technology needed to reach opportunities in the electricity sector.",
    delivery:
      "Tingle connected QBANHO with Equatorial Energia and led the commercial engagement to introduce heat exchangers into the group’s solutions portfolio.",
    results: [
      { value: "Thousands", label: "of heat exchangers sold" },
      { value: "Millions", label: "in revenue generated (BRL)" },
    ],
    linkLabel: "Talk about energy efficiency",
  },
  "circuito-musical-das-aguas": {
    category: "Culture · Event production",
    partners: "Tingle + Setur-RJ",
    title: "Circuito Musical das Águas.",
    context:
      "A circuit of free concerts connecting music, tourism and the creative economy in towns across Rio de Janeiro state.",
    delivery:
      "Produced by Tingle and sponsored by the Rio de Janeiro State Department of Tourism. Curation, production and operation of events with artists such as Clareou, Balacobaco, Pique Novo and Thiago Martins.",
    results: [
      { value: "7 cities", label: "across Rio de Janeiro state" },
      { value: "Free", label: "access to cultural programming" },
    ],
    linkLabel: "See the announcement from Rio das Ostras",
  },
  "pd-tratamento-agua-amapa": {
    category: "Research and development · Water",
    partners: "R&D project design · Electricity sector",
    title: "R&D for water treatment in Amapá.",
    context: "Applying technology to automate water treatment at Companhia de Águas do Amapá.",
    delivery:
      "We structured the design and approach of the first R&D project approved in the electricity sector, to automate water treatment at Companhia de Águas do Amapá. Tingle’s role was limited to structuring; we did not execute the project.",
    results: [
      { value: "1st R&D", label: "structured by Tingle · approved in 2024" },
      { value: "Amapá", label: "project location" },
    ],
    linkLabel: "Talk about an R&D project",
  },
  "epes-casa-brasil": {
    category: "Education · Technology · Management",
    partners: "Casa Brasil + EPES",
    title: "Technology and entrepreneurship in Saquarema.",
    context:
      "The Saquarema School of Programming and Entrepreneurship (EPES) brings together training, hands-on experiences and student support.",
    delivery:
      "With Casa Brasil, we developed talks, programming challenges and business simulators, along with Cognita, monitoring and accountability reports.",
    results: [
      { value: "Training", label: "talks and learning experiences" },
      { value: "Management", label: "data, monitoring and accountability" },
    ],
    linkLabel: "Explore the education applications",
  },
  "transforma-nova-iguacu": {
    category: "Sports · Social projects",
    partners: "Casa Brasil + Transforma Nova Iguaçu",
    title: "Sports as a path to transformation.",
    context:
      "Transforma Nova Iguaçu uses sports and education to broaden opportunities and promote social inclusion.",
    delivery:
      "Since 2025, Tingle has taken part in the project with Casa Brasil, adding technology, management and monitoring to the work of the teams on the ground.",
    results: [
      { value: "2025", label: "start of Tingle’s participation" },
      { value: "Inclusion", label: "sports and education in the community" },
    ],
    linkLabel: "Talk about social projects",
  },
  "fixer-telecomunicacoes": {
    category: "Telecommunications · Infrastructure",
    partners: "Tingle + FIXER",
    title: "A solution to organize cables on utility poles.",
    context:
      "Telecommunications infrastructure needs solutions that organize how poles are used and make installations safer.",
    delivery:
      "A partnership started in 2025 to develop a solution for organizing telephone cables, connecting innovation with the needs of urban infrastructure.",
    results: [
      { value: "2025", label: "start of the partnership" },
      { value: "Telecom", label: "development of an infrastructure solution" },
    ],
    linkLabel: "Talk about infrastructure",
  },
};

export function translateServiceCase(project: ServiceCase): ServiceCase {
  const en = translations[project.slug];
  if (!en) {
    throw new Error(`Falta a tradução em inglês de "${project.slug}" em content/data/service-cases-en.ts`);
  }
  const { linkLabel, ...copy } = en;
  return { ...project, ...copy, link: { ...project.link, label: linkLabel } };
}
