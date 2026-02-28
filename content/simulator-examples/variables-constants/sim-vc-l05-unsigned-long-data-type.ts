import type { ProgramExample } from "@/lib/simulator/types";

export const unsignedLongDataTypeSimulatorExample: ProgramExample = {
  id: "sim-vc-l05-unsigned-long-data-type",
  name: "unsigned long Data Type (Lesson 5)",
  category: "Variables & Constants",
  description:
    "Explore unsigned long millis()-style timing and a long-running blink counter.",
  code: `unsigned long lastBlinkTime = 0;
unsigned long blinkInterval = 1000;
unsigned long blinkCount = 0;

void setup() {
  pinMode(2, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned long currentTime = millis();

  if (currentTime - lastBlinkTime >= blinkInterval) {
    digitalWrite(2, HIGH);
    delay(100);
    digitalWrite(2, LOW);

    blinkCount = blinkCount + 1;
    lastBlinkTime = currentTime;
    Serial.println("Blink cycle complete");
  }
}`,
  instructions: [
    { kind: "setVariable", variable: "lastBlinkTime", value: 0 },
    { kind: "setVariable", variable: "blinkInterval", value: 1000 },
    { kind: "setVariable", variable: "blinkCount", value: 0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "currentTime", value: 500 },
    { kind: "delay", ms: 500 },
    { kind: "setVariable", variable: "currentTime", value: 1000 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 100 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "setVariable", variable: "blinkCount", value: 1 },
    { kind: "setVariable", variable: "lastBlinkTime", value: 1000 },
    { kind: "serialPrint", message: "Blink cycle complete" }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create unsigned long lastBlinkTime and start at 0." },
    { line: 2, explanation: "Create unsigned long blinkInterval and set it to 1000 ms." },
    { line: 3, explanation: "Create unsigned long blinkCount and start the counter at 0." },
    { line: 6, explanation: "Set GPIO 2 as an output for the LED." },
    { line: 7, explanation: "Start Serial communication for debugging messages." },
    { line: 11, explanation: "Read millis() and simulate currentTime = 500 ms." },
    { line: 13, explanation: "Still waiting because the interval has not been reached yet." },
    { line: 11, explanation: "Read millis() again and simulate currentTime = 1000 ms." },
    { line: 14, explanation: "Interval reached, turn the LED ON." },
    { line: 15, explanation: "Keep the LED ON briefly so the blink is visible." },
    { line: 16, explanation: "Turn the LED OFF to complete the blink." },
    { line: 18, explanation: "Increase blinkCount after one full timed blink." },
    { line: 19, explanation: "Save currentTime as the new lastBlinkTime reference." },
    { line: 20, explanation: "Print a Serial message for the completed blink cycle." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
