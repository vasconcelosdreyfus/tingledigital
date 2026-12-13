import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// skipTrailingSlashRedirect is on so the legacy 301s can match both slash
// forms. Every other trailing slash keeps the previous 308 to the slash-less path.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.length > 1 && pathname.endsWith("/")) {
    const destination = new URL(request.url);
    destination.pathname = pathname.slice(0, -1);
    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
