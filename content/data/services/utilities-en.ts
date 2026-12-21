import { testimonialsEn } from "../testimonials-en";
import { utilities } from "./utilities";
import type { ServicePageData } from "@/types/service";

export const utilitiesEn: ServicePageData = {
  ...utilities,
  heroEyebrow: "Energy and water · AI · IoT · Hyperautomation",
  heroTitle: "Pioneering R&D. Hyperautomation that delivers results.",
  heroSubtitle:
    "Business development, energy efficiency and innovation for energy, water and infrastructure. From the commercial engagement for QBANHO heat exchangers to structuring the design and approach of R&D projects, we connect sector knowledge and strategy.",
  heroCtaLabel: "Talk to the energy team",
  methodEyebrow: "Four lines of work",
  methodTitle: "From pioneering research to optimized operations.",
  methodSteps: [
    {
      number: 1,
      title: "Pioneering R&D",
      description:
        "AI, IoT and blockchain for challenges in energy, water and public services. Projects approved in regulated R&D programs.",
    },
    {
      number: 2,
      title: "Hyperautomation",
      description:
        "Machine learning plus process automation. More robust systems and workflows that run on their own.",
    },
    {
      number: 3,
      title: "Operational Improvement",
      description:
        "Resource management, maintenance, logistics. Practical optimization with emerging technology.",
    },
    {
      number: 4,
      title: "Core Business",
      description:
        "Front office, back office, regulatory strategy. Optimization across every side of the company.",
    },
  ],
  topicsEyebrow: "Technologies we apply",
  topicsTitle: "No hype. Each technology where it brings measurable results.",
  topics: [
    {
      title: "Artificial Intelligence",
      description:
        "ML applied to demand forecasting, predictive maintenance and optimization. Our own models or foundation models, depending on the case.",
      iconName: "bot",
    },
    {
      title: "Internet of Things",
      description:
        "Field sensing, telemetry and edge gateways. Reading what your infrastructure is telling you in real time.",
      iconName: "network",
    },
    {
      title: "Selective Blockchain",
      description:
        "Applied where auditable traceability adds value: issuing credits, certifications, meter records.",
      iconName: "lock",
    },
    {
      title: "Hyperautomation",
      description:
        "A combination of RPA, BPM and AI for complex workflows between legacy systems that do not talk to each other.",
      iconName: "workflow",
    },
  ],
  testimonials: [testimonialsEn.zeHubz!],
  finalCtaTitle: "Want to see the energy sector move faster?",
  finalCtaBody:
    "Tell us about your challenge. Within the first 2 weeks we return a proof-of-concept plan with scope and timeline.",
};
