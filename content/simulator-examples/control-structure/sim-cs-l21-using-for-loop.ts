import type { ProgramExample } from "@/lib/simulator/types";

export const usingForLoopSimulatorExample: ProgramExample = {
  id: "sim-cs-l21-using-for-loop",
  name: "Using for Loop (Lesson 21)",
  category: "Control Structure",
  description:
    "Practice fixed-count repetition with for loop flow, LED blinking, and Serial loop index output.",
  code: `const int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  for (int i = 0; i < 5; i++) {
    digitalWrite(ledPin, HIGH);
    Serial.println("for cycle start");
    delay(300);

    digitalWrite(ledPin, LOW);
    Serial.println("for cycle end");
    delay(300);
  }

  Serial.println("for loop finished");
  delay(1000);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "i", value: 0 },
    { kind: "serialPrint", message: "for: init i=0, condition i<5" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "for cycle start (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "for cycle end (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "i", value: 1 },
    { kind: "serialPrint", message: "for: i++ => {{i}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "for cycle start (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "for cycle end (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "i", value: 2 },
    { kind: "serialPrint", message: "for: i++ => {{i}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "for cycle start (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "for cycle end (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "i", value: 3 },
    { kind: "serialPrint", message: "for: i++ => {{i}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "for cycle start (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "for cycle end (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "i", value: 4 },
    { kind: "serialPrint", message: "for: i++ => {{i}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "for cycle start (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "for cycle end (i={{i}})" },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "i", value: 5 },
    { kind: "serialPrint", message: "for: i++ => {{i}} (condition false, exit)" },
    { kind: "serialPrint", message: "for loop finished" },
    { kind: "delay", ms: 1000 }
  ],
  stepAnnotations: [
    { line: 4, explanation: "Set LED pin as OUTPUT so loop actions can control LED state." },
    { line: 5, explanation: "Start Serial Monitor output for loop flow visibility." },
    { line: 9, explanation: "for loop begins with initialization: int i = 0." },
    { line: 9, explanation: "Condition i < 5 is checked before each cycle." },
    { line: 10, explanation: "Inside loop body: LED turns ON at cycle start." },
    { line: 11, explanation: "Serial logs the current cycle context." },
    { line: 12, explanation: "Delay holds LED ON state so each cycle is visible." },
    { line: 14, explanation: "LED turns OFF before cycle ends." },
    { line: 16, explanation: "Another delay completes this loop iteration timing." },
    { line: 9, explanation: "Update i++ runs after each cycle, then condition is checked again." },
    { line: 19, explanation: "After i reaches 5, condition fails and for loop exits." },
    { line: 20, explanation: "Delay after loop gives a visible gap before loop() repeats infinitely." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
