import type { ProgramExample } from "@/lib/simulator/types";

export const usingLongConversionSimulatorExample: ProgramExample = {
  id: "sim-cv-l64-using-long-conversion",
  name: "Using long() Conversion (Lesson 64)",
  category: "Conversion",
  description:
    "Practice long() casting for large counters and timing values, with overflow-safe arithmetic flow.",
  code: `const int LED_PIN = 2;

int sensorCount = 32760;
int pulseMs = 1200;
int scaleFactor = 30000;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  long totalTicks = long(sensorCount) * long(scaleFactor);
  long timeoutUs = long(pulseMs) * 1000L;
  long shifted = long(sensorCount + 50000);
  long threshold = 1000000L;

  if (totalTicks > threshold) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("totalTicks=");
  Serial.print(totalTicks);
  Serial.print(", timeoutUs=");
  Serial.print(timeoutUs);
  Serial.print(", shifted=");
  Serial.println(shifted);

  delay(900);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "sensorCount", value: 32760 },
    { kind: "setVariable", variable: "scaleFactor", value: 30000 },
    { kind: "setVariable", variable: "pulseMs", value: 1200 },
    { kind: "setVariable", variable: "totalTicks", value: 982800000 },
    { kind: "setVariable", variable: "timeoutUs", value: 1200000 },
    { kind: "setVariable", variable: "shifted", value: 82760 },
    { kind: "setVariable", variable: "threshold", value: 1000000 },
    {
      kind: "digitalWriteIfVarEquals",
      pin: 2,
      variable: "threshold",
      equals: 1000000,
      thenValue: 1,
      elseValue: 0
    },
    {
      kind: "serialPrint",
      message: "totalTicks={{totalTicks}}, timeoutUs={{timeoutUs}}, shifted={{shifted}}"
    },
    { kind: "delay", ms: 900 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "long(sensorCount) * long(scaleFactor) prevents int overflow in product math." },
    { line: 13, explanation: "Millisecond value is converted to microseconds using long-safe multiplication." },
    { line: 14, explanation: "Larger shifted value is stored in long range without truncation." },
    { line: 15, explanation: "Long threshold literal keeps comparison type consistent and explicit." },
    { line: 17, explanation: "LED reflects large-value threshold decision from long arithmetic." },
    { line: 24, explanation: "Serial output confirms overflow-safe long conversion results." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
