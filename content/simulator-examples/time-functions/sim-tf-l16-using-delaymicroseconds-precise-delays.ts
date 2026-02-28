import type { ProgramExample } from "@/lib/simulator/types";

export const usingDelayMicrosecondsPreciseDelaysSimulatorExample: ProgramExample = {
  id: "sim-tf-l16-using-delaymicroseconds-precise-delays",
  name: "Using delayMicroseconds() (Lesson 16)",
  category: "Time Functions",
  description:
    "Practice short pulse timing with delayMicroseconds() and compare microsecond pulse width with millisecond gap timing.",
  code: `const int pulsePin = 2;

void setup() {
  pinMode(pulsePin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(pulsePin, HIGH);
  delayMicroseconds(10);
  digitalWrite(pulsePin, LOW);
  Serial.println("Pulse sent: HIGH for 10 us");

  delay(1); // small gap before next pulse
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 1 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Pulse sent: HIGH for 10 us (simulated)" },
    { kind: "delay", ms: 1 }
  ],
  stepAnnotations: [
    { line: 4, explanation: "Configure pulsePin as OUTPUT." },
    { line: 5, explanation: "Start Serial logging for timing messages." },
    { line: 9, explanation: "Set pulsePin HIGH to start the pulse." },
    { line: 10, explanation: "Simulated microsecond wait window (represents delayMicroseconds(10))." },
    { line: 11, explanation: "Set pulsePin LOW to end the pulse." },
    { line: 12, explanation: "Log the pulse event in Serial Monitor." },
    { line: 14, explanation: "Add a small inter-pulse gap before the next loop cycle." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Pulse Pin LED", color: "#F59E0B" }]
  }
};

