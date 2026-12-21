import { cognitaImpactThousands } from "../cognita-impact";
import { testimonialsEn } from "../testimonials-en";
import { cognita } from "./cognita";
import type { ProductPageData } from "@/types/product";

export const cognitaEn: ProductPageData = {
  ...cognita,
  heroEyebrow: "Cognita · Education + Management",
  heroTitle: "A management platform designed for real social projects.",
  heroSubtitle:
    "Education and ERP in a single solution. It brings together student management, learning support, accountability and reporting. Built with Casa Brasil for the reality of social education in Brazil.",
  heroCtaLabel: "Request a demo",
  problemEyebrow: "The problem",
  problemTitle: "A social project should not drown in spreadsheets.",
  problemBody:
    "Coordinating a social education project in Brazil usually means juggling several systems: spreadsheets to track students, WhatsApp for families, PDFs for reports, e-mail for accountability. The result: managers who should be focused on teaching end up copying and pasting.",
  problemStat: {
    value: `${cognitaImpactThousands.enrollments}k+`,
    label: "enrollments managed in Cognita, connecting students, classes and teaching teams",
  },
  solutionEyebrow: "How we help",
  solutionTitle: "Everything in one place. Coordinators free to focus on teaching.",
  features: [
    {
      title: "Complete social project management",
      description:
        "Student records, classes, attendance and individual follow-up. All in one place, with permissions for each role.",
      iconName: "users",
    },
    {
      title: "Integrated learning support",
      description:
        "Assessments, progress and learning indicators. Coordinators see the real status without having to ask.",
      iconName: "lineChart",
    },
    {
      title: "Automated reports and accountability",
      description:
        "Mandatory reports for sponsors and public agencies generated in one click. Audits made easier.",
      iconName: "shield",
    },
    {
      title: "Multiple projects, multiple roles",
      description:
        "A network with several programs? The hierarchy covers directors, coordinators, teachers, monitors and families.",
      iconName: "layers",
    },
    {
      title: "Built with Casa Brasil",
      description:
        "It was not born in a lab. It was born in a running project: EPES, in Saquarema. Every feature was requested from the ground.",
      iconName: "lightbulb",
    },
    {
      title: "Accessible to those who need it most",
      description:
        "Designed for networks with uneven infrastructure. It runs on modest hardware and limited connections.",
      iconName: "network",
    },
  ],
  demoEyebrow: "How it works in practice",
  demoTitle: "From enrollment to reporting, in three stages.",
  demoSteps: [
    {
      title: "Setup",
      description:
        "Each organization gets its own space, with a public page and open enrollment. Classes, teachers and the existing structure are set up in a guided workshop.",
    },
    {
      title: "Day to day",
      description:
        "Attendance, lessons and gamification as part of the natural flow. At EPES, the XP from the Breaking Codes 26 challenges goes straight into Cognita.",
    },
    {
      title: "Data and accountability",
      description: `Reports for sponsors and public agencies come straight from the database. Cognita’s survey engine has already collected more than ${cognitaImpactThousands.surveyResponses},000 responses across different projects, with digital and field data collection.`,
    },
  ],
  cases: [],
  testimonial: testimonialsEn.fabioCasaBrasil,
  finalCtaTitle: "Shall we get your project flowing?",
  finalCtaBody:
    "We set up a 30-minute conversation to understand your reality and show you Cognita live. No commitment.",
};
