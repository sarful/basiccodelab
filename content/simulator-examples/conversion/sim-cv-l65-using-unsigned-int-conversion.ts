import type { ProgramExample } from "@/lib/simulator/types";

export const usingUnsignedIntConversionSimulatorExample: ProgramExample = {
  id: "sim-cv-l65-using-unsigned-int-conversion",
  name: "Using (unsigned int) Conversion (Lesson 65)",
  category: "Conversion",
  description:
    "Practice (unsigned int) casting behavior, including wrap-around from negative source values.",
  code: `const int LED_PIN = 2;

int rawButtonCount = -12;
int adcValue = 1023;
int delayMs = 500;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned int safeCount = (unsigned int)rawButtonCount;
  unsigned int pwmLevel = (unsigned int)(adcValue / 4);
  unsigned int blinkWindow = (unsigned int)(delayMs * 2);

  if (pwmLevel > 180) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("rawButtonCount=");
  Serial.print(rawButtonCount);
  Serial.print(", (unsigned int)rawButtonCount=");
  Serial.print(safeCount);
  Serial.print(", pwmLevel=");
  Serial.print(pwmLevel);
  Serial.print(", blinkWindow=");
  Serial.println(blinkWindow);

  delay(800);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "rawButtonCount", value: -12 },
    { kind: "setVariable", variable: "adcValue", value: 1023 },
    { kind: "setVariable", variable: "delayMs", value: 500 },
    { kind: "setVariable", variable: "safeCount", value: 65524 },
    { kind: "setVariable", variable: "pwmLevel", value: 255 },
    { kind: "setVariable", variable: "blinkWindow", value: 1000 },
    {
      kind: "digitalWriteIfVarEquals",
      pin: 2,
      variable: "pwmLevel",
      equals: 255,
      thenValue: 1,
      elseValue: 0
    },
    {
      kind: "serialPrint",
      message:
        "rawButtonCount={{rawButtonCount}}, safeCount={{safeCount}}, pwmLevel={{pwmLevel}}, blinkWindow={{blinkWindow}}"
    },
    { kind: "delay", ms: 800 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "(unsigned int)rawButtonCount wraps negative value into unsigned range." },
    { line: 13, explanation: "adcValue scaling is converted to unsigned int for non-negative PWM style value." },
    { line: 14, explanation: "blinkWindow keeps positive timing window in unsigned domain." },
    { line: 16, explanation: "LED branch uses unsigned threshold comparison result." },
    { line: 23, explanation: "Serial output shows signed source and unsigned converted values side-by-side." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
