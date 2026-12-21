import { testimonialsEn } from "../testimonials-en";
import { consultoria } from "./consultoria";
import type { ServicePageData } from "@/types/service";

export const consultoriaEn: ServicePageData = {
  ...consultoria,
  heroEyebrow: "Consulting · Technology with impact",
  heroTitle: "Strategy that delivers. Execution that keeps the impact alive.",
  heroSubtitle:
    "Management and technology consulting for companies that want to improve their processes. And social projects with Casa Brasil that transform real communities. No off-the-shelf solutions here.",
  heroCtaLabel: "Start a project",
  methodEyebrow: "How we work",
  methodTitle: "Four stages. Zero off-the-shelf solutions.",
  methodSteps: [
    {
      number: 1,
      title: "Diagnosis",
      description:
        "We dive into the context: interviews, field observation and a reading of existing data. We come out with a true map of the problem.",
    },
    {
      number: 2,
      title: "Strategy",
      description:
        "We co-create the solution with your team. We define hypotheses, KPIs and risk before writing a single line of code.",
    },
    {
      number: 3,
      title: "Execution",
      description:
        "A multidisciplinary team builds in short cycles with validated deliveries. You follow along instead of just hoping.",
    },
    {
      number: 4,
      title: "Continuity",
      description:
        "We do not walk away at go-live. Assisted operation and knowledge transfer so your in-house team can carry on.",
    },
  ],
  topicsEyebrow: "Where we work",
  topicsTitle: "Five areas with real execution behind them.",
  topics: [
    {
      title: "Business Consulting and Management",
      description:
        "Process improvement, operational efficiency and technology strategy for companies that want to grow with method.",
      iconName: "lineChart",
    },
    {
      title: "Social and Community Projects",
      description:
        "Education, culture and sports as tools for transformation. With Casa Brasil, Transforma Nova Iguaçu and EPES.",
      iconName: "users",
    },
    {
      title: "Energy Efficiency and Innovation",
      description:
        "Engineering expertise for innovative solutions. Companies and communities using energy more sustainably.",
      iconName: "zap",
    },
    {
      title: "Marketing and Communication",
      description:
        "Advertising, positioning, campaigns. Helping projects get the reach they deserve.",
      iconName: "sparkles",
    },
    {
      title: "Concert and Event Production",
      description:
        "Festivals, summits, workshops. Creative direction, technology and logistics. As in Circuito Musical das Águas (7 cities, Rio de Janeiro state government).",
      iconName: "rocket",
    },
  ],
  testimonials: [testimonialsEn.fabioCasaBrasil!],
  finalCtaTitle: "Have a hard project waiting for someone to take it on?",
  finalCtaBody:
    "Our first conversation is free and straightforward. You leave with a clear scope, even if you decide not to go ahead with Tingle.",
};
