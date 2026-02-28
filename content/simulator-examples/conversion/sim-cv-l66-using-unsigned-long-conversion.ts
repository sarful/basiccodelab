import type { ProgramExample } from "@/lib/simulator/types";

export const usingUnsignedLongConversionSimulatorExample: ProgramExample = {
  id: "sim-cv-l66-using-unsigned-long-conversion",
  name: "Using (unsigned long) Conversion (Lesson 66)",
  category: "Conversion",
  description:
    "Practice (unsigned long) casting for timing-style values and see wrap-around when converting negative signed numbers.",
  code: `const int LED_PIN = 2;

long signedPulseUs = -1200;
long baseDelayMs = 750;
long sensorTicks = 350000;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned long safePulseUs = (unsigned long)signedPulseUs;
  unsigned long waitWindow = (unsigned long)baseDelayMs * 2UL;
  unsigned long tickWindow = (unsigned long)sensorTicks + 50000UL;
  bool ledState = (tickWindow > 300000UL);

  if (ledState) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("signedPulseUs=");
  Serial.print(signedPulseUs);
  Serial.print(", safePulseUs=");
  Serial.print(safePulseUs);
  Serial.print(", waitWindow=");
  Serial.print(waitWindow);
  Serial.print(", tickWindow=");
  Serial.println(tickWindow);

  delay(800);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "signedPulseUs", value: -1200 },
    { kind: "setVariable", variable: "baseDelayMs", value: 750 },
    { kind: "setVariable", variable: "sensorTicks", value: 350000 },
    { kind: "setVariable", variable: "safePulseUs", value: 4294966096 },
    { kind: "setVariable", variable: "waitWindow", value: 1500 },
    { kind: "setVariable", variable: "tickWindow", value: 400000 },
    { kind: "setVariable", variable: "ledState", value: true },
    {
      kind: "digitalWriteIfVarEquals",
      pin: 2,
      variable: "ledState",
      equals: true,
      thenValue: 1,
      elseValue: 0
    },
    {
      kind: "serialPrint",
      message:
        "signedPulseUs={{signedPulseUs}}, safePulseUs={{safePulseUs}}, waitWindow={{waitWindow}}, tickWindow={{tickWindow}}"
    },
    { kind: "delay", ms: 800 }
  ],
  stepAnnotations: [
    {
      line: 12,
      explanation:
        "(unsigned long)signedPulseUs converts -1200 into a large non-negative wrapped value."
    },
    {
      line: 13,
      explanation:
        "waitWindow uses unsigned arithmetic for timing-style values with UL literal safety."
    },
    {
      line: 14,
      explanation:
        "tickWindow keeps large positive range suitable for interval and threshold checks."
    },
    {
      line: 15,
      explanation: "ledState stores comparison result so branch behavior is explicit and readable."
    },
    {
      line: 23,
      explanation:
        "Serial output shows signed source value and unsigned converted values side-by-side."
    }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
