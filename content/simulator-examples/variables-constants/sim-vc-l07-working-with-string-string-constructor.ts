import type { ProgramExample } from "@/lib/simulator/types";

export const stringAndStringConstructorSimulatorExample: ProgramExample = {
  id: "sim-vc-l07-working-with-string-string-constructor",
  name: "String and String() (Lesson 7)",
  category: "Variables & Constants",
  description:
    "Practice creating String variables, converting numbers with String(), and printing readable Serial messages.",
  code: `String boardName = "ESP32";
String statusText = String("Ready");
int blinkCount = 3;

void setup() {
  Serial.begin(115200);

  String message = String("Board: ") + boardName;
  String countText = String("Blink count = ") + String(blinkCount);

  Serial.println(message);
  Serial.println(statusText);
  Serial.println(countText);
}

void loop() {
  // Lesson focus is text creation in setup()
}`,
  instructions: [
    { kind: "setVariable", variable: "boardName", value: "ESP32" },
    { kind: "setVariable", variable: "statusText", value: "Ready" },
    { kind: "setVariable", variable: "blinkCount", value: 3 },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "message", value: "Board: ESP32" },
    { kind: "setVariable", variable: "countText", value: "Blink count = 3" },
    { kind: "serialPrint", message: "Board: ESP32" },
    { kind: "serialPrint", message: "Ready" },
    { kind: "serialPrint", message: "Blink count = 3" }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create a String variable boardName with the text ESP32." },
    { line: 2, explanation: "Create statusText using the String() constructor." },
    { line: 3, explanation: "Create blinkCount as a number value (int)." },
    { line: 6, explanation: "Start Serial communication to print text messages." },
    { line: 8, explanation: "Build a new String message by concatenating text and boardName." },
    { line: 9, explanation: "Convert blinkCount to text using String(blinkCount) and build countText." },
    { line: 11, explanation: "Print the message String to the Serial Monitor." },
    { line: 12, explanation: "Print the statusText String." },
    { line: 13, explanation: "Print the countText String." }
  ],
  hardware: {
    leds: []
  }
};
