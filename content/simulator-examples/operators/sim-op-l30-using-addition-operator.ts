import type { ProgramExample } from "@/lib/simulator/types";

export const usingAdditionOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l30-using-addition-operator",
  name: "Using + Addition Operator (Lesson 30)",
  category: "Operators",
  description:
    "Practice + with integers and floats, then track accumulated timing with +=.",
  code: `int ledPin = 2;
int baseDelay = 300;
int extraDelay = 200;
int blinkDelay = 0;
float voltageA = 1.5;
float voltageB = 1.8;
float totalVoltage = 0.0;
long totalMs = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  blinkDelay = baseDelay + extraDelay;
  totalVoltage = voltageA + voltageB;

  digitalWrite(ledPin, HIGH);
  delay(blinkDelay);
  digitalWrite(ledPin, LOW);
  delay(blinkDelay);

  totalMs += blinkDelay;

  Serial.print("blinkDelay = ");
  Serial.println(blinkDelay);
  Serial.print("totalVoltage = ");
  Serial.println(totalVoltage);
  Serial.print("totalMs = ");
  Serial.println(totalMs);
}`,
  instructions: [
    { kind: "setVariable", variable: "baseDelay", value: 300 },
    { kind: "setVariable", variable: "extraDelay", value: 200 },
    { kind: "setVariable", variable: "blinkDelay", value: 0 },
    { kind: "setVariable", variable: "voltageA", value: 1.5 },
    { kind: "setVariable", variable: "voltageB", value: 1.8 },
    { kind: "setVariable", variable: "totalVoltage", value: 0.0 },
    { kind: "setVariable", variable: "totalMs", value: 0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "blinkDelay", value: 500 },
    { kind: "setVariable", variable: "totalVoltage", value: 3.3 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 500 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 500 },
    { kind: "setVariable", variable: "totalMs", value: 500 },
    { kind: "serialPrint", message: "blinkDelay = 500" },
    { kind: "serialPrint", message: "totalVoltage = 3.3" },
    { kind: "serialPrint", message: "totalMs = 500" },
    { kind: "setVariable", variable: "totalMs", value: 1000 },
    { kind: "serialPrint", message: "totalMs = 1000" }
  ],
  stepAnnotations: [
    { line: 3, explanation: "Set first integer value used in addition (baseDelay)." },
    { line: 4, explanation: "Set second integer value (extraDelay)." },
    { line: 16, explanation: "Compute blinkDelay = baseDelay + extraDelay." },
    { line: 17, explanation: "Compute totalVoltage = voltageA + voltageB." },
    { line: 19, explanation: "Turn LED ON so timing math affects visible hardware behavior." },
    { line: 20, explanation: "Delay using computed blinkDelay value (500 ms)." },
    { line: 21, explanation: "Turn LED OFF." },
    { line: 22, explanation: "Wait the same computed delay again." },
    { line: 24, explanation: "Update running total with += (totalMs grows each loop)." },
    { line: 27, explanation: "Print totalVoltage to verify float addition result." },
    { line: 29, explanation: "Print totalMs to observe accumulation over time." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
