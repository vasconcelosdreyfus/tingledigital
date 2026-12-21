"use client";

import type { ReactNode } from "react";
import { usePointerTilt } from "@/components/motion/use-pointer-tilt";

export function AppsLivePlane({ children }: { children: ReactNode }) {
  const { planeRef, handlers } = usePointerTilt({ restX: 6, x: 2, y: 2.5 });
  return (
    <div className="apps-live-stage" {...handlers}>
      <div ref={planeRef} className="apps-live-plane grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {children}
      </div>
    </div>
  );
}
