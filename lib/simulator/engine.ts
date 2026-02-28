import type {
  LedRuntimeState,
  ProgramExample,
  SimulatorInputs,
  SimulatorInstruction,
  SimulatorSnapshot
} from "@/lib/simulator/types";

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function resolveValue(
  value: number | { var: string },
  variables: SimulatorSnapshot["variables"]
) {
  if (typeof value === "number") {
    return value;
  }

  const variableValue = variables[value.var];
  return typeof variableValue === "number" ? variableValue : 0;
}

function renderMessage(
  message: string,
  variables: SimulatorSnapshot["variables"]
): string {
  // Supports small templates like "Button = {{buttonState}}"
  return message.replace(/\{\{(.*?)\}\}/g, (_, rawKey) => {
    const key = String(rawKey).trim();
    const v = variables[key];
    return v === undefined ? "undefined" : String(v);
  });
}

function matchesVariableValue(
  variables: SimulatorSnapshot["variables"],
  variable: string,
  expected: string | number | boolean
) {
  return variables[variable] === expected;
}

function createLedMap(program: ProgramExample): Record<number, LedRuntimeState> {
  return Object.fromEntries(
    program.hardware.leds.map((led) => [
      led.pin,
      {
        ...led,
        isOn: false,
        brightness: 0,
        mode: "OUTPUT"
      }
    ])
  );
}

function createInitialSnapshot(program: ProgramExample): SimulatorSnapshot {
  return {
    leds: createLedMap(program),
    variables: {},
    serialLogs: [],
    pinModes: {},
    lastDelayMs: null,
    elapsedMs: 0,
    executedInstructionIndex: null
  };
}

function applyInstruction(
  snapshot: SimulatorSnapshot,
  instruction: SimulatorInstruction,
  inputs: SimulatorInputs,
  instructionIndex: number
): SimulatorSnapshot {
  const next: SimulatorSnapshot = {
    ...snapshot,
    leds: { ...snapshot.leds },
    variables: { ...snapshot.variables },
    pinModes: { ...snapshot.pinModes },
    serialLogs: [...snapshot.serialLogs],
    executedInstructionIndex: instructionIndex
  };

  switch (instruction.kind) {
    case "pinMode": {
      next.pinModes[instruction.pin] = instruction.mode;
      const led = next.leds[instruction.pin];
      if (led) {
        next.leds[instruction.pin] = { ...led, mode: instruction.mode };
      }
      next.variables[`pinMode_${instruction.pin}`] = instruction.mode;
      return next;
    }

    case "digitalWrite": {
      const led = next.leds[instruction.pin];
      if (led) {
        const brightness = instruction.value === 1 ? 255 : 0;
        next.leds[instruction.pin] = {
          ...led,
          brightness,
          isOn: brightness > 0
        };
      }
      next.variables[`pin_${instruction.pin}`] =
        instruction.value === 1 ? "HIGH" : "LOW";
      return next;
    }

    case "digitalWriteIfVarEquals": {
      const selectedValue = matchesVariableValue(
        next.variables,
        instruction.variable,
        instruction.equals
      )
        ? instruction.thenValue
        : instruction.elseValue;

      const led = next.leds[instruction.pin];
      if (led) {
        const brightness = selectedValue === 1 ? 255 : 0;
        next.leds[instruction.pin] = {
          ...led,
          brightness,
          isOn: brightness > 0
        };
      }

      next.variables[`pin_${instruction.pin}`] =
        selectedValue === 1 ? "HIGH" : "LOW";
      return next;
    }

    case "analogWrite": {
      const value = clamp(
        Math.round(resolveValue(instruction.value, next.variables)),
        0,
        255
      );
      const led = next.leds[instruction.pin];
      if (led) {
        next.leds[instruction.pin] = {
          ...led,
          brightness: value,
          isOn: value > 0
        };
      }
      next.variables[`pwm_${instruction.pin}`] = value;
      return next;
    }

    case "delay": {
      next.lastDelayMs = instruction.ms;
      next.elapsedMs += Math.max(0, instruction.ms);
      next.variables.lastDelay = instruction.ms;
      return next;
    }

    case "serialPrint": {
      next.serialLogs.push(renderMessage(instruction.message, next.variables));
      return next;
    }

    case "serialPrintIfVarEquals": {
      const message = matchesVariableValue(
        next.variables,
        instruction.variable,
        instruction.equals
      )
        ? instruction.thenMessage
        : instruction.elseMessage;
      next.serialLogs.push(renderMessage(message, next.variables));
      return next;
    }

    case "readButton": {
      const isPressed = inputs.buttonPressed;
      const activeLow = instruction.activeLow ?? false;
      next.variables[instruction.variable] = activeLow
        ? isPressed
          ? 0
          : 1
        : isPressed
          ? 1
          : 0;
      return next;
    }

    case "readSensor": {
      next.variables[instruction.variable] = inputs.sensors[instruction.sensorId] ?? 0;
      return next;
    }

    case "setVariable": {
      if (
        typeof instruction.value === "object" &&
        instruction.value !== null &&
        "var" in instruction.value
      ) {
        next.variables[instruction.variable] =
          next.variables[instruction.value.var] ?? 0;
      } else {
        next.variables[instruction.variable] = instruction.value;
      }
      return next;
    }

    case "multiplyVars": {
      const a = next.variables[instruction.aVar];
      const b = next.variables[instruction.bVar];
      const aNumber = typeof a === "number" ? a : 0;
      const bNumber = typeof b === "number" ? b : 0;
      next.variables[instruction.toVar] = Math.round(aNumber * bNumber);
      return next;
    }

    case "mapRange": {
      const source = next.variables[instruction.fromVar];
      const sourceNumber = typeof source === "number" ? source : 0;
      const ratio =
        instruction.inMax === instruction.inMin
          ? 0
          : (sourceNumber - instruction.inMin) /
            (instruction.inMax - instruction.inMin);
      const mapped =
        instruction.outMin + ratio * (instruction.outMax - instruction.outMin);
      next.variables[instruction.toVar] = Math.round(
        clamp(mapped, instruction.outMin, instruction.outMax)
      );
      return next;
    }

    default: {
      return next;
    }
  }
}

export function simulateToStep(
  program: ProgramExample,
  playhead: number,
  inputs: SimulatorInputs
): SimulatorSnapshot {
  const boundedPlayhead = clamp(playhead, 0, program.instructions.length);
  let snapshot = createInitialSnapshot(program);

  for (let i = 0; i < boundedPlayhead; i += 1) {
    snapshot = applyInstruction(snapshot, program.instructions[i], inputs, i);
  }

  return snapshot;
}

export function getPlaybackDelayMs(program: ProgramExample, playhead: number) {
  const nextInstruction = program.instructions[playhead];

  if (!nextInstruction) {
    return 500;
  }

  if (nextInstruction.kind === "delay") {
    // Cap real-time waiting so lessons stay responsive.
    return clamp(Math.round(nextInstruction.ms / 4), 300, 1500);
  }

  return 450;
}
