import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MARK_LARGE_PATHS, MARK_PIXELS } from "@/components/brand/tingle-mark-data";
import { SHARE_IMAGE_KEYS, shareImages } from "@/content/data/share-images";
import { routing } from "@/i18n/routing";

// Geradas no build e servidas como arquivo: nada é desenhado a cada visita.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    SHARE_IMAGE_KEYS.map((key) => ({ locale, image: `${key}.png` })),
  );
}

// O renderizador de imagem não lê variáveis CSS: valores iguais aos de globals.css.
const COLOR = { pink: "#e8455f", orange: "#fbab1c", teal: "#0aa9ab", green: "#8aab3a" } as const;
const REST = "#e9e9e6";
const PIECES = ["teal", "green", "orange", "pink"] as const;

export async function GET(_: Request, { params }: { params: Promise<{ locale: string; image: string }> }) {
  const { locale, image } = await params;
  const key = SHARE_IMAGE_KEYS.find((name) => `${name}.png` === image);
  const language = routing.locales.find((name) => name === locale);
  if (!key || !language) return new Response(null, { status: 404 });

  const { piece, title } = shareImages[key];
  const fill = (name: (typeof PIECES)[number]) => (piece === "all" || piece === name ? COLOR[name] : REST);
  const text = title[language];
  const font = await readFile(join(process.cwd(), "assets/fonts/Gabarito-Bold.ttf"));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#ffffff", color: "#0a0a0a", padding: "72px 80px", fontFamily: "Gabarito" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", width: 620 }}>
          <div style={{ display: "flex", fontSize: 40 }}>tingle.</div>
          <div style={{ display: "flex", fontSize: text.length > 62 ? 56 : 68, lineHeight: 1.06, letterSpacing: "-0.02em" }}>{text}</div>
          <div style={{ display: "flex", fontSize: 28, color: "#6b6b6b" }}>{language === "en" ? "tingledigital.com/en" : "tingledigital.com"}</div>
        </div>
        <svg width={404} height={300} viewBox="14 24 444 330">
          {PIECES.map((name) => (
            <path key={name} d={MARK_LARGE_PATHS[name]} fill={fill(name)} fillRule="evenodd" />
          ))}
          {MARK_PIXELS.map(([x, y, w, h]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill={fill("green")} />
          ))}
        </svg>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Gabarito", data: font, weight: 700, style: "normal" }] },
  );
}
