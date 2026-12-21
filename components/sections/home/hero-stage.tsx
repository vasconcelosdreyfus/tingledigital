"use client";

import type { ReactNode } from "react";
import { TingleMarkLayers } from "@/components/brand/tingle-mark";
import { usePointerTilt } from "@/components/motion/use-pointer-tilt";

/** A abertura inteira é a área sensível; só o logo se inclina, o texto fica parado. */
export function HeroStage({ background, children }: { background: ReactNode; children: ReactNode }) {
  const { planeRef, handlers } = usePointerTilt({ x: 14, y: 18 });
  return (
    <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-20 lg:pb-24" {...handlers}>
      {background}
      <div className="hero-arrive relative">
        <div className="mark-stage mx-auto mb-5 w-[6.75rem] sm:mb-7 sm:w-36">
          <div ref={planeRef} className="mark-plane">
            <TingleMarkLayers />
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
