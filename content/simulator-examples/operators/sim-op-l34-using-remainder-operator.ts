import type { ProgramExample } from "@/lib/simulator/types";

export const usingRemainderOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l34-using-remainder-operator",
  name: "Using % Remainder Operator (Lesson 34)",
  category: "Operators",
  description:
    "Practice remainder (%) for even/odd checks and repeating cycle logic in a step-by-step LED example.",
  code: `int ledPin = 2;
int cycle = 0;
int divisor = 2;
int remainder = 0;
int wrappedIndex = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  remainder = cycle % divisor;
  wrappedIndex = cycle % 5;

  if (remainder == 0) {
    digitalWrite(ledPin, HIGH);
    Serial.println("Even cycle -> LED ON");
  } else {
    digitalWrite(ledPin, LOW);
    Serial.println("Odd cycle -> LED OFF");
  }

  Serial.print("cycle = ");
  Serial.println(cycle);
  Serial.print("remainder = ");
  Serial.println(remainder);
  Serial.print("wrappedIndex (0..4) = ");
  Serial.println(wrappedIndex);

  cycle = cycle + 1;
  delay(400);
}`,
  instructions: [
    { kind: "setVariable", variable: "cycle", value: 0 },
    { kind: "setVariable", variable: "divisor", value: 2 },
    { kind: "setVariable", variable: "remainder", value: 0 },
    { kind: "setVariable", variable: "wrappedIndex", value: 0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "remainder", value: 0 },
    { kind: "setVariable", variable: "wrappedIndex", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Even cycle -> LED ON" },
    { kind: "serialPrint", message: "cycle = 0" },
    { kind: "serialPrint", message: "remainder = 0" },
    { kind: "serialPrint", message: "wrappedIndex (0..4) = 0" },
    { kind: "setVariable", variable: "cycle", value: 1 },
    { kind: "delay", ms: 400 },
    { kind: "setVariable", variable: "remainder", value: 1 },
    { kind: "setVariable", variable: "wrappedIndex", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Odd cycle -> LED OFF" },
    { kind: "serialPrint", message: "cycle = 1" },
    { kind: "serialPrint", message: "remainder = 1" },
    { kind: "serialPrint", message: "wrappedIndex (0..4) = 1" },
    { kind: "setVariable", variable: "cycle", value: 2 },
    { kind: "delay", ms: 400 }
  ],
  stepAnnotations: [
    { line: 13, explanation: "Compute cycle % divisor to get remainder (0 or 1 for divisor 2)." },
    { line: 14, explanation: "Use cycle % 5 to wrap index into a repeating 0..4 pattern." },
    { line: 16, explanation: "If remainder is 0, this is an even cycle." },
    { line: 17, explanation: "Turn LED ON during even cycle." },
    { line: 20, explanation: "Else branch runs for odd cycles and turns LED OFF." },
    { line: 24, explanation: "Print current cycle count for debugging and learning." },
    { line: 26, explanation: "Print remainder value to verify modulo logic." },
    { line: 28, explanation: "Print wrapped index to observe repeating range behavior." },
    { line: 31, explanation: "Increase cycle by 1 so next loop checks a new value." },
    { line: 32, explanation: "Delay keeps each LED state visible before repeating." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
