import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const legacyRedirects: Array<{ source: string; destination: string }> = [
  { source: "/politica-de-privacidade", destination: "/privacidade" },
  { source: "/blog", destination: "/" },
  { source: "/seo-services", destination: "/" },
  { source: "/tag/seo", destination: "/" },
];

const nextConfig: NextConfig = {
  // Next.js otherwise answers a trailing slash with 308 before these rules run.
  // Non-internal redirects also match the same path with a trailing slash.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return legacyRedirects.map((rule) => ({
      ...rule,
      // permanent: true is 308 in Next.js. These old WordPress URLs must be 301.
      statusCode: 301 as const,
    }));
  },
  experimental: {
    // O português fica sem prefixo (/cases) por reescrita para /pt/cases. O Next 16.4 tenta prever
    // rotas no navegador, lê "cases" como se fosse o idioma e entra em laço de pré-carregamento
    // (milhares de pedidos por página). Sem a previsão, o pré-carregamento segue normal.
    optimisticRouting: false,
  },
};

export default withNextIntl(nextConfig);
