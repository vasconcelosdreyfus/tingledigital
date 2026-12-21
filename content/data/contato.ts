import type { Locale } from "@/i18n/routing";

const MAPS = "https://maps.google.com/?q=Rua+Visconde+de+Piraj%C3%A1,+414,+Ipanema,+Rio+de+Janeiro,+RJ,+22410-002";

const pt = {
  breadcrumb: "Contato",
  hero: {
    title: "Vamos conversar?",
    subtitle:
      "Conte o problema. A gente devolve uma proposta direta, com escopo, prazo e preço. Resposta em até 5 dias úteis.",
  },
  channels: {
    title: "Se preferir não preencher o formulário:",
    items: [
      { label: "E-mail", value: "contato@tingledigital.com", href: "mailto:contato@tingledigital.com" },
      { label: "Telefone / WhatsApp", value: "+55 21 99695-3940", href: "https://wa.me/5521996953940" },
      { label: "Endereço", value: "R. Visconde de Pirajá 414 · Sl 718 · Rio de Janeiro", href: MAPS },
    ],
  },
  location: {
    title: "Sede em Ipanema, projetos em todo o Brasil.",
    body: "R. Visconde de Pirajá 414, Sl 718, Ipanema, Rio de Janeiro. Para reuniões presenciais, articulamos no momento certo do projeto. Para projetos fora do Rio, a equipe vai a campo quando faz sentido.",
    directions: "Como chegar",
    address: "Rua Visconde de Pirajá, 414, Sala 718, Ipanema, Rio de Janeiro/RJ, CEP 22410-002",
    service: "Atendimento remoto em todo o Brasil e reuniões presenciais mediante agendamento prévio.",
    openMap: "Abrir no Google Maps",
    mapTitle: "Mapa da sede da Tingle Digital em Ipanema, Rio de Janeiro",
    mapHref: MAPS,
  },
  prefill: {
    cognita: "Gostaria de solicitar uma demonstração do Cognita para o nosso projeto.",
    eter: "Gostaria de conversar sobre o produto Eter.",
    product: "Gostaria de conversar sobre o produto {name}.",
    consultoria: "Gostaria de conversar sobre um projeto de consultoria com a Tingle Digital.",
    utilities: "Gostaria de conversar sobre projetos em energia, água e inovação.",
    service: "Gostaria de conversar sobre o serviço {name}.",
  },
};

const en: typeof pt = {
  breadcrumb: "Contact",
  hero: {
    title: "Shall we talk?",
    subtitle:
      "Tell us the problem. We send back a straightforward proposal with scope, timeline and price. Reply within 5 business days.",
  },
  channels: {
    title: "If you would rather not fill in the form:",
    items: [
      { label: "E-mail", value: "contato@tingledigital.com", href: "mailto:contato@tingledigital.com" },
      { label: "Phone / WhatsApp", value: "+55 21 99695-3940", href: "https://wa.me/5521996953940" },
      { label: "Address", value: "R. Visconde de Pirajá 414 · Suite 718 · Rio de Janeiro", href: MAPS },
    ],
  },
  location: {
    title: "Based in Ipanema, with projects across Brazil.",
    body: "R. Visconde de Pirajá 414, Suite 718, Ipanema, Rio de Janeiro. We arrange in-person meetings at the right moment of the project. For projects outside Rio, the team travels when it makes sense.",
    directions: "How to get here",
    address: "Rua Visconde de Pirajá, 414, Suite 718, Ipanema, Rio de Janeiro/RJ, 22410-002, Brazil",
    service: "Remote service across Brazil and in-person meetings by appointment.",
    openMap: "Open in Google Maps",
    mapTitle: "Map of Tingle Digital’s headquarters in Ipanema, Rio de Janeiro",
    mapHref: MAPS,
  },
  prefill: {
    cognita: "I would like to request a Cognita demo for our project.",
    eter: "I would like to talk about Eter.",
    product: "I would like to talk about {name}.",
    consultoria: "I would like to talk about a consulting project with Tingle Digital.",
    utilities: "I would like to talk about energy, water and innovation projects.",
    service: "I would like to talk about the {name} service.",
  },
};

export function getContato(locale: Locale) {
  return locale === "en" ? en : pt;
}
