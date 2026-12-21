export interface ScreenImage {
  src: string;
  width: number;
  height: number;
}

/**
 * Telas do Cognita na home, em /cases e em /cognita.
 * Para trocar: ponha o arquivo novo em public/products e mude só este objeto.
 * A moldura tem proporção fixa e mostra a parte de cima da imagem, então o layout não muda.
 * Textos alternativos e legenda: `featuredProjects.cognita` em messages/pt.json e en.json.
 */
export const cognitaScreens: { address: string; desktop: ScreenImage; phone: ScreenImage | null } = {
  address: "epes.cloud",
  desktop: { src: "/products/cognita-portal-epes.webp", width: 1600, height: 1207 },
  phone: { src: "/products/cognita-portal-epes-celular.webp", width: 480, height: 997 },
};
