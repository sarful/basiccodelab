import type { ProgramExample } from "@/lib/simulator/types";

export const usingMillisNonBlockingTimingSimulatorExample: ProgramExample = {
  id: "sim-tf-l17-using-millis-non-blocking-timing",
  name: "Using millis() for Non-Blocking Timing (Lesson 17)",
  category: "Time Functions",
  description:
    "Practice elapsed-time checks with millis() and observe non-blocking LED timing logic.",
  code: `const int ledPin = 2;
unsigned long previousMillis = 0;
const unsigned long interval = 500;
bool ledState = false;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned long currentMillis = millis();

  if (currentMillis - previousMillis >= interval) {
    previousMillis = currentMillis;
    ledState = !ledState;
    digitalWrite(ledPin, ledState ? HIGH : LOW);
    Serial.println("Toggled by millis interval");
  }

  // other code can run here without waiting
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "previousMillis", value: 0 },
    { kind: "setVariable", variable: "interval", value: 500 },
    { kind: "setVariable", variable: "currentMillis", value: 500 },
    { kind: "setVariable", variable: "elapsed", value: 500 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "elapsed={{elapsed}} >= interval={{interval}} -> toggled LED" },
    { kind: "setVariable", variable: "previousMillis", value: { var: "currentMillis" } },
    { kind: "delay", ms: 120 },
    { kind: "setVariable", variable: "currentMillis", value: 620 },
    { kind: "setVariable", variable: "elapsed", value: 120 },
    { kind: "serialPrint", message: "elapsed={{elapsed}} < interval={{interval}} -> no toggle" },
    { kind: "delay", ms: 120 }
  ],
  stepAnnotations: [
    { line: 7, explanation: "Configure LED pin as OUTPUT." },
    { line: 8, explanation: "Start Serial for debug logs." },
    { line: 2, explanation: "Initialize previousMillis to 0." },
    { line: 3, explanation: "Set interval to 500 ms." },
    { line: 11, explanation: "Simulate currentMillis reading from millis()." },
    { line: 13, explanation: "Elapsed time reaches interval, so timed action can run." },
    { line: 16, explanation: "Toggle LED state when interval condition is true." },
    { line: 17, explanation: "Log the timed action to Serial." },
    { line: 14, explanation: "Update previousMillis to the current timestamp." },
    { line: 20, explanation: "Loop continues without blocking other tasks." },
    { line: 11, explanation: "New currentMillis sample in next cycle." },
    { line: 13, explanation: "Elapsed time is below interval, so no toggle yet." },
    { line: 20, explanation: "Serial confirms non-blocking check result." },
    { line: 20, explanation: "Loop keeps running and checking elapsed time repeatedly." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};

