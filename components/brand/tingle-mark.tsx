"use client";

import * as React from "react";
import { MARK_PATHS, MARK_PIXELS } from "./tingle-mark-data";

type Piece = keyof typeof MARK_PATHS;
const PIECES: Piece[] = ["teal", "green", "orange", "pink"]; // monta de baixo para cima

// Degradês amostrados do logo oficial.
const GRADIENTS: Record<Piece, { from: string; to: string; x2: string; y2: string }> = {
  pink: { from: "#F04A68", to: "#C9304F", x2: "0", y2: "1" },
  green: { from: "#9BBA45", to: "#6F8E2C", x2: "1", y2: "0" },
  orange: { from: "#F7901E", to: "#FDBB16", x2: "1", y2: "0" },
  teal: { from: "#14BDBF", to: "#01A3A6", x2: "0", y2: "1" },
};
const PIXEL_COLOR = "#8AAB3A";

function Defs({ id }: { id: string }) {
  return (
    <defs>
      {PIECES.map((p) => (
        <linearGradient
          key={p}
          id={`${id}-${p}`}
          x1="0"
          y1="0"
          x2={GRADIENTS[p].x2}
          y2={GRADIENTS[p].y2}
        >
          <stop offset="0" stopColor={GRADIENTS[p].from} />
          <stop offset="1" stopColor={GRADIENTS[p].to} />
        </linearGradient>
      ))}
    </defs>
  );
}

/** Símbolo estático (header, footer). */
export function TingleMark({ className }: { className?: string }) {
  const id = React.useId();
  return (
    <svg viewBox="0 0 470 374" className={className} aria-hidden focusable="false">
      <Defs id={id} />
      {MARK_PIXELS.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill={PIXEL_COLOR} />
      ))}
      {PIECES.map((p) => (
        <path key={p} d={MARK_PATHS[p]} fill={`url(#${id}-${p})`} fillRule="evenodd" />
      ))}
    </svg>
  );
}

/** Distância de cada peça até o olho, em px: a figura se separa do fundo quando o plano inclina. */
const LAYERS: { piece: Piece; depth: number }[] = [
  { piece: "teal", depth: 0 },
  { piece: "orange", depth: 14 },
  { piece: "green", depth: 14 },
  { piece: "pink", depth: 30 },
];
const PIXELS_DEPTH = 44;

/** O mesmo símbolo em camadas, para a abertura da home. Precisa de um pai `mark-stage` > `mark-plane`. */
export function TingleMarkLayers() {
  const id = React.useId();
  return (
    <>
      {LAYERS.map(({ piece, depth }) => (
        <svg key={piece} viewBox="0 0 470 374" className="mark-layer" style={{ "--depth": depth } as React.CSSProperties} aria-hidden focusable="false">
          <Defs id={`${id}-${piece}`} />
          <path d={MARK_PATHS[piece]} fill={`url(#${id}-${piece}-${piece})`} fillRule="evenodd" />
        </svg>
      ))}
      <svg viewBox="0 0 470 374" className="mark-layer" style={{ "--depth": PIXELS_DEPTH } as React.CSSProperties} aria-hidden focusable="false">
        {MARK_PIXELS.map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill={PIXEL_COLOR} />
        ))}
      </svg>
    </>
  );
}
