import Image from "next/image";
import { cognitaScreens, type ScreenImage } from "@/content/data/product-screens";
import { cn } from "@/lib/utils";

interface Screen extends ScreenImage {
  alt: string;
}

const PANEL = "relative isolate aspect-[5/4] w-full overflow-hidden rounded-2xl sm:aspect-[16/11]";

function Phone({
  screen,
  className,
  sizes = "(min-width: 1024px) 220px, 40vw",
}: {
  screen: Screen;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "absolute overflow-hidden rounded-[1.25rem] border-[5px] border-[#0a0a0a] bg-[#0a0a0a] sm:rounded-[1.75rem] sm:border-[6px]",
        className,
      )}
    >
      <Image {...screen} alt={screen.alt} sizes={sizes} className="h-auto w-full rounded-[0.95rem] sm:rounded-[1.35rem]" />
    </div>
  );
}

/**
 * Painel e celular lado a lado, sem um cobrir o outro. Abaixo de 640px a tabela não seria
 * legível, então fica só a tela de celular, grande. Imagens em content/data/product-screens.ts.
 */
export function CognitaScreens({ alt, altPhone }: { alt: string; altPhone: string }) {
  const { desktop, phone } = cognitaScreens;
  return (
    <div className={cn(PANEL, "max-sm:aspect-[4/5]")} style={{ backgroundColor: "var(--brand-teal)" }}>
      <div className="absolute top-[8%] left-[4%] w-[54%] overflow-hidden rounded-xl border border-[#0a0a0a]/15 bg-white max-sm:hidden">
        <Image {...desktop} alt={alt} sizes="(min-width: 1024px) 490px, 54vw" className="h-auto w-full" />
      </div>
      <Phone
        screen={{ ...phone, alt: altPhone }}
        sizes="(min-width: 640px) 310px, 66vw"
        className="top-[7%] left-[17%] w-[66%] sm:right-[4%] sm:left-auto sm:w-[34%]"
      />
    </div>
  );
}

/** Telas publicadas na App Store. */
export function EterScreens({ alt, altPhone }: { alt: string; altPhone: string }) {
  return (
    <div className={PANEL} style={{ backgroundColor: "var(--brand-yellow)" }}>
      <Phone
        screen={{ src: "/products/eter-conversa.webp", width: 640, height: 1385, alt }}
        className="top-[9%] left-[13%] w-[36%]"
      />
      <Phone
        screen={{ src: "/products/eter-chamada.webp", width: 640, height: 1385, alt: altPhone }}
        className="top-[24%] right-[13%] w-[32%]"
      />
    </div>
  );
}

/** Foto real deslocada sobre a cor da marca. */
export function PhotoPanel({
  src,
  width,
  height,
  alt,
  color,
}: Screen & { color: string }) {
  return (
    <div className={PANEL} style={{ backgroundColor: color }}>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        sizes="(min-width: 1024px) 660px, 100vw"
        className="absolute top-0 right-0 h-[91%] w-[94%] rounded-bl-xl object-cover"
      />
    </div>
  );
}
