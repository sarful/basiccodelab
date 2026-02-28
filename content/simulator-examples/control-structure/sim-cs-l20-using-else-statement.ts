import type { ProgramExample } from "@/lib/simulator/types";

export const usingElseStatementSimulatorExample: ProgramExample = {
  id: "sim-cs-l20-using-else-statement",
  name: "Using else Statement (Lesson 20)",
  category: "Control Structure",
  description:
    "Practice if-else branching using INPUT_PULLUP button input and LED control.",
  code: `const int buttonPin = 0;
const int ledPin = 2;
int buttonState = HIGH;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(buttonPin);

  if (buttonState == LOW) {
    digitalWrite(ledPin, HIGH);
    Serial.println("Button pressed -> LED ON");
  } else {
    digitalWrite(ledPin, LOW);
    Serial.println("Button released -> LED OFF");
  }

  delay(100);
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "readButton", variable: "buttonState", activeLow: true },
    { kind: "serialPrint", message: "buttonState = {{buttonState}}" },
    {
      kind: "digitalWriteIfVarEquals",
      pin: 2,
      variable: "buttonState",
      equals: 0,
      thenValue: 1,
      elseValue: 0
    },
    {
      kind: "serialPrintIfVarEquals",
      variable: "buttonState",
      equals: 0,
      thenMessage: "if branch (LOW): LED ON",
      elseMessage: "else branch (HIGH): LED OFF"
    },
    { kind: "delay", ms: 100 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Set button pin as INPUT_PULLUP for stable reads (LOW when pressed)." },
    { line: 7, explanation: "Set LED pin as OUTPUT so the program can control it." },
    { line: 8, explanation: "Start Serial output to observe which branch runs." },
    { line: 12, explanation: "Read the current button state into buttonState." },
    { line: 14, explanation: "if checks for LOW (pressed). If true, this branch runs." },
    { line: 15, explanation: "Turn LED ON in the if branch." },
    { line: 16, explanation: "Print an ON message for branch verification." },
    { line: 17, explanation: "else runs only when if condition is false (button HIGH)." },
    { line: 18, explanation: "Turn LED OFF in the else branch." },
    { line: 19, explanation: "Print an OFF message for branch verification." },
    { line: 22, explanation: "Delay 100 ms, then loop() repeats forever." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Push Button"
  }
};
