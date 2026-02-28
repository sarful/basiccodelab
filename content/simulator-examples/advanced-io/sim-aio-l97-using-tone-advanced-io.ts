import type { ProgramExample } from "@/lib/simulator/types";

export const usingToneAdvancedIoSimulatorExample: ProgramExample = {
  id: "sim-aio-l97-using-tone-advanced-io",
  name: "tone() Advanced I/O (Lesson 97)",
  category: "Advanced I/O",
  description:
    "Practice button-triggered tone() behavior with frequency and duration while tracking serial feedback.",
  code: `const int BUZZER_PIN = 15;
const int BUTTON_PIN = 0;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  int buttonState = digitalRead(BUTTON_PIN);

  if (buttonState == LOW) {
    tone(BUZZER_PIN, 1200, 300);
    Serial.println("Tone started: 1200 Hz for 300 ms");
    delay(300);
  }

  delay(40);
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "readButton", variable: "buttonState", activeLow: true },
    { kind: "digitalWriteIfVarEquals", pin: 2, variable: "buttonState", equals: 0, thenValue: 1, elseValue: 0 },
    {
      kind: "serialPrintIfVarEquals",
      variable: "buttonState",
      equals: 0,
      thenMessage: "tone(15, 1200, 300) started",
      elseMessage: "Button released, no tone trigger"
    },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "tone duration completed" },
    { kind: "delay", ms: 40 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Configure INPUT_PULLUP button and start Serial for debug output." },
    { line: 10, explanation: "Read button state each loop cycle (LOW means pressed in pull-up wiring)." },
    { line: 13, explanation: "When pressed, tone() starts buzzer waveform at 1200 Hz." },
    { line: 14, explanation: "Serial prints a beginner-friendly message for the tone event." },
    { line: 15, explanation: "Wait 300 ms to represent the tone duration window." },
    { line: 18, explanation: "Short loop delay keeps polling stable and repeatable." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Buzzer Activity", color: "#F59E0B" }],
    buttonLabel: "Tone Trigger Button"
  }
};
