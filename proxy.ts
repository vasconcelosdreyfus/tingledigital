import createProxy from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const handleI18n = createProxy(routing);

// skipTrailingSlashRedirect is on so the legacy 301s can match both slash
// forms. Every other trailing slash keeps the previous 308 to the slash-less path.
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.length > 1 && pathname.endsWith("/")) {
    const destination = new URL(request.url);
    destination.pathname = pathname.slice(0, -1);
    return NextResponse.redirect(destination, 308);
  }

  return handleI18n(request);
}

export const config = {
  // Fora: API, arquivos internos do Next e da Vercel, imagens de compartilhamento e arquivos com extensão.
  matcher: ["/((?!api|og|_next|_vercel|.*\\..*).*)"],
};
