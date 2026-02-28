import type { ProgramExample } from "@/lib/simulator/types";

export const usingMultiplicationOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l32-using-multiplication-operator",
  name: "Using * Multiplication Operator (Lesson 32)",
  category: "Operators",
  description:
    "Practice multiplication with int/float values and observe scaled timing outputs.",
  code: `int ledPin = 2;
int baseDelay = 200;
int multiplier = 3;
int blinkDelay = 0;
int cycleCount = 4;
int totalBlinkTime = 0;
float voltage = 1.1;
float gain = 2.5;
float amplifiedVoltage = 0.0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  blinkDelay = baseDelay * multiplier;
  amplifiedVoltage = voltage * gain;
  totalBlinkTime = blinkDelay * cycleCount;

  digitalWrite(ledPin, HIGH);
  delay(blinkDelay);
  digitalWrite(ledPin, LOW);
  delay(blinkDelay);

  Serial.print("blinkDelay = ");
  Serial.println(blinkDelay);
  Serial.print("amplifiedVoltage = ");
  Serial.println(amplifiedVoltage);
  Serial.print("totalBlinkTime = ");
  Serial.println(totalBlinkTime);
}`,
  instructions: [
    { kind: "setVariable", variable: "baseDelay", value: 200 },
    { kind: "setVariable", variable: "multiplier", value: 3 },
    { kind: "setVariable", variable: "blinkDelay", value: 0 },
    { kind: "setVariable", variable: "cycleCount", value: 4 },
    { kind: "setVariable", variable: "totalBlinkTime", value: 0 },
    { kind: "setVariable", variable: "voltage", value: 1.1 },
    { kind: "setVariable", variable: "gain", value: 2.5 },
    { kind: "setVariable", variable: "amplifiedVoltage", value: 0.0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "blinkDelay", value: 600 },
    { kind: "setVariable", variable: "amplifiedVoltage", value: 2.75 },
    { kind: "setVariable", variable: "totalBlinkTime", value: 2400 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 600 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 600 },
    { kind: "serialPrint", message: "blinkDelay = 600" },
    { kind: "serialPrint", message: "amplifiedVoltage = 2.75" },
    { kind: "serialPrint", message: "totalBlinkTime = 2400" }
  ],
  stepAnnotations: [
    { line: 3, explanation: "Set base delay used in multiplication." },
    { line: 4, explanation: "Set multiplier factor." },
    { line: 17, explanation: "Compute blinkDelay = baseDelay * multiplier (600)." },
    { line: 18, explanation: "Compute amplifiedVoltage = voltage * gain." },
    { line: 19, explanation: "Compute totalBlinkTime = blinkDelay * cycleCount." },
    { line: 21, explanation: "Turn LED ON with multiplied delay timing." },
    { line: 22, explanation: "Delay for 600 ms." },
    { line: 23, explanation: "Turn LED OFF." },
    { line: 24, explanation: "Delay for 600 ms again." },
    { line: 27, explanation: "Print amplifiedVoltage to verify float multiplication." },
    { line: 29, explanation: "Print totalBlinkTime result." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
