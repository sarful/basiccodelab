import type { ProgramExample } from "@/lib/simulator/types";

export const usingNoToneAdvancedIoSimulatorExample: ProgramExample = {
  id: "sim-aio-l96-using-notone-advanced-io",
  name: "noTone() Advanced I/O (Lesson 96)",
  category: "Advanced I/O",
  description:
    "Practice tone()/noTone() ON-OFF buzzer logic with button-toggled alarm state behavior.",
  code: `const int BUZZER_PIN = 15;
const int BUTTON_PIN = 0;
bool alarmEnabled = false;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  int buttonState = digitalRead(BUTTON_PIN);

  if (buttonState == LOW) {
    alarmEnabled = !alarmEnabled;
    delay(200); // simple debounce
  }

  if (alarmEnabled) {
    tone(BUZZER_PIN, 1200);
  } else {
    noTone(BUZZER_PIN);
  }

  Serial.print("alarmEnabled: ");
  Serial.println(alarmEnabled ? "true" : "false");
  delay(60);
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "setVariable", variable: "buttonState", value: 1 },
    { kind: "setVariable", variable: "alarmEnabled", value: false },
    { kind: "serialPrint", message: "alarmEnabled: false" },
    { kind: "setVariable", variable: "buttonState", value: 0 },
    { kind: "setVariable", variable: "alarmEnabled", value: true },
    { kind: "serialPrint", message: "tone(15, 1200) started" },
    { kind: "serialPrint", message: "alarmEnabled: true" },
    { kind: "setVariable", variable: "buttonState", value: 0 },
    { kind: "setVariable", variable: "alarmEnabled", value: false },
    { kind: "serialPrint", message: "noTone(15) called" },
    { kind: "serialPrint", message: "alarmEnabled: false" },
    { kind: "delay", ms: 60 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Configure button pin and start serial debug output." },
    { line: 10, explanation: "Read button state each loop for toggle control." },
    { line: 13, explanation: "Toggle alarmEnabled when button press is detected." },
    { line: 14, explanation: "Debounce delay helps prevent rapid false multi-toggles." },
    { line: 17, explanation: "When enabled, tone() starts buzzer output at 1200 Hz." },
    { line: 19, explanation: "When disabled, noTone() stops buzzer output immediately." },
    { line: 22, explanation: "Serial output reports current alarm state for verification." },
    { line: 24, explanation: "Short delay keeps update loop stable and readable." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Status LED", color: "#F59E0B" }],
    buttonLabel: "Alarm Toggle Button"
  }
};
