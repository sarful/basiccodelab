import type { ProgramExample } from "@/lib/simulator/types";

export const usingPrintClassArduinoSimulatorExample: ProgramExample = {
  id: "sim-sc-l74-using-print-class-arduino",
  name: "Print Class (Lesson 74)",
  category: "Serial Communication",
  description:
    "Practice Serial.print() and Serial.println() formatting with labels, values, and readable line structure.",
  code: `const int LED_PIN = 2;
int counter = 0;
float voltage = 3.27;
bool ledState = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  ledState = !ledState;
  digitalWrite(LED_PIN, ledState ? HIGH : LOW);

  Serial.print("Counter: ");
  Serial.print(counter);
  Serial.print(" | Voltage: ");
  Serial.print(voltage, 2);
  Serial.print(" V | LED: ");
  Serial.println(ledState ? "ON" : "OFF");

  counter++;
  voltage = voltage + 0.01;
  delay(500);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "counter", value: 0 },
    { kind: "setVariable", variable: "voltage", value: 3.27 },
    { kind: "setVariable", variable: "ledState", value: true },
    { kind: "digitalWrite", pin: 2, value: 1 },
    {
      kind: "serialPrint",
      message: "Counter: 0 | Voltage: 3.27 V | LED: ON"
    },
    { kind: "setVariable", variable: "counter", value: 1 },
    { kind: "setVariable", variable: "voltage", value: 3.28 },
    { kind: "delay", ms: 500 },
    { kind: "setVariable", variable: "ledState", value: false },
    { kind: "digitalWrite", pin: 2, value: 0 },
    {
      kind: "serialPrint",
      message: "Counter: 1 | Voltage: 3.28 V | LED: OFF"
    },
    { kind: "setVariable", variable: "counter", value: 2 },
    { kind: "setVariable", variable: "voltage", value: 3.29 },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 7, explanation: "Configure LED pin as OUTPUT for visible ON/OFF state changes." },
    { line: 8, explanation: "Start Serial at 115200 so print output appears in Serial Monitor." },
    { line: 12, explanation: "Toggle ledState each loop so output and LED state alternate every cycle." },
    { line: 13, explanation: "Write LED state to pin 2 so hardware visualization matches ledState." },
    { line: 15, explanation: "print() starts the line with a clear text label: Counter." },
    { line: 16, explanation: "print(counter) appends the integer value on the same line." },
    { line: 17, explanation: "Add separator text so each value group is easy to read." },
    { line: 18, explanation: "print(voltage, 2) shows voltage with two decimal places." },
    { line: 19, explanation: "Add unit and next label before final LED status value." },
    { line: 20, explanation: "println() prints LED status and moves to a new line." },
    { line: 22, explanation: "Increase counter so each new line shows progress." },
    { line: 23, explanation: "Update voltage slightly so learners can observe decimal value changes." },
    { line: 24, explanation: "Wait 500 ms so each printed line and LED change is visible." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
