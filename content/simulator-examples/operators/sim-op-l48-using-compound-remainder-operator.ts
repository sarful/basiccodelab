import type { ProgramExample } from "@/lib/simulator/types";

export const usingCompoundRemainderOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l48-using-compound-remainder-operator",
  name: "Using %= Compound Remainder Operator (Lesson 48)",
  category: "Operators",
  description:
    "Practice %= wrap-around behavior in a loop and observe periodic LED events from repeating remainder values.",
  code: `const int LED_PIN = 2;
int cycleIndex = 0;
int cycleMod = 3;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  cycleIndex += 1;
  cycleIndex %= cycleMod;

  if (cycleIndex == 0) {
    digitalWrite(LED_PIN, HIGH);
    delay(400);
    digitalWrite(LED_PIN, LOW);
    delay(400);
    Serial.println("Cycle event: LED blink");
  } else {
    delay(200);
    Serial.println("No blink this cycle");
  }
}`,
  instructions: [
    { kind: "setVariable", variable: "cycleIndex", value: 0 },
    { kind: "setVariable", variable: "cycleMod", value: 3 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "cycleIndex", value: 1 },
    { kind: "setVariable", variable: "cycleIndex", value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "No blink this cycle" },
    { kind: "setVariable", variable: "cycleIndex", value: 2 },
    { kind: "setVariable", variable: "cycleIndex", value: 2 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "No blink this cycle" },
    { kind: "setVariable", variable: "cycleIndex", value: 3 },
    { kind: "setVariable", variable: "cycleIndex", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 400 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 400 },
    { kind: "serialPrint", message: "Cycle event: LED blink" }
  ],
  stepAnnotations: [
    { line: 11, explanation: "Increase cycleIndex by 1 at the start of each loop pass." },
    { line: 12, explanation: "Apply %= to wrap cycleIndex inside the 0 to 2 range." },
    { line: 14, explanation: "When remainder is 0, run the periodic blink event branch." },
    { line: 15, explanation: "Turn LED ON for the event cycle." },
    { line: 16, explanation: "Hold LED ON for 400 ms so the event is visible." },
    { line: 17, explanation: "Turn LED OFF to complete the blink event." },
    { line: 18, explanation: "Hold LED OFF for 400 ms before next loop." },
    { line: 19, explanation: "Print event message in Serial Monitor for event cycles." },
    { line: 21, explanation: "Non-zero remainder cycles skip blink and wait 200 ms." },
    { line: 22, explanation: "Print non-event message for normal cycles." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
