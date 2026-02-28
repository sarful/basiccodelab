import type { ProgramExample } from "@/lib/simulator/types";

export const usingIfStatementSimulatorExample: ProgramExample = {
  id: "sim-cs-l19-using-if-statement",
  name: "Using if Statement (Lesson 19)",
  category: "Control Structure",
  description:
    "Practice if-else decision flow with INPUT_PULLUP button logic and LED output behavior.",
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
    Serial.println("if branch: LED ON");
  } else {
    digitalWrite(ledPin, LOW);
    Serial.println("else branch: LED OFF");
  }

  delay(100);
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "readButton", variable: "buttonState", activeLow: true },
    { kind: "serialPrint", message: "buttonPin read: {{buttonState}}" },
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
      thenMessage: "if branch executed (LOW): LED ON",
      elseMessage: "else branch executed (HIGH): LED OFF"
    },
    { kind: "delay", ms: 100 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Set buttonPin to INPUT_PULLUP so the button reads LOW when pressed." },
    { line: 7, explanation: "Set ledPin as OUTPUT so the board can control LED state." },
    { line: 8, explanation: "Start Serial output for branch-by-branch debugging." },
    { line: 12, explanation: "Read current button state from buttonPin into buttonState." },
    { line: 14, explanation: "if checks for LOW (pressed with INPUT_PULLUP). If true, run this block." },
    { line: 15, explanation: "Turn LED ON because the if condition evaluated to true." },
    { line: 16, explanation: "Print that the if branch ran, so you can confirm decision logic." },
    { line: 18, explanation: "else runs when buttonState is HIGH (button released)." },
    { line: 19, explanation: "Turn LED OFF in the else branch." },
    { line: 20, explanation: "Print that else branch ran for comparison with the if path." },
    { line: 23, explanation: "Short delay keeps updates readable while loop() continues infinitely." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Push Button"
  }
};
