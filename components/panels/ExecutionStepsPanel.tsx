"use client";

import clsx from "clsx";
import type { ProgramExample } from "@/lib/simulator/types";

type Props = {
  program: ProgramExample;
  playhead: number;
};

function describeInstruction(program: ProgramExample, index: number) {
  const instruction = program.instructions[index];
  if (!instruction) return "";

  switch (instruction.kind) {
    case "pinMode":
      return `pinMode(${instruction.pin}, ${instruction.mode})`;
    case "digitalWrite":
      return `digitalWrite(${instruction.pin}, ${instruction.value ? "HIGH" : "LOW"})`;
    case "digitalWriteIfVarEquals":
      return `digitalWrite(${instruction.pin}, ${instruction.variable} == ${String(
        instruction.equals
      )} ? ${instruction.thenValue ? "HIGH" : "LOW"} : ${instruction.elseValue ? "HIGH" : "LOW"})`;
    case "analogWrite":
      return `analogWrite(${instruction.pin}, ${
        typeof instruction.value === "number"
          ? instruction.value
          : instruction.value.var
      })`;
    case "delay":
      return `delay(${instruction.ms})`;
    case "serialPrint":
      return `Serial.println("${instruction.message}")`;
    case "serialPrintIfVarEquals":
      return `Serial.println(${instruction.variable} == ${String(
        instruction.equals
      )} ? "${instruction.thenMessage}" : "${instruction.elseMessage}")`;
    case "readButton":
      return `${instruction.variable} = digitalRead(buttonPin)`;
    case "readSensor":
      return `${instruction.variable} = analogRead(${instruction.sensorId})`;
    case "setVariable":
      return `${instruction.variable} = ...`;
    case "multiplyVars":
      return `${instruction.toVar} = ${instruction.aVar} * ${instruction.bVar}`;
    case "mapRange":
      return `${instruction.toVar} = map(${instruction.fromVar}, ...)`;
    default:
      return "unknown instruction";
  }
}

function describeInternalEffect(program: ProgramExample, index: number) {
  const instruction = program.instructions[index];
  if (!instruction) return "";

  switch (instruction.kind) {
    case "pinMode":
      return `Internal: pinModes[${instruction.pin}] = "${instruction.mode}".`;
    case "digitalWrite":
      return `Internal: pin_${instruction.pin} is set to ${
        instruction.value ? "HIGH" : "LOW"
      }, LED runtime state updates (ON/OFF + brightness).`;
    case "digitalWriteIfVarEquals":
      return `Internal: checks ${instruction.variable} == ${String(
        instruction.equals
      )}; writes ${
        instruction.thenValue ? "HIGH" : "LOW"
      } if true, otherwise ${instruction.elseValue ? "HIGH" : "LOW"}.`;
    case "analogWrite":
      return `Internal: PWM value is clamped 0..255, then LED brightness state is updated.`;
    case "delay":
      return `Internal: lastDelay=${instruction.ms}, elapsedMs += ${instruction.ms}.`;
    case "serialPrint":
      return "Internal: rendered message is appended to serialLogs[] (template variables resolved).";
    case "serialPrintIfVarEquals":
      return `Internal: chooses one of two messages from ${instruction.variable} condition, then appends to serialLogs[].`;
    case "readButton":
      return instruction.activeLow
        ? `Internal: active-low read -> pressed=LOW(0), released=HIGH(1), stored in ${instruction.variable}.`
        : `Internal: active-high read -> pressed=HIGH(1), released=LOW(0), stored in ${instruction.variable}.`;
    case "readSensor":
      return `Internal: reads sensors["${instruction.sensorId}"] into ${instruction.variable}.`;
    case "setVariable":
      return `Internal: updates variable "${instruction.variable}" in memory snapshot.`;
    case "multiplyVars":
      return `Internal: ${instruction.toVar} = ${instruction.aVar} * ${instruction.bVar} (numeric).`;
    case "mapRange":
      return `Internal: maps ${instruction.fromVar} from ${instruction.inMin}-${instruction.inMax} to ${instruction.outMin}-${instruction.outMax}.`;
    default:
      return "Internal: updates simulator snapshot.";
  }
}

export function ExecutionStepsPanel({ program, playhead }: Props) {
  return (
    <div className="panel-frame p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="panel-title">Execution Engine</p>
          <p className="panel-subtle">Step-by-step instruction playback</p>
        </div>
        <span className="rounded bg-primary/10 px-2 py-1 text-xs text-primary">
          Playhead {playhead}
        </span>
      </div>

      <ol className="mt-3 max-h-[260px] space-y-2 overflow-auto pr-1 text-sm">
        {program.instructions.map((_, index) => {
          const executed = index < playhead;
          const current = index === playhead;
          return (
            <li
              key={`${program.id}-${index}`}
              className={clsx(
                "rounded-lg border px-3 py-2",
                current && "border-primary/40 bg-primary/10",
                executed && !current && "border-success/30 bg-success/10",
                !executed && !current && "border-text/10 bg-bg"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-text/60">#{index + 1}</span>
                <span className="text-[11px] text-text/60">
                  {executed ? "done" : current ? "next" : "pending"}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-text">
                {describeInstruction(program, index)}
              </p>
              <p className="mt-1 text-xs leading-5 text-text/70">
                {describeInternalEffect(program, index)}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
