import type { ProgramExample, SimulatorInstruction } from "@/lib/simulator/types";

type ParserError = {
  line: number;
  message: string;
};

export type LiveParseResult =
  | {
      ok: true;
      program: ProgramExample;
    }
  | {
      ok: false;
      errors: ParserError[];
    };

const SUPPORTED_EXAMPLE_IDS = new Set([
  "sim-vc-l01-bool-led-state",
  "sim-vc-l02-int-data-type",
  "sim-vc-l04-unsigned-int-data-type",
  "sim-dio-l14-digital-output-arduino",
  "sim-tf-l15-using-delay-basic-timing",
  "bool-led-state",
  "blink-led"
]);

function parseBoolLiteral(value: string) {
  if (value === "true") return true;
  if (value === "false") return false;
  return null;
}

function parseNumber(value: string) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function parseStringLiteral(raw: string) {
  const match = raw.match(/^"([\s\S]*)"$/);
  return match ? match[1] : null;
}

function isIgnorableLine(line: string) {
  return (
    line.length === 0 ||
    line === "{" ||
    line === "}" ||
    line.startsWith("//") ||
    /^void\s+\w+\s*\(\)\s*\{?$/.test(line)
  );
}

function makeAnnotation(line: number, explanation: string) {
  return { line, explanation };
}

function unique<T>(items: T[]) {
  return [...new Set(items)];
}

function cloneWithParsedHardware(base: ProgramExample, ledPins: number[]): ProgramExample["hardware"] {
  if (ledPins.length === 0) {
    return base.hardware;
  }

  const baseLeds = base.hardware.leds;
  const leds = ledPins.map((pin, index) => {
    const fallback = baseLeds[Math.min(index, baseLeds.length - 1)] ?? baseLeds[0];
    return {
      pin,
      label:
        baseLeds.length === 1
          ? `${fallback.label}`
          : fallback?.label ?? `LED ${index + 1}`,
      color: fallback?.color ?? "#F59E0B"
    };
  });

  return {
    ...base.hardware,
    leds
  };
}

function resolvePinRef(
  raw: string,
  intVars: Record<string, number>
): number | null {
  const literal = parseNumber(raw);
  if (literal !== null) return literal;
  if (raw in intVars) return intVars[raw];
  return null;
}

function parseBoolBlinkCode(base: ProgramExample, code: string): LiveParseResult {
  const instructions: SimulatorInstruction[] = [];
  const stepAnnotations: NonNullable<ProgramExample["stepAnnotations"]> = [];
  const errors: ParserError[] = [];
  const intVars: Record<string, number> = {};
  const unsignedIntVars = new Set<string>();
  const boolVars: Record<string, boolean> = {};
  const ledPinsSeen: number[] = [];

  const lines = code.replace(/\r\n/g, "\n").split("\n");

  for (let index = 0; index < lines.length; index += 1) {
    const lineNumber = index + 1;
    const rawLine = lines[index];
    const line = rawLine.trim();

    if (isIgnorableLine(line)) {
      continue;
    }

    let match: RegExpMatchArray | null = null;

    match = line.match(/^const\s+int\s+([A-Za-z_]\w*)\s*=\s*(\d+)\s*;$/);
    if (match) {
      intVars[match[1]] = Number(match[2]);
      instructions.push({ kind: "setVariable", variable: match[1], value: Number(match[2]) });
      stepAnnotations.push(
        makeAnnotation(lineNumber, `Create int ${match[1]} = ${match[2]}.`)
      );
      continue;
    }

    match = line.match(/^int\s+([A-Za-z_]\w*)\s*=\s*(-?\d+)\s*;$/);
    if (match) {
      intVars[match[1]] = Number(match[2]);
      instructions.push({ kind: "setVariable", variable: match[1], value: Number(match[2]) });
      stepAnnotations.push(
        makeAnnotation(lineNumber, `Create int ${match[1]} = ${match[2]}.`)
      );
      continue;
    }

    match = line.match(/^unsigned\s+int\s+([A-Za-z_]\w*)\s*=\s*(\d+)\s*;$/);
    if (match) {
      const value = Number(match[2]);
      intVars[match[1]] = value;
      unsignedIntVars.add(match[1]);
      instructions.push({ kind: "setVariable", variable: match[1], value });
      stepAnnotations.push(
        makeAnnotation(lineNumber, `Create unsigned int ${match[1]} = ${match[2]}.`)
      );
      continue;
    }

    match = line.match(/^(?:bool|boolean)\s+([A-Za-z_]\w*)\s*=\s*(true|false)\s*;$/);
    if (match) {
      const boolValue = parseBoolLiteral(match[2]);
      if (boolValue === null) {
        errors.push({ line: lineNumber, message: "Invalid bool value. Use true or false." });
        continue;
      }
      boolVars[match[1]] = boolValue;
      instructions.push({ kind: "setVariable", variable: match[1], value: boolValue });
      stepAnnotations.push(
        makeAnnotation(lineNumber, `Create bool ${match[1]} = ${String(boolValue)}.`)
      );
      continue;
    }

    match = line.match(/^pinMode\s*\(\s*([^,]+)\s*,\s*(OUTPUT|INPUT|INPUT_PULLUP)\s*\)\s*;$/);
    if (match) {
      const pin = resolvePinRef(match[1].trim(), intVars);
      if (pin === null) {
        errors.push({
          line: lineNumber,
          message: `Unknown pin reference "${match[1].trim()}".`
        });
        continue;
      }
      instructions.push({ kind: "pinMode", pin, mode: match[2] as "OUTPUT" | "INPUT" | "INPUT_PULLUP" });
      if (match[2] === "OUTPUT") {
        ledPinsSeen.push(pin);
      }
      stepAnnotations.push(
        makeAnnotation(lineNumber, `Set GPIO ${pin} mode to ${match[2]}.`)
      );
      continue;
    }

    match = line.match(/^digitalWrite\s*\(\s*([^,]+)\s*,\s*([A-Za-z_]\w*|HIGH|LOW)\s*\)\s*;$/);
    if (match) {
      const pin = resolvePinRef(match[1].trim(), intVars);
      if (pin === null) {
        errors.push({
          line: lineNumber,
          message: `Unknown pin reference "${match[1].trim()}".`
        });
        continue;
      }

      const valueToken = match[2].trim();
      let digitalValue: 0 | 1 | null = null;
      let explanationValue = valueToken;

      if (valueToken === "HIGH") digitalValue = 1;
      if (valueToken === "LOW") digitalValue = 0;
      if (digitalValue === null && valueToken in boolVars) {
        digitalValue = boolVars[valueToken] ? 1 : 0;
        explanationValue = `${valueToken} (${boolVars[valueToken] ? "true" : "false"})`;
      }

      if (digitalValue === null) {
        errors.push({
          line: lineNumber,
          message: `Unsupported digitalWrite value "${valueToken}". Use HIGH, LOW, or a bool variable.`
        });
        continue;
      }

      instructions.push({ kind: "digitalWrite", pin, value: digitalValue });
      ledPinsSeen.push(pin);
      stepAnnotations.push(
        makeAnnotation(
          lineNumber,
          `Write ${explanationValue} to GPIO ${pin} (${digitalValue ? "LED ON" : "LED OFF"}).`
        )
      );
      continue;
    }

    match = line.match(/^delay\s*\(\s*([A-Za-z_]\w*|\d+)\s*\)\s*;$/);
    if (match) {
      const token = match[1].trim();
      const ms = token in intVars ? intVars[token] : Number(token);
      if (!Number.isFinite(ms)) {
        errors.push({
          line: lineNumber,
          message: `Unsupported delay value "${token}". Use a number or an int variable.`
        });
        continue;
      }
      instructions.push({ kind: "delay", ms });
      stepAnnotations.push(
        makeAnnotation(
          lineNumber,
          token in intVars ? `Pause for ${ms} ms using int ${token}.` : `Pause for ${ms} ms.`
        )
      );
      continue;
    }

    match = line.match(/^([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*\+\s*(-?\d+)\s*;$/);
    if (match) {
      const target = match[1];
      const source = match[2];
      const addend = Number(match[3]);
      if (!(source in intVars)) {
        errors.push({
          line: lineNumber,
          message: `Unknown int variable "${source}" in assignment.`
        });
        continue;
      }
      const nextValue = intVars[source] + addend;
      if ((unsignedIntVars.has(target) || unsignedIntVars.has(source)) && nextValue < 0) {
        errors.push({
          line: lineNumber,
          message: `unsigned int "${target}" cannot store a negative value (${nextValue}).`
        });
        continue;
      }
      intVars[target] = nextValue;
      if (unsignedIntVars.has(source)) {
        unsignedIntVars.add(target);
      }
      instructions.push({ kind: "setVariable", variable: target, value: nextValue });
      stepAnnotations.push(
        makeAnnotation(lineNumber, `Update ${target}: ${source} + ${addend} = ${nextValue}.`)
      );
      continue;
    }

    match = line.match(/^([A-Za-z_]\w*)\s*=\s*(-?\d+)\s*;$/);
    if (match) {
      const target = match[1];
      const nextValue = Number(match[2]);
      if (unsignedIntVars.has(target) && nextValue < 0) {
        errors.push({
          line: lineNumber,
          message: `unsigned int "${target}" cannot store a negative value (${nextValue}).`
        });
        continue;
      }
      intVars[target] = nextValue;
      instructions.push({ kind: "setVariable", variable: target, value: nextValue });
      stepAnnotations.push(
        makeAnnotation(lineNumber, `Set ${target} = ${nextValue}.`)
      );
      continue;
    }

    match = line.match(/^Serial\.begin\s*\(\s*(\d+)\s*\)\s*;$/);
    if (match) {
      const baud = Number(match[1]);
      instructions.push({ kind: "serialPrint", message: `Serial started at ${baud} baud` });
      stepAnnotations.push(
        makeAnnotation(lineNumber, `Start serial communication at ${baud} baud.`)
      );
      continue;
    }

    match = line.match(/^Serial\.println\s*\(\s*(.+)\s*\)\s*;$/);
    if (match) {
      const rawArg = match[1].trim();
      const message = parseStringLiteral(rawArg);
      if (message === null) {
        errors.push({
          line: lineNumber,
          message: "Phase 1 only supports Serial.println(\"text\") with a quoted string."
        });
        continue;
      }
      instructions.push({ kind: "serialPrint", message });
      stepAnnotations.push(makeAnnotation(lineNumber, `Print "${message}" to Serial.`));
      continue;
    }

    if (/^(if|else|for|while)\b/.test(line)) {
      errors.push({
        line: lineNumber,
        message: "Phase 1 parser does not support control structures yet."
      });
      continue;
    }

    if (line.endsWith(";")) {
      errors.push({
        line: lineNumber,
        message: `Unsupported statement for Phase 1 parser: ${line}`
      });
      continue;
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const parsedPins = unique(ledPinsSeen.filter((pin) => Number.isInteger(pin)));
  const parsedProgram: ProgramExample = {
    ...base,
    code,
    instructions,
    stepAnnotations,
    hardware: cloneWithParsedHardware(base, parsedPins)
  };

  return { ok: true, program: parsedProgram };
}

export function tryParseProgramFromEditor(base: ProgramExample, code: string): LiveParseResult | null {
  if (!SUPPORTED_EXAMPLE_IDS.has(base.id)) {
    return null;
  }

  return parseBoolBlinkCode(base, code);
}
