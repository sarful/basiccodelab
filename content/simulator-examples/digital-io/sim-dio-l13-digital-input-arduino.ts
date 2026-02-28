import type { ProgramExample } from "@/lib/simulator/types";

export const digitalInputArduinoSimulatorExample: ProgramExample = {
  id: "sim-dio-l13-digital-input-arduino",
  name: "Digital Input (Lesson 13)",
  category: "Digital I/O",
  description:
    "Practice digitalRead(), INPUT_PULLUP, and active-low button logic with LED output.",
  code: `const int buttonPin = 0;
const int ledPin = 2;
int buttonState = LOW;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(buttonPin);

  if (buttonState == LOW) {
    digitalWrite(ledPin, HIGH);
    Serial.println("Button pressed");
  } else {
    digitalWrite(ledPin, LOW);
    Serial.println("Button released");
  }

  delay(50); // simple debounce delay
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "readButton", variable: "buttonState", activeLow: true },
    { kind: "serialPrint", message: "Read buttonState = {{buttonState}}" },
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
      thenMessage: "Button pressed -> LED ON",
      elseMessage: "Button released -> LED OFF"
    },
    { kind: "serialPrint", message: "button={{buttonState}} (INPUT_PULLUP: LOW=pressed)" },
    { kind: "delay", ms: 50 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Configure the button pin as INPUT_PULLUP for a stable beginner button setup." },
    { line: 7, explanation: "Configure the LED pin as an output." },
    { line: 8, explanation: "Start Serial communication for debugging messages." },
    { line: 12, explanation: "Read the current button state using digitalRead(buttonPin)." },
    { line: 12, explanation: "Serial output shows the raw buttonState value (INPUT_PULLUP often means LOW=pressed)." },
    { line: 14, explanation: "If buttonState is LOW (pressed with INPUT_PULLUP), turn the LED ON; otherwise turn it OFF." },
    { line: 15, explanation: "Print the matching branch message so you can confirm which condition ran." },
    { line: 12, explanation: "Reminder: with INPUT_PULLUP, LOW usually means pressed and HIGH means released." },
    { line: 21, explanation: "Small delay acts as a simple debounce pause before the next loop read." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Push Button"
  }
};
