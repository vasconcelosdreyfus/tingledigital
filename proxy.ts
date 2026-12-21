import createProxy from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createProxy(routing);

export const config = {
  // Fora: API, arquivos internos do Next e da Vercel, imagens de compartilhamento e arquivos com extensão.
  matcher: ["/((?!api|og|_next|_vercel|.*\\..*).*)"],
};
