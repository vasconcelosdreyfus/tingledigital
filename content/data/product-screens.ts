export interface ScreenImage {
  src: string;
  width: number;
  height: number;
}

/**
 * Telas reais do painel do Cognita rodando com dados fictícios de demonstração.
 * `desktop` é o canto superior esquerdo da tela, em tamanho natural: a tabela inteira ficaria
 * pequena demais para ler. A porcentagem de presença aparece na tela de celular.
 * Para trocar: ponha o arquivo novo em public/products e mude só este objeto; a moldura é fixa.
 * Textos alternativos e legendas: `featuredProjects.cognita` em messages/pt.json e en.json.
 */
export const cognitaScreens: { desktop: ScreenImage; phone: ScreenImage } = {
  desktop: { src: "/products/cognita-painel-frequencia.webp", width: 1188, height: 1480 },
  phone: { src: "/products/cognita-painel-celular.webp", width: 780, height: 1688 },
};
