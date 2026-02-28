import type { ProgramExample } from "@/lib/simulator/types";

export const usingBreakStatementSimulatorExample: ProgramExample = {
  id: "sim-cs-l24-using-break-statement",
  name: "Using break Statement (Lesson 24)",
  category: "Control Structure",
  description:
    "Practice early loop exit using break when a stop condition is reached.",
  code: `const int ledPin = 2;
int count = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  for (int i = 0; i < 10; i++) {
    digitalWrite(ledPin, HIGH);
    delay(200);
    digitalWrite(ledPin, LOW);
    delay(200);

    count = count + 1;
    Serial.println("count = " + String(count));

    if (count == 5) {
      Serial.println("break reached at count 5");
      break;
    }
  }

  delay(1000);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "count", value: 0 },
    { kind: "serialPrint", message: "for loop started (max 10 cycles)" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "setVariable", variable: "count", value: 1 },
    { kind: "serialPrint", message: "count = {{count}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "setVariable", variable: "count", value: 2 },
    { kind: "serialPrint", message: "count = {{count}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "setVariable", variable: "count", value: 3 },
    { kind: "serialPrint", message: "count = {{count}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "setVariable", variable: "count", value: 4 },
    { kind: "serialPrint", message: "count = {{count}}" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "setVariable", variable: "count", value: 5 },
    { kind: "serialPrint", message: "count = {{count}}" },
    { kind: "serialPrint", message: "break reached at count 5" },
    { kind: "serialPrint", message: "loop exited early before i reached 10" },
    { kind: "delay", ms: 1000 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Configure LED pin as output for visible loop activity." },
    { line: 6, explanation: "Start Serial to observe count values and break event." },
    { line: 10, explanation: "for loop can run up to 10 cycles unless break stops it early." },
    { line: 11, explanation: "Blink LED ON for this iteration." },
    { line: 13, explanation: "Blink LED OFF to complete one loop cycle." },
    { line: 16, explanation: "Increase count and print it to Serial." },
    { line: 19, explanation: "When count equals 5, break condition becomes true." },
    { line: 21, explanation: "break exits the current for loop immediately." },
    { line: 25, explanation: "Code after the loop runs once break has exited loop early." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
