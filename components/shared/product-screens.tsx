import Image from "next/image";
import { cognitaScreens, type ScreenImage } from "@/content/data/product-screens";
import { cn } from "@/lib/utils";

interface Screen extends ScreenImage {
  alt: string;
}

const PANEL = "relative isolate aspect-[5/4] w-full overflow-hidden rounded-2xl sm:aspect-[16/11]";

function Phone({ screen, className }: { screen: Screen; className?: string }) {
  return (
    <div
      className={cn(
        "absolute overflow-hidden rounded-[1.25rem] border-[5px] border-[#0a0a0a] bg-[#0a0a0a] sm:rounded-[1.75rem] sm:border-[6px]",
        className,
      )}
    >
      <Image {...screen} alt={screen.alt} sizes="(min-width: 1024px) 220px, 40vw" className="h-auto w-full rounded-[0.95rem] sm:rounded-[1.35rem]" />
    </div>
  );
}

/** Tela real no navegador e, se houver, a mesma no celular. Imagens em content/data/product-screens.ts. */
export function CognitaScreens({ alt, altPhone }: { alt: string; altPhone: string }) {
  const { address, desktop, phone } = cognitaScreens;
  return (
    <div className={PANEL} style={{ backgroundColor: "var(--brand-teal)" }}>
      <div className="absolute top-[10%] left-[6%] w-[88%] overflow-hidden rounded-t-lg border border-[#0a0a0a]/15 bg-white sm:w-[84%]">
        <div className="flex h-6 items-center border-b border-black/10 bg-[#f3f3f1] px-3 text-[11px] leading-none text-[#55554f] sm:h-8 sm:text-xs">
          {address}
        </div>
        <Image
          {...desktop}
          alt={alt}
          sizes="(min-width: 1024px) 600px, 90vw"
          className="aspect-[4/3] w-full object-cover object-top"
        />
      </div>
      {phone && <Phone screen={{ ...phone, alt: altPhone }} className="top-[34%] right-[4%] w-[26%]" />}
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
