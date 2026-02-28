import type { ProgramExample } from "@/lib/simulator/types";

export const usingBitwiseOrOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l57-using-bitwise-or-operator",
  name: "Using | Bitwise OR Operator (Lesson 57)",
  category: "Operators",
  description:
    "Practice setting flag bits with bitwise OR and using those flags to control LED and serial output.",
  code: `const int LED_PIN = 2;

byte flags = 0b00000000;
const byte FLAG_LED_ENABLE = 0b00000001;
const byte FLAG_LOG_SERIAL = 0b00000100;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags = flags | FLAG_LED_ENABLE;
  flags = flags | FLAG_LOG_SERIAL;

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
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "flags", value: 1 },
    { kind: "setVariable", variable: "flags", value: 5 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "flags = 5" },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Use bitwise OR to set the LED enable bit in flags." },
    { line: 13, explanation: "Use bitwise OR again to set the serial logging bit." },
    { line: 15, explanation: "Bitmask check confirms LED enable flag is set." },
    { line: 16, explanation: "Turn LED ON because enable bit is active." },
    { line: 19, explanation: "Bitmask check confirms serial log flag is set." },
    { line: 20, explanation: "Print current flags value after bitwise operations." },
    { line: 24, explanation: "Delay to make each state visible in timeline playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
