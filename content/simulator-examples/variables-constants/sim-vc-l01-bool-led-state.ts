import type { ProgramExample } from "@/lib/simulator/types";

export const boolLedStateSimulatorExample: ProgramExample = {
  id: "sim-vc-l01-bool-led-state",
  name: "Bool LED State (Lesson 1)",
  category: "Variables & Constants",
  description:
    "Use a bool variable to control whether an LED starts ON or OFF.",
  code: `bool ledState = true;

void setup() {
  pinMode(2, OUTPUT);
  digitalWrite(2, ledState);
}`,
  instructions: [
    { kind: "setVariable", variable: "ledState", value: true },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "ledState = {{ledState}} (LED ON)" }
  ],
  stepAnnotations: [
    {
      line: 1,
      explanation: "Create a bool variable named ledState and set it to true."
    },
    {
      line: 4,
      explanation: "Configure GPIO 2 as an output so the ESP32 can control the LED."
    },
    {
      line: 5,
      explanation: "Write ledState to pin 2. Because ledState is true, the LED turns ON."
    },
    {
      line: 5,
      explanation:
        "The simulator logs the result so you can connect the bool value to LED behavior."
    }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
