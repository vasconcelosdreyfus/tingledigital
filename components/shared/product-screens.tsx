import Image from "next/image";
import { cognitaScreens, type ScreenImage } from "@/content/data/product-screens";
import { cn } from "@/lib/utils";

interface Screen extends ScreenImage {
  alt: string;
}

const PANEL =
  "photo-panel relative isolate aspect-[5/4] w-full overflow-hidden rounded-[var(--panel-radius)] sm:aspect-[16/11]";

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

interface PhoneDuoProps {
  color: string;
  front: ScreenImage;
  back: ScreenImage;
  alt: string;
  altPhone: string;
  /** Telas 2:1 são mais baixas: no celular crescem para também sair pela borda de baixo. */
  short?: boolean;
}

/** Dois celulares em alturas diferentes, com telas publicadas nas lojas. */
function PhoneDuo({ color, front, back, alt, altPhone, short = false }: PhoneDuoProps) {
  return (
    <div className={PANEL} style={{ backgroundColor: color }}>
      <Phone screen={{ ...front, alt }} className={cn("top-[9%] left-[13%] w-[36%]", short && "max-sm:left-[9%] max-sm:w-[42%]")} />
      <Phone screen={{ ...back, alt: altPhone }} className={cn("top-[24%] right-[13%] w-[32%]", short && "max-sm:right-[9%] max-sm:w-[35%]")} />
    </div>
  );
}

/** Telas publicadas na App Store. */
export function EterScreens(props: { alt: string; altPhone: string }) {
  return (
    <PhoneDuo
      color="var(--brand-yellow)"
      front={{ src: "/products/eter-conversa.webp", width: 640, height: 1385 }}
      back={{ src: "/products/eter-chamada.webp", width: 640, height: 1385 }}
      {...props}
    />
  );
}

export function CandidateScreens({ locale, ...props }: { locale: string; alt: string; altPhone: string }) {
  const directory = locale === "en" ? "en" : "pt-BR";
  return (
    <PhoneDuo
      short
      color="var(--candidate-blue)"
      front={{ src: `/products/${directory}/the-candidate-abertura-v20261230.webp`, width: 720, height: 1440 }}
      back={{ src: `/products/${directory}/the-candidate-agenda-v20261230.webp`, width: 720, height: 1440 }}
      {...props}
    />
  );
}

/** Foto real centralizada: margem igual nos quatro lados e raio interno = externo - margem. */
export function PhotoPanel({ alt, color, ...photo }: Screen & { color: string }) {
  return (
    // Mesma proporção em todos os tamanhos: no celular, um quadro mais alto cortaria o letreiro.
    <div className={cn(PANEL, "aspect-[16/11]")} style={{ backgroundColor: color }}>
      <Image {...photo} alt={alt} sizes="(min-width: 1024px) 660px, 100vw" className="photo-panel-image absolute object-cover" />
    </div>
  );
}
