"use client";

import { MotionConfig } from "motion/react";
import { Cursor } from "./Cursor";
import { DrawingMode } from "./DrawingMode";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <Cursor />
      <DrawingMode />
    </MotionConfig>
  );
}
