import type { ProgramExample } from "@/lib/simulator/types";

export const arraysInArduinoSimulatorExample: ProgramExample = {
  id: "sim-vc-l12-arrays-in-arduino",
  name: "Arrays in Arduino (Lesson 12)",
  category: "Variables & Constants",
  description:
    "Practice arrays for LED pins and delay values using indexing and array element updates.",
  code: `int ledPins[3] = {2, 4, 5};
int delaysMs[3] = {200, 400, 600};
int activeIndex = 1;

void setup() {
  Serial.begin(115200);

  pinMode(ledPins[0], OUTPUT);
  pinMode(ledPins[1], OUTPUT);
  pinMode(ledPins[2], OUTPUT);

  delaysMs[1] = 500;  // modify one array value
  Serial.println("Arrays ready");
}

void loop() {
  digitalWrite(ledPins[activeIndex], HIGH);
  delay(delaysMs[activeIndex]);
  digitalWrite(ledPins[activeIndex], LOW);
  delay(delaysMs[activeIndex]);
}`,
  instructions: [
    { kind: "setVariable", variable: "ledPins[0]", value: 2 },
    { kind: "setVariable", variable: "ledPins[1]", value: 4 },
    { kind: "setVariable", variable: "ledPins[2]", value: 5 },
    { kind: "setVariable", variable: "delaysMs[0]", value: 200 },
    { kind: "setVariable", variable: "delaysMs[1]", value: 400 },
    { kind: "setVariable", variable: "delaysMs[2]", value: 600 },
    { kind: "setVariable", variable: "activeIndex", value: 1 },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "pinMode", pin: 4, mode: "OUTPUT" },
    { kind: "pinMode", pin: 5, mode: "OUTPUT" },
    { kind: "setVariable", variable: "delaysMs[1]", value: 500 },
    { kind: "serialPrint", message: "Arrays ready" },
    { kind: "digitalWrite", pin: 4, value: 1 },
    { kind: "delay", ms: 500 },
    { kind: "digitalWrite", pin: 4, value: 0 },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create the ledPins array and store pin values at indexes 0, 1, and 2." },
    { line: 1, explanation: "Store ledPins[1] = 4 in the second array position." },
    { line: 1, explanation: "Store ledPins[2] = 5 in the third array position." },
    { line: 2, explanation: "Create the delaysMs array and store the first delay value (200)." },
    { line: 2, explanation: "Store delaysMs[1] = 400 in the second delay slot." },
    { line: 2, explanation: "Store delaysMs[2] = 600 in the third delay slot." },
    { line: 3, explanation: "Set activeIndex = 1 so the code uses the second array element." },
    { line: 6, explanation: "Start Serial communication for debugging output." },
    { line: 8, explanation: "Configure the pin from ledPins[0] (GPIO 2) as OUTPUT." },
    { line: 9, explanation: "Configure the pin from ledPins[1] (GPIO 4) as OUTPUT." },
    { line: 10, explanation: "Configure the pin from ledPins[2] (GPIO 5) as OUTPUT." },
    { line: 12, explanation: "Modify one array value: delaysMs[1] changes from 400 to 500." },
    { line: 13, explanation: "Print a message after arrays are initialized and updated." },
    { line: 17, explanation: "Use activeIndex to turn ON ledPins[1] (GPIO 4)." },
    { line: 18, explanation: "Use activeIndex to read delaysMs[1] (500 ms) for the delay." },
    { line: 19, explanation: "Turn OFF the same indexed LED pin (GPIO 4)." },
    { line: 20, explanation: "Delay again using the same indexed delay value." }
  ],
  hardware: {
    leds: [
      { pin: 2, label: "LED 0", color: "#2563EB" },
      { pin: 4, label: "LED 1", color: "#F59E0B" },
      { pin: 5, label: "LED 2", color: "#16A34A" }
    ]
  }
};
