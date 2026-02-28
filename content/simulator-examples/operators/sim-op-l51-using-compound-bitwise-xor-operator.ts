import type { ProgramExample } from "@/lib/simulator/types";

export const usingCompoundBitwiseXorOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l51-using-compound-bitwise-xor-operator",
  name: "Using ^= Compound Bitwise XOR Operator (Lesson 51)",
  category: "Operators",
  description:
    "Practice ^= to toggle specific bits and observe alternating LED state using mask-driven bit flips.",
  code: `const int LED_PIN = 2;

byte flags = 0b00000001;
const byte TOGGLE_LED_BIT = 0b00000001;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags ^= TOGGLE_LED_BIT;

  if (flags & TOGGLE_LED_BIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("LED bit is ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("LED bit is OFF");
  }

  delay(500);
}`,
  instructions: [
    { kind: "setVariable", variable: "flags", value: 1 },
    { kind: "setVariable", variable: "TOGGLE_LED_BIT", value: 1 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "flags", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "LED bit is OFF" },
    { kind: "delay", ms: 500 },
    { kind: "setVariable", variable: "flags", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "LED bit is ON" },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Apply ^= to toggle the selected LED bit in flags." },
    { line: 14, explanation: "Check whether the toggled bit is currently ON." },
    { line: 15, explanation: "Turn LED ON when toggled bit is 1." },
    { line: 16, explanation: "Serial prints ON state after toggle." },
    { line: 18, explanation: "Else branch runs when toggled bit becomes 0." },
    { line: 19, explanation: "Serial prints OFF state after toggle." },
    { line: 22, explanation: "Delay makes each toggle transition easy to observe." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
