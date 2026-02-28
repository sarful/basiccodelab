import type { ProgramExample } from "@/lib/simulator/types";

export const usingBitshiftRightOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l55-using-bitshift-right-operator",
  name: "Using >> Bitshift Right Operator (Lesson 55)",
  category: "Operators",
  description:
    "Practice right-shift bit movement, compare with divide-by-power-of-two logic, and extract bits using masks.",
  code: `const int LED_PIN = 2;
byte ledMask = 0b00000001;
int rawSensor = 128;
int stepIndex = 0;
byte flags = 0b10110000;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int shiftedValue = rawSensor >> stepIndex;
  int dividedValue = rawSensor / (1 << stepIndex);
  byte extractedBit = (flags >> 4) & 0b00000001;

  if (shiftedValue & ledMask) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("stepIndex=");
  Serial.print(stepIndex);
  Serial.print(", shiftedValue=");
  Serial.print(shiftedValue, BIN);
  Serial.print(", dividedValue=");
  Serial.print(dividedValue);
  Serial.print(", extractedBit=");
  Serial.println(extractedBit);

  delay(500);

  stepIndex = stepIndex + 1;
  if (stepIndex > 4) {
    stepIndex = 0;
  }
}`,
  instructions: [
    { kind: "setVariable", variable: "stepIndex", value: 0 },
    { kind: "setVariable", variable: "shiftedValue", value: 128 },
    { kind: "setVariable", variable: "dividedValue", value: 128 },
    { kind: "setVariable", variable: "extractedBit", value: 1 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 0 },
    {
      kind: "serialPrint",
      message: "stepIndex=0, shiftedValue=10000000, dividedValue=128, extractedBit=1"
    },
    { kind: "delay", ms: 500 },
    { kind: "setVariable", variable: "stepIndex", value: 1 },
    { kind: "setVariable", variable: "shiftedValue", value: 64 },
    { kind: "setVariable", variable: "dividedValue", value: 64 },
    { kind: "setVariable", variable: "extractedBit", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    {
      kind: "serialPrint",
      message: "stepIndex=1, shiftedValue=1000000, dividedValue=64, extractedBit=1"
    },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Right shift moves bits to the right by stepIndex positions." },
    { line: 13, explanation: "Arithmetic comparison shows divide-by-power-of-two behavior." },
    { line: 14, explanation: "Shift plus mask extracts one selected bit from flags." },
    { line: 16, explanation: "LED checks lowest shifted bit using ledMask." },
    { line: 23, explanation: "Serial logs binary shift result and extracted bit value." },
    { line: 31, explanation: "Delay keeps each shift step visible during playback." },
    { line: 33, explanation: "stepIndex increases so each loop shifts one more position." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
