"use client";

import dynamic from "next/dynamic";
import type { HardwareCanvasProps } from "@/components/hardware/HardwareCanvasStage";

const HardwareCanvasStage = dynamic(
  () =>
    import("@/components/hardware/HardwareCanvasStage").then(
      (mod) => mod.HardwareCanvasStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] items-center justify-center rounded-xl border border-text/10 bg-bg text-sm text-text/70">
        Loading canvas...
      </div>
    )
  }
);

export function HardwareCanvas(props: HardwareCanvasProps) {
  return <HardwareCanvasStage {...props} />;
}
