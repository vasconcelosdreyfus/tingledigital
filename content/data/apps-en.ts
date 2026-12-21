import type { AppEntry } from "@/types/app";

interface AppTranslation {
  name?: string;
  tagline: string;
  description: string;
  owner: string;
  category: string;
  status: string;
  /** Na mesma ordem de `metrics` em apps.ts. */
  metrics?: string[];
  /** Só os rótulos que não são endereço ou nome de loja, por href. */
  links?: Record<string, string>;
  iconAlt: string;
}

/** Inglês do catálogo, por slug. Os números continuam só em apps.ts. */
const translations: Record<string, AppTranslation> = {
  eter: {
    tagline: "A truly private messenger.",
    description:
      "End-to-end encryption with the Signal Protocol, username-only sign-up (no phone, no e-mail), disappearing messages and encrypted calls.",
    owner: "Tingle product",
    category: "Communication and privacy",
    status: "Available on the App Store and Google Play",
    iconAlt: "Eter icon",
  },
  "the-candidate": {
    tagline: "From zero to the presidency.",
    description:
      "A Brazilian presidential campaign simulator for phones: choose a party, build a platform and run a 35-day campaign against 9 opponents all the way to the vote count.",
    owner: "Tingle product",
    category: "Games",
    status: "Beta on Google Play",
    metrics: ["days on the campaign trail", "political parties", "opponents"],
    iconAlt: "The Candidate icon",
  },
  cognita: {
    tagline: "Management for education and social projects.",
    description:
      "A multi-client platform for students, classes, attendance, lessons, gamification, events and accountability, with a survey engine for digital and field data collection used across different projects. Built with Casa Brasil for EPES.",
    owner: "Tingle product",
    category: "Education and social management",
    status: "Live · web · field app in beta",
    metrics: ["organizations using it", "survey responses at Rock in Rio 2026"],
    iconAlt: "Cognita icon",
  },
  sentinelas: {
    tagline: "Care for the dolphin, care for the bay.",
    description:
      "An environmental education game about Guanabara Bay: real-world missions, a virtual dolphin to look after, minigames and a bestiary of species. In 10 languages.",
    owner: "Casa Brasil × Tingle",
    category: "Environmental education",
    status: "Available on the App Store and Google Play",
    iconAlt: "Sentinelas da Guanabara icon",
  },
  votia: {
    tagline: "From evidence to action.",
    description:
      "Municipal electoral intelligence. Understand the election, organize the decisions, and connect the team, the materials, and the commitments.",
    owner: "Tingle product",
    category: "Data and AI",
    status: "Tingle product",
    iconAlt: "VotIA symbol",
  },
  prealva: {
    tagline: "Estimate the IASC effect before going into the field.",
    description:
      "The utility describes the initiative. Prealva estimates the likely effect on IASC, Brazil’s consumer satisfaction index for electricity, and suggests changes to the plan before execution.",
    owner: "Tingle product",
    category: "Energy",
    status: "Tingle product",
    iconAlt: "Prealva symbol",
  },
  "leitura-delas": {
    name: "Leitura Delas and Papo que Protege",
    tagline: "Rock in Rio 2026, Espaço Plural.",
    description:
      "Two kiosks and a live screen: a quiz that delivers a personal reading to visitors’ phones and a conversation about relationships that points to Brazil’s 180 helpline. Built for Rock World with Casa Brasil and Educa Brasis. Beyond Leitura Delas and Papo que Protege, we conducted surveys through Cognita and developed customized final reports at Tingle.",
    owner: "For Rock World · Casa Brasil",
    category: "Event experiences",
    status: "Delivered · Rock in Rio, Sep 2026",
    metrics: ["readings on show days", "conversations in Papo que Protege", "of readings opened on a phone"],
    iconAlt: "Leitura Delas and Papo que Protege icon",
  },
  "studio-tycoon": {
    tagline: "EPES Challenge 2026.",
    description:
      "A simulator in which each class runs a game studio: daily rounds, leagues, a live screen and a final reveal streamed online.",
    owner: "For Casa Brasil · EPES",
    category: "Educational games",
    status: "Delivered · Aug 22 to 31, 2026",
    metrics: ["classes", "leagues", "decisions"],
    iconAlt: "Studio Tycoon icon",
  },
  "breaking-codes": {
    tagline: "15 stages, one secret code per team.",
    description:
      "A team challenge game covering logic, programming, technical English, entrepreneurship and the UN Sustainable Development Goals, with a live Hall of Fame ranking and XP credited in Cognita.",
    owner: "For Casa Brasil · EPES",
    category: "Educational games",
    status: "Delivered · Jun 2026",
    metrics: ["teams", "stages completed by every team"],
    iconAlt: "Breaking Codes 26 icon",
  },
  "soma-studio": {
    tagline: "From brief to delivery, the whole agency in one place.",
    description:
      "Built by Tingle to bring requests, schedules and monthly plans together in one dashboard. Cascading deadlines and automatic transitions connect the stages; every action is logged with name and time. Management controls who gets in and in which role, with access by e-mail link or Google. The agency customizes branding and workflow without technical support, keeping the dates of plans already in progress. On phones, it installs as an app.",
    owner: "For Agência Soma",
    category: "Agency management",
    status: "Delivered · in operation",
    metrics: ["active agency clients", "plans", "stages completed", "changes logged"],
    links: { "https://somastudio.app/": "Open SOMA Studio" },
    iconAlt: "SOMA Studio icon",
  },
  "epes-summit": {
    tagline: "From idea to pitch, a journey with AI.",
    description:
      "Held from October 6 to 29, 2026, the EPES entrepreneurship journey was successfully delivered: eight missions to turn learning into a shared project. AI organized contributions and guided decisions, while each student recorded their participation and the class prepared to defend its idea. Integrated with Cognita.",
    owner: "For Casa Brasil · EPES",
    category: "Education and artificial intelligence",
    status: "Delivered · Oct 6 to 29, 2026",
    metrics: ["creative missions"],
    links: { "https://epes-summit26-dev.web.app": "EPES access" },
    iconAlt: "EPES Summit 26 symbol",
  },
  "lineup-battle": {
    tagline: "The collectible universe of music festivals.",
    description:
      "A festival sticker album with duels, trades, rankings and a shelf that collects events over time.",
    owner: "Tingle product",
    category: "Games",
    status: "Playable prototype online",
    links: { "https://lineupbattle.vercel.app": "See the prototype" },
    iconAlt: "Lineup Battle icon",
  },
  coronel: {
    name: "Coronel Chrisóstomo website",
    tagline: "Official website for a member of Congress.",
    description:
      "An institutional website in Next.js with its own CMS and 222 news articles migrated from WordPress.",
    owner: "For a congressional office",
    category: "Websites",
    status: "Live",
    iconAlt: "Coronel Chrisóstomo website icon",
  },
  vesti: {
    tagline: "The operating system for your style.",
    description:
      "An AI wardrobe assistant: it catalogs your clothes, builds outfits for each occasion, tells you whether a purchase is worth it, packs your suitcase and suggests sizes.",
    owner: "Tingle product",
    category: "Fashion and AI",
    status: "In closed testing",
    iconAlt: "Vesti icon",
  },
  prime: {
    tagline: "Operations for premium clinics.",
    description:
      "A multi-clinic platform with an app for the clinical team, an app for patients and the AI assistant Íris.",
    owner: "Tingle product",
    category: "Healthcare",
    status: "In closed testing",
    iconAlt: "Prime Healthcare icon",
  },
  dreamphi: {
    tagline: "Dream incubation.",
    description:
      "An iOS app that combines memory reactivation during REM sleep, voice conversations with AI and a dream journal.",
    owner: "Tingle product",
    category: "Wellness",
    status: "In closed testing",
    iconAlt: "DreamPhi icon",
  },
};

const platforms: Record<string, string> = {
  Totem: "Kiosk",
  Celular: "Phone",
  "Telão": "Live screen",
  "App instalável": "Installable app",
};

/** "11.632" e "78,3%" viram "11,632" e "78.3%". */
function toEnglishNumber(value: string): string {
  return value.replace(/[.,]/g, (mark) => (mark === "." ? "," : "."));
}

/** Falha no build se uma aplicação nova entrar sem inglês, em vez de publicar português em /en. */
export function translateApp(app: AppEntry): AppEntry {
  const en = translations[app.slug];
  if (!en) throw new Error(`Falta a tradução em inglês de "${app.slug}" em content/data/apps-en.ts`);
  if ((en.metrics?.length ?? 0) !== (app.metrics?.length ?? 0)) {
    throw new Error(`Métricas de "${app.slug}" sem tradução em content/data/apps-en.ts`);
  }

  return {
    ...app,
    name: en.name ?? app.name,
    tagline: en.tagline,
    description: en.description,
    owner: en.owner,
    category: en.category,
    status: { ...app.status, label: en.status },
    platforms: app.platforms.map((platform) => platforms[platform] ?? platform),
    links: app.links.map((link) => ({ ...link, label: en.links?.[link.href] ?? link.label })),
    icon: { ...app.icon, alt: en.iconAlt },
    metrics: app.metrics?.map((metric, index) => ({
      value: toEnglishNumber(metric.value),
      label: en.metrics?.[index] ?? metric.label,
    })),
  };
}
