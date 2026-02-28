"use client";

import clsx from "clsx";
import type { SimulatorSnapshot } from "@/lib/simulator/types";

type Props = {
  snapshot: SimulatorSnapshot;
};

export function PwmBrightnessPanel({ snapshot }: Props) {
  const leds = Object.values(snapshot.leds).sort((a, b) => a.pin - b.pin);

  return (
    <div className="panel-frame p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="panel-title">PWM Brightness</p>
          <p className="panel-subtle">Per-LED duty-cycle visualization</p>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {leds.map((led) => {
          const width = `${Math.round((led.brightness / 255) * 100)}%`;
          return (
            <div key={led.pin}>
              <div className="mb-1 flex items-center justify-between text-xs text-text/70">
                <span>
                  {led.label} (GPIO {led.pin})
                </span>
                <span>{led.brightness}/255</span>
              </div>
              <div className="rounded-full border border-text/10 bg-bg p-1">
                <div
                  className={clsx(
                    "h-2 rounded-full transition-all",
                    led.isOn ? "bg-accent" : "bg-text/20"
                  )}
                  style={{ width }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
