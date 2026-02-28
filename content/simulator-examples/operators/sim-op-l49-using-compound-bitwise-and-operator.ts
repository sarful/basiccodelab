import type { ProgramExample } from "@/lib/simulator/types";

export const usingCompoundBitwiseAndOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l49-using-compound-bitwise-and-operator",
  name: "Using &= Compound Bitwise AND Operator (Lesson 49)",
  category: "Operators",
  description:
    "Practice &= with masks to keep selected flag bits and clear others while driving LED output.",
  code: `const int LED_PIN = 2;

byte flags = 0b00000111;
const byte KEEP_LED_BIT = 0b00000001;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags &= KEEP_LED_BIT;

  if (flags & KEEP_LED_BIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("LED bit kept");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("LED bit cleared");
  }

  delay(600);
}`,
  instructions: [
    { kind: "setVariable", variable: "flags", value: 7 },
    { kind: "setVariable", variable: "KEEP_LED_BIT", value: 1 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "flags", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "LED bit kept" },
    { kind: "delay", ms: 600 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Apply &= mask so only allowed flag bits remain." },
    { line: 14, explanation: "Check if kept LED bit is active using bitwise AND." },
    { line: 15, explanation: "Turn LED ON when bit 0 is still set." },
    { line: 16, explanation: "Serial confirms that the LED flag bit was preserved." },
    { line: 18, explanation: "Else branch runs only if mask cleared the LED bit." },
    { line: 22, explanation: "Delay keeps timeline playback readable between loops." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
