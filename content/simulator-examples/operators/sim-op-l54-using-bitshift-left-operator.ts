import type { ProgramExample } from "@/lib/simulator/types";

export const usingBitshiftLeftOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l54-using-bitshift-left-operator",
  name: "Using << Bitshift Left Operator (Lesson 54)",
  category: "Operators",
  description:
    "Practice left-shift bit movement, compare with power-of-two scaling, and inspect binary output in Serial.",
  code: `const int LED_PIN = 2;
byte ledMask = 0b00000001;
byte statusFlags = 0;
int stepIndex = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int shiftedValue = 1 << stepIndex;
  int multipliedValue = 1 * (1 << stepIndex);

  statusFlags = statusFlags | shiftedValue;

  if (shiftedValue & ledMask) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("stepIndex=");
  Serial.print(stepIndex);
  Serial.print(", shiftedValue(bin)=");
  Serial.print(shiftedValue, BIN);
  Serial.print(", multipliedValue=");
  Serial.print(multipliedValue);
  Serial.print(", statusFlags=");
  Serial.println(statusFlags, BIN);

  delay(500);

  stepIndex = stepIndex + 1;
  if (stepIndex > 3) {
    stepIndex = 0;
    statusFlags = 0;
  }
}`,
  instructions: [
    { kind: "setVariable", variable: "stepIndex", value: 0 },
    { kind: "setVariable", variable: "shiftedValue", value: 1 },
    { kind: "setVariable", variable: "multipliedValue", value: 1 },
    { kind: "setVariable", variable: "statusFlags", value: 1 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "stepIndex=0, shiftedValue(bin)=1, multipliedValue=1, statusFlags=1" },
    { kind: "delay", ms: 500 },
    { kind: "setVariable", variable: "stepIndex", value: 1 },
    { kind: "setVariable", variable: "shiftedValue", value: 2 },
    { kind: "setVariable", variable: "multipliedValue", value: 2 },
    { kind: "setVariable", variable: "statusFlags", value: 3 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "stepIndex=1, shiftedValue(bin)=10, multipliedValue=2, statusFlags=11" },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Left shift moves bit 1 by stepIndex positions to create powers of two." },
    { line: 13, explanation: "This value matches multiply-by-2 pattern for the same step." },
    { line: 15, explanation: "Bitwise OR accumulates shifted bits into statusFlags." },
    { line: 17, explanation: "LED turns ON only when shifted bit overlaps with mask bit 0." },
    { line: 24, explanation: "Serial output shows bit movement and accumulated flags in binary." },
    { line: 32, explanation: "stepIndex increments so the next loop shifts one position further." },
    { line: 34, explanation: "Reset keeps the demo repeating through a safe bit range." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
