import type { ProgramExample } from "@/lib/simulator/types";

export const usingMicrosMicrosecondTimingSimulatorExample: ProgramExample = {
  id: "sim-tf-l18-using-micros-microsecond-timing",
  name: "Using micros() for Microsecond Timing (Lesson 18)",
  category: "Time Functions",
  description:
    "Practice non-blocking microsecond timing checks with micros() and observe interval-based output toggling.",
  code: `const int pulsePin = 2;
unsigned long previousMicros = 0;
const unsigned long intervalUs = 100;
bool pulseState = false;

void setup() {
  pinMode(pulsePin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned long currentMicros = micros();

  if (currentMicros - previousMicros >= intervalUs) {
    previousMicros = currentMicros;
    pulseState = !pulseState;
    digitalWrite(pulsePin, pulseState ? HIGH : LOW);
    Serial.println("micros interval trigger");
  }
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "previousMicros", value: 0 },
    { kind: "setVariable", variable: "intervalUs", value: 100 },
    { kind: "setVariable", variable: "currentMicros", value: 100 },
    { kind: "setVariable", variable: "elapsedUs", value: 100 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "elapsedUs={{elapsedUs}} >= intervalUs={{intervalUs}} -> toggle" },
    { kind: "setVariable", variable: "previousMicros", value: { var: "currentMicros" } },
    { kind: "setVariable", variable: "currentMicros", value: 150 },
    { kind: "setVariable", variable: "elapsedUs", value: 50 },
    { kind: "serialPrint", message: "elapsedUs={{elapsedUs}} < intervalUs={{intervalUs}} -> no toggle yet" }
  ],
  stepAnnotations: [
    { line: 7, explanation: "Configure pulsePin as OUTPUT." },
    { line: 8, explanation: "Start Serial debug output." },
    { line: 2, explanation: "Initialize previousMicros to 0 for the first elapsed-time check." },
    { line: 3, explanation: "Set intervalUs to 100 microseconds." },
    { line: 11, explanation: "Read currentMicros from micros()." },
    { line: 13, explanation: "Elapsed time reaches interval, so the action is allowed to run." },
    { line: 16, explanation: "Toggle output state for this timing interval." },
    { line: 17, explanation: "Log the trigger event to Serial." },
    { line: 14, explanation: "Update previousMicros to mark the last trigger point." },
    { line: 11, explanation: "Read a new currentMicros value on the next pass." },
    { line: 13, explanation: "Elapsed time is below interval, so no toggle occurs." },
    { line: 13, explanation: "Serial confirms the non-trigger pass in the non-blocking pattern." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Pulse Pin LED", color: "#F59E0B" }]
  }
};

