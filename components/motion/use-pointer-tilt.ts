"use client";

import { useRef, type PointerEvent } from "react";

interface TiltRange {
  /** Inclinação em repouso no eixo X, em graus. */
  restX?: number;
  /** Quanto o ponteiro soma em cada eixo, em graus. */
  x: number;
  y: number;
}

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Inclina `planeRef` conforme a posição do ponteiro dentro da área que recebe `handlers`.
 * O movimento é uma transição CSS: cada evento muda o destino a partir da posição atual,
 * então pode ser interrompido a qualquer momento e nunca passa do ponto.
 */
export function usePointerTilt({ restX = 0, x, y }: TiltRange) {
  const planeRef = useRef<HTMLDivElement>(null);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const plane = planeRef.current;
    if (!plane || event.pointerType === "touch") return;
    if (!window.matchMedia(FINE_POINTER).matches || window.matchMedia(REDUCED_MOTION).matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
    plane.style.setProperty("--tilt-x", `${(restX - ny * x).toFixed(2)}deg`);
    plane.style.setProperty("--tilt-y", `${(nx * y).toFixed(2)}deg`);
  }

  function reset() {
    planeRef.current?.style.removeProperty("--tilt-x");
    planeRef.current?.style.removeProperty("--tilt-y");
  }

  return { planeRef, handlers: { onPointerMove, onPointerLeave: reset, onPointerCancel: reset } };
}
