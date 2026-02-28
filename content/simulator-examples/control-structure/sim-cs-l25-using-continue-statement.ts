import type { ProgramExample } from "@/lib/simulator/types";

export const usingContinueStatementSimulatorExample: ProgramExample = {
  id: "sim-cs-l25-using-continue-statement",
  name: "Using continue Statement (Lesson 25)",
  category: "Control Structure",
  description:
    "Practice skipping selected loop iterations with continue while the loop keeps running.",
  code: `const int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  for (int i = 0; i < 8; i++) {
    if (i == 3 || i == 6) {
      Serial.println("Skipping cycle");
      continue;
    }

    digitalWrite(ledPin, HIGH);
    delay(200);
    digitalWrite(ledPin, LOW);
    delay(200);

    Serial.println("Ran cycle");
  }

  delay(1000);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "i", value: 0 },
    { kind: "serialPrint", message: "for cycle i={{i}} (run)" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "Ran cycle {{i}}" },
    { kind: "setVariable", variable: "i", value: 1 },
    { kind: "serialPrint", message: "for cycle i={{i}} (run)" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "Ran cycle {{i}}" },
    { kind: "setVariable", variable: "i", value: 2 },
    { kind: "serialPrint", message: "for cycle i={{i}} (run)" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "Ran cycle {{i}}" },
    { kind: "setVariable", variable: "i", value: 3 },
    { kind: "serialPrint", message: "Skipping cycle {{i}} with continue" },
    { kind: "setVariable", variable: "i", value: 4 },
    { kind: "serialPrint", message: "for cycle i={{i}} (run)" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "Ran cycle {{i}}" },
    { kind: "setVariable", variable: "i", value: 5 },
    { kind: "serialPrint", message: "for cycle i={{i}} (run)" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "Ran cycle {{i}}" },
    { kind: "setVariable", variable: "i", value: 6 },
    { kind: "serialPrint", message: "Skipping cycle {{i}} with continue" },
    { kind: "setVariable", variable: "i", value: 7 },
    { kind: "serialPrint", message: "for cycle i={{i}} (run)" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "Ran cycle {{i}}" },
    { kind: "serialPrint", message: "for loop finished" },
    { kind: "delay", ms: 1000 }
  ],
  stepAnnotations: [
    { line: 4, explanation: "Configure LED pin for output control." },
    { line: 5, explanation: "Start Serial for cycle-by-cycle feedback." },
    { line: 9, explanation: "for loop iterates from i=0 up to i<8." },
    { line: 10, explanation: "If i is 3 or 6, continue skips the blink code." },
    { line: 12, explanation: "Skipped cycles jump directly to next iteration." },
    { line: 15, explanation: "Non-skipped cycles run LED ON/OFF and delays." },
    { line: 21, explanation: "Serial confirms whether cycle was skipped or executed." },
    { line: 24, explanation: "After all iterations, delay runs before loop() repeats." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
