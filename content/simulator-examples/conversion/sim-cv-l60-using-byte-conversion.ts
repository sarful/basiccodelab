import type { ProgramExample } from "@/lib/simulator/types";

export const usingByteConversionSimulatorExample: ProgramExample = {
  id: "sim-cv-l60-using-byte-conversion",
  name: "Using byte() Conversion (Lesson 60)",
  category: "Conversion",
  description:
    "Practice byte() casting behavior with positive, negative, and scaled values, then inspect wrap-around results.",
  code: `const int LED_PIN = 2;

int sensorValue = 300;
int negativeValue = -20;
int pwmRaw = 1023;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  byte convertedSensor = byte(sensorValue);
  byte convertedNegative = byte(negativeValue);
  byte scaled = byte(sensorValue / 2);
  byte pwmLevel = byte(pwmRaw / 4);

  if (convertedSensor > 127) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("sensorValue=");
  Serial.print(sensorValue);
  Serial.print(", byte(sensorValue)=");
  Serial.print(convertedSensor);
  Serial.print(", byte(negativeValue)=");
  Serial.print(convertedNegative);
  Serial.print(", scaled=");
  Serial.print(scaled);
  Serial.print(", pwmLevel=");
  Serial.println(pwmLevel);

  delay(800);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "sensorValue", value: 300 },
    { kind: "setVariable", variable: "negativeValue", value: -20 },
    { kind: "setVariable", variable: "pwmRaw", value: 1023 },
    { kind: "setVariable", variable: "convertedSensor", value: 44 },
    { kind: "setVariable", variable: "convertedNegative", value: 236 },
    { kind: "setVariable", variable: "scaled", value: 150 },
    { kind: "setVariable", variable: "pwmLevel", value: 255 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    {
      kind: "serialPrint",
      message:
        "sensorValue=300, byte(sensorValue)=44, byte(negativeValue)=236, scaled=150, pwmLevel=255"
    },
    { kind: "delay", ms: 800 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "byte(sensorValue) keeps low 8 bits: 300 becomes 44." },
    { line: 13, explanation: "byte(negativeValue) maps -20 into unsigned byte range (236)." },
    { line: 14, explanation: "Arithmetic runs first, then byte() casts result." },
    { line: 15, explanation: "1023/4 gives 255, which fits byte range directly." },
    { line: 17, explanation: "LED decision uses convertedSensor threshold check." },
    { line: 24, explanation: "Serial shows original values beside converted byte results." },
    { line: 35, explanation: "Delay keeps each conversion snapshot visible in timeline playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
