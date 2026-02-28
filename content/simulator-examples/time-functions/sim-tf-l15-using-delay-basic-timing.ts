import type { ProgramExample } from "@/lib/simulator/types";

export const usingDelayBasicTimingSimulatorExample: ProgramExample = {
  id: "sim-tf-l15-using-delay-basic-timing",
  name: "Using delay() for Basic Timing (Lesson 15)",
  category: "Time Functions",
  description:
    "Practice basic LED timing with delay() and observe how ON/OFF durations affect blink behavior.",
  code: `const int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  Serial.println("LED ON for 1000 ms");
  delay(1000);

  digitalWrite(ledPin, LOW);
  Serial.println("LED OFF for 500 ms");
  delay(500);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "LED ON for 1000 ms" },
    { kind: "delay", ms: 1000 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "LED OFF for 500 ms" },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 4, explanation: "Configure ledPin as OUTPUT so the board can control LED state." },
    { line: 5, explanation: "Start Serial so timing messages are visible in the monitor." },
    { line: 9, explanation: "Set LED HIGH to begin the ON phase." },
    { line: 10, explanation: "Log the ON phase duration to Serial." },
    { line: 11, explanation: "Pause for 1000 ms (1 second). This is blocking delay behavior." },
    { line: 13, explanation: "Set LED LOW to begin the OFF phase." },
    { line: 14, explanation: "Log the OFF phase duration to Serial." },
    { line: 15, explanation: "Pause for 500 ms, then loop repeats." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};

