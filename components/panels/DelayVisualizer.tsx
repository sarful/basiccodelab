"use client";

import type { ProgramExample } from "@/lib/simulator/types";

type Props = {
  program: ProgramExample;
  playhead: number;
  lastDelayMs: number | null;
  elapsedMs: number;
};

export function DelayVisualizer({
  program,
  playhead,
  lastDelayMs,
  elapsedMs
}: Props) {
  const nextInstruction = program.instructions[playhead];
  const nextDelayMs = nextInstruction?.kind === "delay" ? nextInstruction.ms : null;
  const meterMs = nextDelayMs ?? lastDelayMs ?? 0;
  const widthPercent = meterMs ? Math.min(100, (meterMs / 1000) * 100) : 0;

  return (
    <div className="panel-frame p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="panel-title">Delay Visualizer</p>
          <p className="panel-subtle">
            Upcoming delay: {nextDelayMs ?? "none"} ms
          </p>
        </div>
        <div className="text-right text-xs text-text/70">
          <div>Last delay: {lastDelayMs ?? "-"}</div>
          <div>Virtual time: {elapsedMs} ms</div>
        </div>
      </div>

      <div className="mt-3 rounded-full border border-text/10 bg-bg p-1">
        <div
          className="h-3 rounded-full bg-accent transition-all"
          style={{ width: `${widthPercent}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-text/60">
        Bar length is scaled for learning (1000ms = full bar).
      </p>
    </div>
  );
}
