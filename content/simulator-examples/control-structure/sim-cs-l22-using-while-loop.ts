import type { ProgramExample } from "@/lib/simulator/types";

export const usingWhileLoopSimulatorExample: ProgramExample = {
  id: "sim-cs-l22-using-while-loop",
  name: "Using while Loop (Lesson 22)",
  category: "Control Structure",
  description:
    "Practice condition-based repetition with while loop flow, counter updates, and LED blink output.",
  code: `const int ledPin = 2;
int blinkCount = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  blinkCount = 0;

  while (blinkCount < 5) {
    digitalWrite(ledPin, HIGH);
    Serial.print("while cycle: ");
    Serial.println(blinkCount);
    delay(300);

    digitalWrite(ledPin, LOW);
    delay(300);

    blinkCount = blinkCount + 1;
  }

  Serial.println("while loop finished");
  delay(1000);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "blinkCount", value: 0 },
    { kind: "serialPrint", message: "while check: blinkCount={{blinkCount}} (<5 true)" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "while cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 1 },
    { kind: "serialPrint", message: "while update: blinkCount={{blinkCount}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "while cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 2 },
    { kind: "serialPrint", message: "while update: blinkCount={{blinkCount}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "while cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 3 },
    { kind: "serialPrint", message: "while update: blinkCount={{blinkCount}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "while cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 4 },
    { kind: "serialPrint", message: "while update: blinkCount={{blinkCount}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "while cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 5 },
    { kind: "serialPrint", message: "while check: blinkCount={{blinkCount}} (<5 false, exit)" },
    { kind: "serialPrint", message: "while loop finished" },
    { kind: "delay", ms: 1000 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Set LED pin as OUTPUT for ON/OFF control during loop cycles." },
    { line: 6, explanation: "Start Serial messages so loop state is easy to track." },
    { line: 10, explanation: "Reset blinkCount to 0 at loop() start." },
    { line: 12, explanation: "while checks condition first: run only when blinkCount is below 5." },
    { line: 13, explanation: "Inside loop body, LED turns ON to show active cycle start." },
    { line: 14, explanation: "Serial logs current blinkCount for each while iteration." },
    { line: 15, explanation: "Delay keeps ON phase visible." },
    { line: 17, explanation: "LED turns OFF before finishing this iteration." },
    { line: 20, explanation: "blinkCount increases by 1 so condition can eventually become false." },
    { line: 12, explanation: "Condition is checked again after update for the next cycle." },
    { line: 23, explanation: "When blinkCount reaches 5, condition fails and while loop exits." },
    { line: 24, explanation: "Print completion message, then pause before loop() repeats forever." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
