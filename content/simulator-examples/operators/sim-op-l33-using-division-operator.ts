import type { ProgramExample } from "@/lib/simulator/types";

export const usingDivisionOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l33-using-division-operator",
  name: "Using / Division Operator (Lesson 33)",
  category: "Operators",
  description:
    "Practice integer and float division, then compare results in Serial output.",
  code: `int ledPin = 2;
int totalMs = 1200;
int cycles = 4;
int delayPerCycleInt = 0;
int intDivision = 0;
float voltageSum = 3.3;
float parts = 2.0;
float floatDivisionA = 0.0;
float floatDivisionB = 0.0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  delayPerCycleInt = totalMs / cycles;
  intDivision = 5 / 2;
  floatDivisionA = 5.0 / 2.0;
  floatDivisionB = voltageSum / parts;

  digitalWrite(ledPin, HIGH);
  delay(delayPerCycleInt);
  digitalWrite(ledPin, LOW);
  delay(delayPerCycleInt);

  Serial.print("delayPerCycleInt = ");
  Serial.println(delayPerCycleInt);
  Serial.print("intDivision (5/2) = ");
  Serial.println(intDivision);
  Serial.print("floatDivisionA (5.0/2.0) = ");
  Serial.println(floatDivisionA);
  Serial.print("floatDivisionB = ");
  Serial.println(floatDivisionB);
}`,
  instructions: [
    { kind: "setVariable", variable: "totalMs", value: 1200 },
    { kind: "setVariable", variable: "cycles", value: 4 },
    { kind: "setVariable", variable: "delayPerCycleInt", value: 0 },
    { kind: "setVariable", variable: "intDivision", value: 0 },
    { kind: "setVariable", variable: "voltageSum", value: 3.3 },
    { kind: "setVariable", variable: "parts", value: 2.0 },
    { kind: "setVariable", variable: "floatDivisionA", value: 0.0 },
    { kind: "setVariable", variable: "floatDivisionB", value: 0.0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "delayPerCycleInt", value: 300 },
    { kind: "setVariable", variable: "intDivision", value: 2 },
    { kind: "setVariable", variable: "floatDivisionA", value: 2.5 },
    { kind: "setVariable", variable: "floatDivisionB", value: 1.65 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "serialPrint", message: "delayPerCycleInt = 300" },
    { kind: "serialPrint", message: "intDivision (5/2) = 2" },
    { kind: "serialPrint", message: "floatDivisionA (5.0/2.0) = 2.5" },
    { kind: "serialPrint", message: "floatDivisionB = 1.65" }
  ],
  stepAnnotations: [
    { line: 17, explanation: "Compute integer division totalMs / cycles (1200/4 = 300)." },
    { line: 18, explanation: "Compute integer division 5/2, fractional part is truncated to 2." },
    { line: 19, explanation: "Compute float division 5.0/2.0, result is 2.5." },
    { line: 20, explanation: "Divide float values: 3.3/2.0 = 1.65." },
    { line: 22, explanation: "Turn LED ON." },
    { line: 23, explanation: "Delay for computed integer value (300 ms)." },
    { line: 24, explanation: "Turn LED OFF." },
    { line: 25, explanation: "Delay again for 300 ms." },
    { line: 28, explanation: "Print integer division result." },
    { line: 30, explanation: "Print float division result." },
    { line: 32, explanation: "Print voltage-based division result." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
