import type { ProgramExample } from "@/lib/simulator/types";

export const usingPulseInLongAdvancedIoSimulatorExample: ProgramExample = {
  id: "sim-aio-l99-using-pulseinlong",
  name: "pulseInLong() Advanced I/O (Lesson 99)",
  category: "Advanced I/O",
  description:
    "Practice long pulse measurement flow with timeout handling and microsecond-to-millisecond conversion.",
  code: `const int SIGNAL_PIN = 18;

void setup() {
  pinMode(SIGNAL_PIN, INPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned long highPulse = pulseInLong(SIGNAL_PIN, HIGH, 2000000);

  if (highPulse == 0) {
    Serial.println("Timeout: no pulse detected");
  } else {
    Serial.print("Pulse width (us): ");
    Serial.println(highPulse);
    float pulseMs = highPulse / 1000.0;
    Serial.print("Pulse width (ms): ");
    Serial.println(pulseMs);
  }

  delay(300);
}`,
  instructions: [
    { kind: "pinMode", pin: 18, mode: "INPUT" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "readSensor", sensorId: "longPulse", variable: "highPulse" },
    {
      kind: "digitalWriteIfVarEquals",
      pin: 2,
      variable: "highPulse",
      equals: 0,
      thenValue: 0,
      elseValue: 1
    },
    {
      kind: "serialPrintIfVarEquals",
      variable: "highPulse",
      equals: 0,
      thenMessage: "Timeout: no pulse detected",
      elseMessage: "Long pulse captured: {{highPulse}} us"
    },
    { kind: "delay", ms: 300 }
  ],
  stepAnnotations: [
    { line: 4, explanation: "Set signal pin as INPUT and start Serial output." },
    { line: 9, explanation: "pulseInLong() waits for a HIGH pulse and measures long duration safely." },
    { line: 11, explanation: "If return value is 0, the read timed out with no valid pulse." },
    { line: 14, explanation: "Valid pulse width is printed in microseconds for debugging." },
    { line: 16, explanation: "Convert pulse width to milliseconds for human-friendly reading." },
    { line: 21, explanation: "Delay stabilizes sampling cycle and Serial readability." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Pulse Detected LED", color: "#F59E0B" }],
    sensors: [{ id: "longPulse", label: "Long Pulse Width (us)", min: 0, max: 2000000, initial: 250000 }]
  }
};
