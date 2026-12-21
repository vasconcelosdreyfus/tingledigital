import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { MARK_LARGE_PATHS, MARK_PIXELS } from "./tingle-mark-data";

type Piece = keyof typeof MARK_LARGE_PATHS;

const COLOR: Record<Piece, string> = {
  pink: "var(--brand-red)",
  orange: "var(--brand-yellow)",
  teal: "var(--brand-teal)",
  green: "var(--brand-green)",
};

// De onde cada peça chega: de fora para dentro do símbolo.
const STAGE: { piece: Piece; x: string; y: string }[] = [
  { piece: "teal", x: "0", y: "28px" },
  { piece: "green", x: "-28px", y: "0" },
  { piece: "orange", x: "28px", y: "0" },
  { piece: "pink", x: "0", y: "-28px" },
];

function pieceStyle(index: number, x: string, y: string): CSSProperties {
  return { "--piece": index, "--from-x": x, "--from-y": y } as CSSProperties;
}

interface BrandStageProps {
  className?: string;
  still?: boolean;
  /** Só esta peça fica colorida; as demais viram contorno neutro. Identifica cada página. */
  highlight?: Piece;
}

/** Símbolo em grande formato, em cores chapadas, montado uma vez na abertura. Decorativo. */
export function BrandStage({ className, still = false, highlight }: BrandStageProps) {
  const fill = (piece: Piece) => (!highlight || highlight === piece ? COLOR[piece] : "var(--mark-rest)");
  return (
    <svg
      viewBox="14 24 444 330"
      aria-hidden
      focusable="false"
      className={cn(!still && "hero-mark-stage", className)}
    >
      {STAGE.map(({ piece, x, y }, index) => (
        <path
          key={piece}
          d={MARK_LARGE_PATHS[piece]}
          fill={fill(piece)}
          fillRule="evenodd"
          style={still ? undefined : pieceStyle(index, x, y)}
        />
      ))}
      {MARK_PIXELS.map(([x, y, width, height], index) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={width}
          height={height}
          fill={fill("green")}
          style={still ? undefined : pieceStyle(STAGE.length + index, "-16px", "0")}
        />
      ))}
    </svg>
  );
}

export type BrandPieceName = Piece;
