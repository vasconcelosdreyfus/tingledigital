"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export function AppsLivePlane({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);

  function canTilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") return false;
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const stage = stageRef.current;
    const plane = planeRef.current;
    if (!stage || !plane || !canTilt(e)) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    const rx = 6 - ny * 2;
    const ry = nx * 2.5;
    plane.style.setProperty("--plane-rx", `${rx.toFixed(2)}deg`);
    plane.style.setProperty("--plane-ry", `${ry.toFixed(2)}deg`);
  }

  function handlePointerLeave() {
    const plane = planeRef.current;
    if (!plane) return;
    plane.style.removeProperty("--plane-rx");
    plane.style.removeProperty("--plane-ry");
  }

  return (
    <div ref={stageRef} className="apps-live-stage">
      <div
        ref={planeRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        className="apps-live-plane mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {children}
      </div>
    </div>
  );
}
