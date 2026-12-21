import type { Locale } from "@/i18n/routing";
import type { AppEntry } from "@/types/app";
import { apps } from "./apps";
import { translateApp } from "./apps-en";
import { serviceCases, type ServiceCase } from "./service-cases";
import { translateServiceCase } from "./service-cases-en";

export function getApps(locale: Locale): AppEntry[] {
  return locale === "en" ? apps.map(translateApp) : apps;
}

export function getServiceCases(locale: Locale): ServiceCase[] {
  return locale === "en" ? serviceCases.map(translateServiceCase) : serviceCases;
}

const isTesting = (app: AppEntry) =>
  app.status.kind === "teste" || app.status.kind === "desenvolvimento";
// A categoria é traduzida, por isso o site institucional é identificado pelo slug.
const isDigitalExperience = (app: AppEntry) => app.status.kind === "realizado" || app.slug === "coronel";

/** Partições complementares: cada entrega aparece exatamente uma vez no catálogo. */
export function getPortfolio(locale: Locale) {
  const catalog = getApps(locale);
  const projects = getServiceCases(locale);
  return {
    products: catalog.filter((app) => !isTesting(app) && !isDigitalExperience(app)),
    experiences: catalog.filter(isDigitalExperience),
    testing: catalog.filter(isTesting),
    energy: projects.filter((project) => project.pillar === "utilities"),
    culture: projects.filter((project) => project.pillar === "consultoria"),
  };
}
