/** Vazio em prévia e desenvolvimento: sem ID não há aviso, link nem script. */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

let started = false;
/** Último endereço contado (sem query nem âncora): cada página conta uma vez por navegação. */
let countedPath: string | null = null;
let previousUrl: string | null = null;

function disableFlag(): Record<string, boolean> {
  return window as unknown as Record<string, boolean>;
}

/** Carrega o gtag. Só pode ser chamada depois do aceite; repetir a chamada não tem efeito. */
export function startAnalytics() {
  if (!GA_MEASUREMENT_ID) return;
  disableFlag()[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  if (started) return;
  started = true;

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // O gtag exige o objeto `arguments`, não um array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  // Por `set`, não pelo `config`: medido em 21/12/2026, este gtag ignora as opções do `config`.
  window.gtag("set", {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    // Cookie só deste domínio: em .tingledigital.com ele se misturaria ao do Cognita, e a
    // revogação não conseguiria apagá-lo sem afetar o outro site.
    cookie_domain: "none",
    // Toda visita, inclusive a primeira, sai de trackPageView.
    send_page_view: false,
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

/** Para os envios na hora e apaga os cookies do Google Analytics deste domínio. */
export function stopAnalytics() {
  if (!GA_MEASUREMENT_ID) return;
  disableFlag()[`ga-disable-${GA_MEASUREMENT_ID}`] = true;

  for (const entry of document.cookie.split(";")) {
    const name = entry.split("=")[0]!.trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
    }
  }
}

/**
 * Conta a página atual, se ela ainda não foi contada. Âncoras e filtros na URL não contam.
 * Medido em 21/12/2026: a medição otimizada do GA4 não registra as navegações internas do site.
 * No fluxo, "mudanças no histórico do navegador" deve ficar desligada: se passar a funcionar,
 * cada navegação conta em dobro.
 */
export function trackPageView() {
  const { pathname, href } = window.location;
  if (!window.gtag || pathname === countedPath) return;
  window.gtag("event", "page_view", {
    page_title: document.title,
    page_location: href,
    page_referrer: previousUrl ?? document.referrer,
  });
  countedPath = pathname;
  previousUrl = href;
}

export function trackEvent(name: string) {
  window.gtag?.("event", name);
}
