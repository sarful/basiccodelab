import type { ProgramExample } from "@/lib/simulator/types";

export const usingBitwiseNotOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l59-using-bitwise-not-operator",
  name: "Using ~ Bitwise NOT Operator (Lesson 59)",
  category: "Operators",
  description:
    "Practice full bit inversion with ~, then apply masks to keep only relevant bits for LED logic.",
  code: `const int LED_PIN = 2;

byte sensorFlags = 0b10101100;
byte activeLowMask = 0b00000011;
byte keepLowNibbleMask = 0b00001111;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  byte invertedFlags = ~sensorFlags;
  byte selected = invertedFlags & activeLowMask;
  byte lowNibble = invertedFlags & keepLowNibbleMask;

  if (selected) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("sensorFlags=");
  Serial.print(sensorFlags, BIN);
  Serial.print(", invertedFlags=");
  Serial.print(invertedFlags, BIN);
  Serial.print(", selected=");
  Serial.print(selected, BIN);
  Serial.print(", lowNibble=");
  Serial.println(lowNibble, BIN);

  delay(700);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "sensorFlags", value: 172 },
    { kind: "setVariable", variable: "invertedFlags", value: 83 },
    { kind: "setVariable", variable: "selected", value: 3 },
    { kind: "setVariable", variable: "lowNibble", value: 3 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    {
      kind: "serialPrint",
      message: "sensorFlags=10101100, invertedFlags=1010011, selected=11, lowNibble=11"
    },
    { kind: "delay", ms: 700 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Bitwise NOT inverts every bit of sensorFlags." },
    { line: 13, explanation: "Mask keeps only low two bits from invertedFlags." },
    { line: 14, explanation: "Second mask keeps full low nibble for comparison." },
    { line: 16, explanation: "Non-zero selected value means LED turns ON." },
    { line: 22, explanation: "Serial prints original and inverted values in binary." },
    { line: 30, explanation: "Delay keeps inversion snapshot visible in timeline playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
