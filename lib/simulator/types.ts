export type PinMode = "INPUT" | "OUTPUT" | "INPUT_PULLUP";

export type ValueRef =
  | number
  | string
  | boolean
  | {
      var: string;
    };

export type SimulatorInstruction =
  | { kind: "pinMode"; pin: number; mode: PinMode }
  | { kind: "digitalWrite"; pin: number; value: 0 | 1 }
  | {
      kind: "digitalWriteIfVarEquals";
      pin: number;
      variable: string;
      equals: string | number | boolean;
      thenValue: 0 | 1;
      elseValue: 0 | 1;
    }
  | { kind: "analogWrite"; pin: number; value: number | { var: string } }
  | { kind: "delay"; ms: number }
  | { kind: "serialPrint"; message: string }
  | {
      kind: "serialPrintIfVarEquals";
      variable: string;
      equals: string | number | boolean;
      thenMessage: string;
      elseMessage: string;
    }
  | { kind: "readButton"; variable: string; activeLow?: boolean }
  | { kind: "readSensor"; sensorId: string; variable: string }
  | { kind: "setVariable"; variable: string; value: ValueRef }
  | { kind: "multiplyVars"; aVar: string; bVar: string; toVar: string }
  | {
      kind: "mapRange";
      fromVar: string;
      toVar: string;
      inMin: number;
      inMax: number;
      outMin: number;
      outMax: number;
    };

export type LedConfig = {
  pin: number;
  label: string;
  color: string;
};

export type SensorConfig = {
  id: string;
  label: string;
  min: number;
  max: number;
  initial: number;
};

export type ProgramExample = {
  id: string;
  name: string;
  category: string;
  description: string;
  code: string;
  instructions: SimulatorInstruction[];
  stepAnnotations?: Array<{
    line: number;
    explanation: string;
  }>;
  hardware: {
    leds: LedConfig[];
    sensors?: SensorConfig[];
    buttonLabel?: string;
  };
};

export type LedRuntimeState = LedConfig & {
  isOn: boolean;
  brightness: number; // 0..255
  mode: PinMode;
};

export type SimulatorInputs = {
  buttonPressed: boolean;
  sensors: Record<string, number>;
};

export type SimulatorSnapshot = {
  leds: Record<number, LedRuntimeState>;
  variables: Record<string, string | number | boolean>;
  serialLogs: string[];
  pinModes: Record<number, PinMode>;
  lastDelayMs: number | null;
  elapsedMs: number;
  executedInstructionIndex: number | null;
};
