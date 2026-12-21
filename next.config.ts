import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  experimental: {
    // O português fica sem prefixo (/cases) por reescrita para /pt/cases. O Next 16.4 tenta prever
    // rotas no navegador, lê "cases" como se fosse o idioma e entra em laço de pré-carregamento
    // (milhares de pedidos por página). Sem a previsão, o pré-carregamento segue normal.
    optimisticRouting: false,
  },
};

export default withNextIntl(nextConfig);
