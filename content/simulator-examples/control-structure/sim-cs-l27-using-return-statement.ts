import type { ProgramExample } from "@/lib/simulator/types";

export const usingReturnStatementSimulatorExample: ProgramExample = {
  id: "sim-cs-l27-using-return-statement",
  name: "Using return Statement (Lesson 27)",
  category: "Control Structure",
  description:
    "Practice function-level exits with return, including early return and returned values.",
  code: `const int ledPin = 2;

int normalizeLevel(int value) {
  if (value < 0) {
    return 0;
  }
  if (value > 255) {
    return 255;
  }
  return value;
}

void blinkIfValid(int level) {
  if (level == 0) {
    Serial.println("Skip blink: level is 0");
    return;
  }

  digitalWrite(ledPin, HIGH);
  delay(level);
  digitalWrite(ledPin, LOW);
}

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int rawLevel = 300;
  int safeLevel = normalizeLevel(rawLevel);
  blinkIfValid(safeLevel);
  delay(1000);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "rawLevel", value: 300 },
    { kind: "serialPrint", message: "Call normalizeLevel(rawLevel={{rawLevel}})" },
    { kind: "serialPrint", message: "value > 255 -> return 255" },
    { kind: "setVariable", variable: "safeLevel", value: 255 },
    { kind: "serialPrint", message: "safeLevel={{safeLevel}}" },
    { kind: "serialPrint", message: "Call blinkIfValid(level={{safeLevel}})" },
    {
      kind: "serialPrintIfVarEquals",
      variable: "safeLevel",
      equals: 0,
      thenMessage: "level == 0 -> return; skip blink",
      elseMessage: "level != 0 -> continue blink flow"
    },
    {
      kind: "digitalWriteIfVarEquals",
      pin: 2,
      variable: "safeLevel",
      equals: 0,
      thenValue: 0,
      elseValue: 1
    },
    { kind: "delay", ms: 255 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "blinkIfValid() completed and returned to loop()" },
    { kind: "delay", ms: 1000 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "If value is below 0, return 0 immediately." },
    { line: 8, explanation: "If value is above 255, return 255 immediately." },
    { line: 10, explanation: "If value is valid, return the original value." },
    { line: 14, explanation: "In a void function, return exits the function without a value." },
    { line: 19, explanation: "LED turns ON only when level is not 0." },
    { line: 20, explanation: "Delay uses the sanitized level value in milliseconds." },
    { line: 21, explanation: "LED turns OFF after the delay." },
    { line: 32, explanation: "Returned value from normalizeLevel is stored in safeLevel." },
    { line: 33, explanation: "Call blinkIfValid, then return to loop after it finishes." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
