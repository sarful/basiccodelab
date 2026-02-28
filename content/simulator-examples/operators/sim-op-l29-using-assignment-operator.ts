import type { ProgramExample } from "@/lib/simulator/types";

export const usingAssignmentOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l29-using-assignment-operator",
  name: "Using = Assignment Operator (Lesson 29)",
  category: "Operators",
  description:
    "Practice variable assignment, value updates, and assignment with expressions.",
  code: `int blinkDelay = 500;
int blinkCount = 0;
int totalDelay = 0;

void setup() {
  pinMode(2, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(2, HIGH);
  delay(blinkDelay);
  digitalWrite(2, LOW);
  delay(blinkDelay);

  blinkCount = blinkCount + 1;
  totalDelay = blinkCount * blinkDelay;

  Serial.print("Count = ");
  Serial.println(blinkCount);
  Serial.print("Total delay = ");
  Serial.println(totalDelay);
}`,
  instructions: [
    { kind: "setVariable", variable: "blinkDelay", value: 500 },
    { kind: "setVariable", variable: "blinkCount", value: 0 },
    { kind: "setVariable", variable: "totalDelay", value: 0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 500 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 500 },
    { kind: "setVariable", variable: "blinkCount", value: 1 },
    { kind: "setVariable", variable: "totalDelay", value: 500 },
    { kind: "serialPrint", message: "Count = 1" },
    { kind: "serialPrint", message: "Total delay = 500" },
    { kind: "setVariable", variable: "blinkCount", value: 2 },
    { kind: "setVariable", variable: "totalDelay", value: 1000 },
    { kind: "serialPrint", message: "Count = 2" },
    { kind: "serialPrint", message: "Total delay = 1000" }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Assign 500 to blinkDelay." },
    { line: 2, explanation: "Assign initial value 0 to blinkCount." },
    { line: 3, explanation: "Assign initial value 0 to totalDelay." },
    { line: 6, explanation: "Configure LED pin as OUTPUT." },
    { line: 11, explanation: "Turn LED ON." },
    { line: 12, explanation: "Delay uses assigned blinkDelay value." },
    { line: 16, explanation: "Update blinkCount using assignment expression." },
    { line: 17, explanation: "Assign multiplication result to totalDelay." },
    { line: 20, explanation: "Print updated blinkCount." },
    { line: 22, explanation: "Print updated totalDelay." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
