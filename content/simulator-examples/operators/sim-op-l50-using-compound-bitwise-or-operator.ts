import type { ProgramExample } from "@/lib/simulator/types";

export const usingCompoundBitwiseOrOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l50-using-compound-bitwise-or-operator",
  name: "Using |= Compound Bitwise OR Operator (Lesson 50)",
  category: "Operators",
  description:
    "Practice |= to set selected flag bits while preserving existing bits in an embedded control pattern.",
  code: `const int LED_PIN = 2;

byte flags = 0b00000000;
const byte FLAG_LED_ENABLE = 0b00000001;
const byte FLAG_LOG_SERIAL = 0b00000100;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags |= FLAG_LED_ENABLE;
  flags |= FLAG_LOG_SERIAL;

  if (flags & FLAG_LED_ENABLE) {
    digitalWrite(LED_PIN, HIGH);
  }

  if (flags & FLAG_LOG_SERIAL) {
    Serial.print("flags = ");
    Serial.println(flags);
  }

  delay(500);
}`,
  instructions: [
    { kind: "setVariable", variable: "flags", value: 0 },
    { kind: "setVariable", variable: "FLAG_LED_ENABLE", value: 1 },
    { kind: "setVariable", variable: "FLAG_LOG_SERIAL", value: 4 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "flags", value: 1 },
    { kind: "setVariable", variable: "flags", value: 5 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "flags = 5" },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Use |= to set the LED enable flag bit." },
    { line: 13, explanation: "Use |= again to set the serial logging flag bit." },
    { line: 15, explanation: "Check LED flag with bitwise AND mask." },
    { line: 16, explanation: "Turn LED ON because the enable bit is set." },
    { line: 19, explanation: "Check serial log flag with bitwise AND mask." },
    { line: 20, explanation: "Print flags value so bit changes are visible." },
    { line: 24, explanation: "Delay keeps each timeline state readable." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
