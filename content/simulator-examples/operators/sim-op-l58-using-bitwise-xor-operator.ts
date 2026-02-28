import type { ProgramExample } from "@/lib/simulator/types";

export const usingBitwiseXorOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l58-using-bitwise-xor-operator",
  name: "Using ^ Bitwise XOR Operator (Lesson 58)",
  category: "Operators",
  description:
    "Practice XOR-based bit toggling and observe how repeating the same mask flips bits ON and OFF.",
  code: `const int LED_PIN = 2;

byte flags = 0b00000000;
const byte LED_TOGGLE_MASK = 0b00000001;
const byte LOG_TOGGLE_MASK = 0b00000100;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags = flags ^ LED_TOGGLE_MASK;
  flags = flags ^ LOG_TOGGLE_MASK;

  byte ledBit = flags & LED_TOGGLE_MASK;
  byte logBit = flags & LOG_TOGGLE_MASK;

  if (ledBit) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  if (logBit) {
    Serial.print("flags=");
    Serial.print(flags, BIN);
    Serial.print(", ledBit=");
    Serial.print(ledBit ? 1 : 0);
    Serial.print(", logBit=");
    Serial.println(logBit ? 1 : 0);
  }

  delay(600);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "flags", value: 0 },
    { kind: "setVariable", variable: "flags", value: 1 },
    { kind: "setVariable", variable: "flags", value: 5 },
    { kind: "setVariable", variable: "ledBit", value: 1 },
    { kind: "setVariable", variable: "logBit", value: 4 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "flags=101, ledBit=1, logBit=1" },
    { kind: "delay", ms: 600 },
    { kind: "setVariable", variable: "flags", value: 4 },
    { kind: "setVariable", variable: "flags", value: 0 },
    { kind: "setVariable", variable: "ledBit", value: 0 },
    { kind: "setVariable", variable: "logBit", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 600 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "XOR with LED mask toggles the LED bit each cycle." },
    { line: 13, explanation: "XOR with LOG mask toggles the logging bit each cycle." },
    { line: 15, explanation: "AND mask reads current LED bit after XOR toggles." },
    { line: 16, explanation: "AND mask reads current log bit after XOR toggles." },
    { line: 18, explanation: "LED turns ON when ledBit is non-zero." },
    { line: 24, explanation: "Serial prints when logBit is ON so toggling is visible." },
    { line: 32, explanation: "Delay separates cycles for easier step-by-step playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
