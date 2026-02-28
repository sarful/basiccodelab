"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { Pause, Play, RotateCcw, StepBack, StepForward } from "lucide-react";
import { getPlaybackDelayMs } from "@/lib/simulator/engine";
import type { ProgramExample } from "@/lib/simulator/types";
import { useSimulatorStore } from "@/store/simulator-store";

type Props = {
  program: ProgramExample;
};

export function TimelineControls({ program }: Props) {
  const playhead = useSimulatorStore((s) => s.playhead);
  const isPlaying = useSimulatorStore((s) => s.isPlaying);
  const nextStep = useSimulatorStore((s) => s.nextStep);
  const prevStep = useSimulatorStore((s) => s.prevStep);
  const reset = useSimulatorStore((s) => s.reset);
  const togglePlaying = useSimulatorStore((s) => s.togglePlaying);
  const stopPlaying = useSimulatorStore((s) => s.stopPlaying);
  const setPlayhead = useSimulatorStore((s) => s.setPlayhead);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    if (program.instructions.length === 0) {
      stopPlaying();
      return;
    }

    if (playhead >= program.instructions.length) {
      // Simulate Arduino loop() behavior by wrapping playback to the start.
      const loopRestartTimeout = window.setTimeout(() => {
        setPlayhead(0);
      }, 500);

      return () => window.clearTimeout(loopRestartTimeout);
    }

    const timeout = window.setTimeout(() => {
      nextStep();
    }, getPlaybackDelayMs(program, playhead));

    return () => window.clearTimeout(timeout);
  }, [isPlaying, nextStep, playhead, program, setPlayhead, stopPlaying]);

  return (
    <div className="panel-frame p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="panel-title">Timeline</p>
          <p className="panel-subtle">
            Step {playhead} of {program.instructions.length}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ControlButton onClick={reset} label="Reset" icon={<RotateCcw size={16} />} />
          <ControlButton onClick={prevStep} label="Back" icon={<StepBack size={16} />} />
          <ControlButton
            onClick={togglePlaying}
            label={isPlaying ? "Pause" : "Play"}
            icon={isPlaying ? <Pause size={16} /> : <Play size={16} />}
          />
          <ControlButton
            onClick={nextStep}
            label="Step"
            icon={<StepForward size={16} />}
          />
        </div>
      </div>

      <div className="mt-4">
        <input
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-text/10 accent-primary"
          type="range"
          min={0}
          max={program.instructions.length}
          value={playhead}
          onChange={(e) => setPlayhead(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

type ControlButtonProps = {
  onClick: () => void;
  label: string;
  icon: ReactNode;
};

function ControlButton({ onClick, label, icon }: ControlButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="focus-ring inline-flex items-center gap-2 rounded-lg border border-text/15 bg-bg px-3 py-2 text-sm text-text transition hover:bg-primary/10 hover:text-primary"
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
