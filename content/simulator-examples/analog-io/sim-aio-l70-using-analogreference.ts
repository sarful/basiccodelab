import type { ProgramExample } from "@/lib/simulator/types";

export const usingAnalogReferenceSimulatorExample: ProgramExample = {
  id: "sim-aio-l70-using-analogreference",
  name: "Using analogReference() (Lesson 70)",
  category: "Analog I/O",
  description:
    "Practice analogReference(DEFAULT) flow, inspect ADC raw values, and understand normalized voltage scaling.",
  code: `const int SENSOR_PIN = A0;
const int LED_PIN = 2;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  // Use board default ADC reference mode.
  analogReference(DEFAULT);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);
  float normalized = raw / 4095.0;
  float estimatedVoltage = normalized * 3.3;

  if (raw > 2048) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("raw=");
  Serial.print(raw);
  Serial.print(", normalized=");
  Serial.print(normalized, 3);
  Serial.print(", estimatedVoltage=");
  Serial.println(estimatedVoltage, 3);

  delay(600);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "serialPrint", message: "analogReference(DEFAULT) configured" },
    { kind: "readSensor", sensorId: "analog-a0", variable: "raw" },
    { kind: "setVariable", variable: "raw", value: 2600 },
    { kind: "setVariable", variable: "normalized", value: 0.635 },
    { kind: "setVariable", variable: "estimatedVoltage", value: 2.095 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    {
      kind: "serialPrint",
      message: "raw=2600, normalized=0.635, estimatedVoltage=2.095"
    },
    { kind: "delay", ms: 600 }
  ],
  stepAnnotations: [
    { line: 9, explanation: "Configure ADC reference behavior before repeated analog reads." },
    { line: 13, explanation: "Read raw ADC count from analog input pin." },
    { line: 14, explanation: "Normalize raw value into 0.0 to 1.0 scale." },
    { line: 15, explanation: "Scale normalized value into estimated voltage using 3.3V assumption." },
    { line: 17, explanation: "LED turns ON when raw count passes midpoint threshold." },
    { line: 24, explanation: "Serial output prints raw and converted values for calibration/debugging." },
    { line: 31, explanation: "Delay separates ADC samples for clear timeline playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [{ id: "analog-a0", label: "Analog Sensor (A0)", min: 0, max: 4095, initial: 2600 }]
  }
};
