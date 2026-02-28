"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { DelayVisualizer } from "@/components/panels/DelayVisualizer";
import { ExecutionStepsPanel } from "@/components/panels/ExecutionStepsPanel";
import { PwmBrightnessPanel } from "@/components/panels/PwmBrightnessPanel";
import { SerialMonitorPanel } from "@/components/panels/SerialMonitorPanel";
import { TimelineControls } from "@/components/panels/TimelineControls";
import { VariablesMemoryView } from "@/components/panels/VariablesMemoryView";
import { useSimulatorStore } from "@/store/simulator-store";
import type { SupportedLanguage } from "@/lib/content/languages";
import type { ProgramExample, SimulatorInstruction } from "@/lib/simulator/types";

const CodeEditor = dynamic(
  () => import("@/components/editor/CodeEditor").then((mod) => mod.CodeEditor),
  { ssr: false }
);

const HardwareCanvas = dynamic(
  () => import("@/components/hardware/HardwareCanvas").then((mod) => mod.HardwareCanvas),
  { ssr: false }
);

type Props = {
  language: SupportedLanguage;
  initialExampleId?: string;
};

type BoolDeclaration = {
  name: string;
  value: boolean;
};

function getStepHint(program: ProgramExample, stepIndex: number | null) {
  const getRealLifeExample = (instruction?: SimulatorInstruction) => {
    if (!instruction) {
      return "Like reading a recipe before starting to cook, you first review what happens next.";
    }

    switch (instruction.kind) {
      case "setVariable":
        return "Like writing a value on a sticky note so you can use it again later.";
      case "pinMode":
        return "Like deciding whether a switch is used for input (reading) or output (controlling).";
      case "digitalWrite":
        return "Like turning a room light switch ON or OFF.";
      case "analogWrite":
        return "Like using a dimmer knob to control bulb brightness.";
      case "delay":
        return "Like waiting a few seconds before doing the next step in a task.";
      case "serialPrint":
        return "Like speaking a message out loud so you can check what the system is doing.";
      case "readButton":
        return "Like checking whether someone is pressing a doorbell button right now.";
      case "readSensor":
        return "Like reading a thermometer or light meter value.";
      case "mapRange":
        return "Like converting a score from one scale to another (for example, 0-100 into 0-10).";
      case "multiplyVars":
        return "Like combining two factors together, such as speed × time.";
      default:
        return "Like doing one small step in a checklist before moving to the next.";
    }
  };

  if (stepIndex === null || stepIndex < 0) {
    const first = program.stepAnnotations?.[0];
    return {
      line: first?.line ?? null,
      explanation:
        first?.explanation ??
        "Ready to start. Press Step or Play to execute the first line.",
      realLifeExample: getRealLifeExample(program.instructions[0])
    };
  }

  const annotation = program.stepAnnotations?.[stepIndex];
  if (annotation) {
    return {
      ...annotation,
      realLifeExample: getRealLifeExample(program.instructions[stepIndex])
    };
  }

  return {
    line: null,
    explanation: `Executed step ${stepIndex + 1}.`,
    realLifeExample: getRealLifeExample(program.instructions[stepIndex])
  };
}

function getBoolDeclarationsFromCode(code: string): BoolDeclaration[] {
  const matches = code.matchAll(
    /(?:^|\n)\s*(?:bool|boolean)\s+([A-Za-z_]\w*)\s*=\s*(true|false)\s*;/g
  );

  return Array.from(matches, (match) => ({
    name: match[1],
    value: match[2] === "true"
  }));
}

function replaceBoolDeclarationValue(code: string, variableName: string, nextValue: boolean) {
  const pattern = new RegExp(
    `((?:bool|boolean)\\s+${variableName}\\s*=\\s*)(true|false)(\\s*;)`
  );

  return code.replace(pattern, `$1${nextValue ? "true" : "false"}$3`);
}

function programUsesReadButton(program: ProgramExample) {
  return program.instructions.some((instruction) => instruction.kind === "readButton");
}

function programUsesActiveLowReadButton(program: ProgramExample) {
  return program.instructions.some(
    (instruction) => instruction.kind === "readButton" && instruction.activeLow
  );
}

type SharedSectionsProps = {
  program: ProgramExample;
  playhead: number;
  snapshot: ReturnType<typeof useSimulatorStore.getState>["snapshot"];
  inputs: ReturnType<typeof useSimulatorStore.getState>["inputs"];
  setButtonPressed: (pressed: boolean) => void;
  setSensorValue: (sensorId: string, value: number) => void;
};

function HardwareSection({
  program,
  snapshot,
  inputs,
  setButtonPressed,
  setSensorValue
}: SharedSectionsProps) {
  return (
    <div className="panel-frame p-3">
      <div className="mb-2">
        <p className="panel-title">Hardware Canvas</p>
        <p className="panel-subtle">
          Use the button directly on the canvas. Sensor sliders are below.
        </p>
      </div>

      <HardwareCanvas
        snapshot={snapshot}
        buttonPressed={inputs.buttonPressed}
        sensorValues={inputs.sensors}
        onButtonToggle={() => setButtonPressed(!inputs.buttonPressed)}
        showButton={Boolean(program.hardware.buttonLabel)}
        buttonLabel={program.hardware.buttonLabel}
      />

      {(program.hardware.sensors ?? []).length > 0 ? (
        <div className="mt-3 rounded-xl border border-text/10 bg-bg p-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text/70">
            Sensor Controls
          </p>
          <div className="mt-3 space-y-3">
            {(program.hardware.sensors ?? []).map((sensor) => (
              <div key={sensor.id}>
                <div className="mb-1 flex items-center justify-between text-xs text-text/70">
                  <span>{sensor.label}</span>
                  <span>{Math.round(inputs.sensors[sensor.id] ?? sensor.initial)}</span>
                </div>
                <input
                  type="range"
                  min={sensor.min}
                  max={sensor.max}
                  value={inputs.sensors[sensor.id] ?? sensor.initial}
                  onChange={(e) => setSensorValue(sensor.id, Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-text/10 accent-accent"
                />
                <div className="mt-1 flex justify-between text-[10px] text-text/50">
                  <span>{sensor.min}</span>
                  <span>{sensor.max}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MetricsSection({ program, playhead, snapshot }: SharedSectionsProps) {
  return (
    <div className="grid gap-3 xl:grid-cols-2">
      <DelayVisualizer
        program={program}
        playhead={playhead}
        lastDelayMs={snapshot.lastDelayMs}
        elapsedMs={snapshot.elapsedMs}
      />
      <PwmBrightnessPanel snapshot={snapshot} />
    </div>
  );
}

function DataPanels({ snapshot }: Pick<SharedSectionsProps, "snapshot">) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <VariablesMemoryView variables={snapshot.variables} />
      <SerialMonitorPanel logs={snapshot.serialLogs} />
    </div>
  );
}

export function SimulatorWorkbench({ language, initialExampleId }: Props) {
  const configureLanguage = useSimulatorStore((s) => s.configureLanguage);
  const availableExamples = useSimulatorStore((s) => s.availableExamples);
  const selectedExampleId = useSimulatorStore((s) => s.selectedExampleId);
  const selectExample = useSimulatorStore((s) => s.selectExample);
  const activeProgram = useSimulatorStore((s) => s.activeProgram);
  const playhead = useSimulatorStore((s) => s.playhead);
  const snapshot = useSimulatorStore((s) => s.snapshot);
  const editorCode = useSimulatorStore((s) => s.editorCode);
  const parseErrors = useSimulatorStore((s) => s.parseErrors);
  const setEditorCode = useSimulatorStore((s) => s.setEditorCode);
  const inputs = useSimulatorStore((s) => s.inputs);
  const setButtonPressed = useSimulatorStore((s) => s.setButtonPressed);
  const setSensorValue = useSimulatorStore((s) => s.setSensorValue);

  useEffect(() => {
    configureLanguage(language, initialExampleId);
  }, [configureLanguage, initialExampleId, language]);

  const program = activeProgram;
  const stepHint = getStepHint(program, snapshot.executedInstructionIndex);
  const boolDeclarations = getBoolDeclarationsFromCode(editorCode);
  const showsButtonStateControl = programUsesReadButton(program);
  const usesActiveLowButtonLogic = programUsesActiveLowReadButton(program);
  const currentButtonStateValue = usesActiveLowButtonLogic
    ? inputs.buttonPressed
      ? "LOW"
      : "HIGH"
    : inputs.buttonPressed
      ? "HIGH"
      : "LOW";
  const currentPhysicalButtonLabel = inputs.buttonPressed ? "Pressed" : "Released";

  const sharedSectionProps: SharedSectionsProps = {
    program,
    playhead,
    snapshot,
    inputs,
    setButtonPressed,
    setSensorValue
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="panel-frame overflow-hidden p-3 md:p-4"
    >
      <div className="mb-3 rounded-xl border border-primary/20 bg-primary/10 p-3">
        <p className="panel-title !text-primary">Current Line Explanation</p>
        <div className="mt-1 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-text">{program.name}</p>
            <p className="text-sm text-text/80">{stepHint.explanation}</p>
            <p className="mt-1 text-xs text-text/70">
              <span className="font-semibold text-text">Real-life example:</span>{" "}
              {stepHint.realLifeExample}
            </p>
          </div>
          <span className="rounded-lg border border-primary/20 bg-bg px-2 py-1 text-xs font-semibold text-primary">
            {stepHint.line ? `Line ${stepHint.line}` : "No line selected"}
          </span>
        </div>
      </div>

      <div className="mb-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="panel-title">Workspace</p>
          <h2 className="mt-1 text-lg font-semibold text-text">
            Interactive ESP32 Simulator
          </h2>
        </div>

        <label className="flex items-center gap-2 text-sm text-text/80">
          <span>Example:</span>
          <select
            className="focus-ring rounded-lg border border-text/15 bg-bg px-3 py-2 text-sm text-text outline-none ring-0"
            value={selectedExampleId}
            onChange={(e) => selectExample(e.target.value)}
          >
            {availableExamples.map((example) => (
              <option key={example.id} value={example.id}>
                {example.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {parseErrors.length > 0 ? (
        <div className="mb-3 rounded-xl border border-error bg-error/10 p-3">
          <p className="panel-title !text-error">Parser Errors (Phase 1)</p>
          <p className="mt-1 text-sm text-text/80">
            The simulator keeps the last valid parsed version until these errors are fixed.
          </p>
          <ul className="mt-2 space-y-1 text-sm text-text">
            {parseErrors.slice(0, 5).map((error) => (
              <li key={error} className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-error" aria-hidden="true" />
                <span>{error}</span>
              </li>
            ))}
          </ul>
          {parseErrors.length > 5 ? (
            <p className="mt-2 text-xs text-text/70">
              + {parseErrors.length - 5} more errors
            </p>
          ) : null}
        </div>
      ) : null}

      {boolDeclarations.length > 0 ? (
        <div className="mb-3 rounded-xl border border-success/20 bg-success/10 p-3">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="panel-title !text-success">Real-Time Bool Controls</p>
              <p className="text-sm text-text/80">
                Update `true` / `false` in code and simulator together.
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-3">
            {boolDeclarations.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-2 rounded-lg border border-text/10 bg-bg p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="text-sm text-text">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-text/70"> = </span>
                  <span className={item.value ? "text-success font-semibold" : "text-error font-semibold"}>
                    {String(item.value)}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setEditorCode(replaceBoolDeclarationValue(editorCode, item.name, true))
                    }
                    className="focus-ring rounded-lg border border-success bg-success px-3 py-2 text-sm font-semibold text-bg hover:opacity-90"
                  >
                    True
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditorCode(replaceBoolDeclarationValue(editorCode, item.name, false))
                    }
                    className="focus-ring rounded-lg border border-error bg-error px-3 py-2 text-sm font-semibold text-bg hover:opacity-90"
                  >
                    False
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {showsButtonStateControl ? (
        <div className="mb-3 rounded-xl border border-primary/20 bg-primary/10 p-3">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="panel-title !text-primary">buttonPin Read Control Panel</p>
              <p className="text-sm text-text/80">
                Simulate the next <code>digitalRead(buttonPin)</code> read result as HIGH or LOW.
              </p>
              <p className="mt-1 text-xs text-text/70">
                Hardware button:{" "}
                <span className="font-semibold text-text">{currentPhysicalButtonLabel}</span>
                <span className="mx-2 text-text/40">|</span>
                Current <code>digitalRead(buttonPin)</code> value:{" "}
                <span className="font-semibold text-text">{currentButtonStateValue}</span>
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setButtonPressed(usesActiveLowButtonLogic ? true : false)}
                className={`focus-ring rounded-lg border px-3 py-2 text-sm font-semibold ${
                  !inputs.buttonPressed
                    ? usesActiveLowButtonLogic
                      ? "border-text/15 bg-bg text-text hover:border-error/40"
                      : "border-error bg-error text-bg"
                    : usesActiveLowButtonLogic
                      ? "border-error bg-error text-bg"
                      : "border-text/15 bg-bg text-text hover:border-error/40"
                }`}
              >
                LOW
              </button>
              <button
                type="button"
                onClick={() => setButtonPressed(usesActiveLowButtonLogic ? false : true)}
                className={`focus-ring rounded-lg border px-3 py-2 text-sm font-semibold ${
                  inputs.buttonPressed
                    ? usesActiveLowButtonLogic
                      ? "border-text/15 bg-bg text-text hover:border-success/40"
                      : "border-success bg-success text-bg"
                    : usesActiveLowButtonLogic
                      ? "border-success bg-success text-bg"
                      : "border-text/15 bg-bg text-text hover:border-success/40"
                }`}
              >
                HIGH
              </button>
            </div>
          </div>
          <p className="mt-2 text-xs text-text/70">
            Tip: With <code>INPUT_PULLUP</code>, many button circuits read{" "}
            <code>LOW</code> when pressed and <code>HIGH</code> when released.
          </p>
        </div>
      ) : null}

      <div className="space-y-3 lg:hidden">
        <TimelineControls program={program} />

        <div className="panel-frame p-3">
          <div className="mb-2">
            <p className="panel-title">Code Editor</p>
            <p className="panel-subtle">Syntax highlighted C++/Arduino sketch (editable)</p>
          </div>
          <div className="h-[320px]">
            <CodeEditor
              code={editorCode}
              onChange={setEditorCode}
              highlightedLine={stepHint.line}
            />
          </div>
        </div>

        <HardwareSection {...sharedSectionProps} />
        <ExecutionStepsPanel program={program} playhead={playhead} />
        <MetricsSection {...sharedSectionProps} />
        <DataPanels snapshot={snapshot} />
      </div>

      <div className="hidden h-[calc(100vh-240px)] min-h-[820px] overflow-hidden lg:block">
        <PanelGroup direction="horizontal">
          <Panel defaultSize={42} minSize={28}>
            <div className="flex h-full min-h-0 flex-col gap-3 overflow-auto pr-1">
              <div className="panel-frame flex min-h-[380px] flex-1 flex-col p-3">
                <div className="mb-2">
                  <p className="panel-title">Code Editor</p>
                  <p className="panel-subtle">
                    Syntax highlighted C++/Arduino sketch (editable)
                  </p>
                </div>
                <div className="min-h-0 flex-1">
                  <CodeEditor
                    code={editorCode}
                    onChange={setEditorCode}
                    highlightedLine={stepHint.line}
                  />
                </div>
              </div>

              <HardwareSection {...sharedSectionProps} />
            </div>
          </Panel>

          <PanelResizeHandle className="mx-2 w-1 rounded bg-text/10 hover:bg-primary/30" />

          <Panel defaultSize={58} minSize={32}>
            <div className="flex h-full min-h-0 flex-col gap-3 overflow-auto pl-1">
              <TimelineControls program={program} />

              <PanelGroup direction="vertical">
                <Panel defaultSize={48} minSize={30}>
                  <div className="flex h-full min-h-0 flex-col gap-3 overflow-auto">
                    <ExecutionStepsPanel program={program} playhead={playhead} />
                    <MetricsSection {...sharedSectionProps} />
                  </div>
                </Panel>

                <PanelResizeHandle className="my-2 h-1 rounded bg-text/10 hover:bg-primary/30" />

                <Panel defaultSize={52} minSize={28}>
                  <div className="h-full min-h-0 overflow-auto">
                    <DataPanels snapshot={snapshot} />
                  </div>
                </Panel>
              </PanelGroup>
            </div>
          </Panel>
        </PanelGroup>
      </div>
    </motion.section>
  );
}
