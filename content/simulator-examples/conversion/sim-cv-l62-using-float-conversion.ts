import type { ProgramExample } from "@/lib/simulator/types";

export const usingFloatConversionSimulatorExample: ProgramExample = {
  id: "sim-cv-l62-using-float-conversion",
  name: "Using float() Conversion (Lesson 62)",
  category: "Conversion",
  description:
    "Practice float() casting for normalized ADC math and decimal voltage calculations.",
  code: `const int LED_PIN = 2;

int adcRaw = 2048;
int maxAdc = 4095;
int resistorTop = 10000;
int resistorBottom = 2200;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  float normalized = float(adcRaw) / float(maxAdc);
  float voltage = normalized * 3.3;
  float dividerRatio = float(resistorTop + resistorBottom) / float(resistorBottom);
  float estimatedInputVoltage = voltage * dividerRatio;

  if (voltage > 1.65) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("normalized=");
  Serial.print(normalized, 4);
  Serial.print(", voltage=");
  Serial.print(voltage, 3);
  Serial.print(", estimatedInputVoltage=");
  Serial.println(estimatedInputVoltage, 3);

  delay(900);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "adcRaw", value: 2048 },
    { kind: "setVariable", variable: "maxAdc", value: 4095 },
    { kind: "setVariable", variable: "normalized", value: 0.5001 },
    { kind: "setVariable", variable: "voltage", value: 1.6503 },
    { kind: "setVariable", variable: "dividerRatio", value: 5.5455 },
    { kind: "setVariable", variable: "estimatedInputVoltage", value: 9.1517 },
    {
      kind: "digitalWriteIfVarEquals",
      pin: 2,
      variable: "voltage",
      equals: 1.6503,
      thenValue: 1,
      elseValue: 0
    },
    {
      kind: "serialPrint",
      message:
        "normalized={{normalized}}, voltage={{voltage}}, estimatedInputVoltage={{estimatedInputVoltage}}"
    },
    { kind: "delay", ms: 900 }
  ],
  stepAnnotations: [
    { line: 13, explanation: "float(adcRaw)/float(maxAdc) preserves fractional normalization result." },
    { line: 14, explanation: "Voltage is calculated as normalized value multiplied by 3.3V reference." },
    { line: 15, explanation: "Divider ratio uses float math to avoid integer truncation." },
    { line: 16, explanation: "Estimated input voltage is scaled through divider ratio." },
    { line: 18, explanation: "LED is controlled by decimal voltage threshold comparison." },
    { line: 25, explanation: "Serial prints decimal values so conversion behavior is visible." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
