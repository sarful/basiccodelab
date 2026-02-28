import type { ProgramExample } from "@/lib/simulator/types";

export const usingAnalogWriteResolutionSimulatorExample: ProgramExample = {
  id: "sim-aio-l72-using-analogwrite-resolution",
  name: "Using analogWriteResolution() (Lesson 72)",
  category: "Analog I/O",
  description:
    "Practice 12-bit PWM range (0-4095), observe duty-percent math, and compare finer resolution steps.",
  code: `const int LED_PIN = 2;
int pwmValue = 0;
int stepValue = 256;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  // 12-bit PWM resolution -> range 0..4095
  analogWriteResolution(12);
}

void loop() {
  analogWrite(LED_PIN, pwmValue);

  float dutyPercent = (pwmValue / 4095.0) * 100.0;

  Serial.print("pwmValue=");
  Serial.print(pwmValue);
  Serial.print(", dutyPercent=");
  Serial.println(dutyPercent, 2);

  pwmValue = pwmValue + stepValue;

  if (pwmValue >= 4095 || pwmValue <= 0) {
    stepValue = -stepValue;
  }

  delay(120);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "serialPrint", message: "analogWriteResolution(12) configured" },
    { kind: "setVariable", variable: "pwmValue", value: 0 },
    { kind: "setVariable", variable: "stepValue", value: 256 },
    { kind: "analogWrite", pin: 2, value: 0 },
    { kind: "setVariable", variable: "dutyPercent", value: 0 },
    { kind: "serialPrint", message: "pwmValue=0, dutyPercent=0.00" },
    { kind: "delay", ms: 120 },
    { kind: "setVariable", variable: "pwmValue", value: 2048 },
    { kind: "analogWrite", pin: 2, value: 2048 },
    { kind: "setVariable", variable: "dutyPercent", value: 50.01 },
    { kind: "serialPrint", message: "pwmValue=2048, dutyPercent=50.01" },
    { kind: "delay", ms: 120 },
    { kind: "setVariable", variable: "pwmValue", value: 4095 },
    { kind: "analogWrite", pin: 2, value: 4095 },
    { kind: "setVariable", variable: "dutyPercent", value: 100 },
    { kind: "setVariable", variable: "stepValue", value: -256 },
    { kind: "serialPrint", message: "pwmValue=4095, dutyPercent=100.00" },
    { kind: "delay", ms: 120 }
  ],
  stepAnnotations: [
    { line: 9, explanation: "Set PWM resolution so analogWrite expects 0..4095 values." },
    { line: 13, explanation: "Apply current PWM value using 12-bit scale." },
    { line: 15, explanation: "Convert PWM value to duty percentage for debugging clarity." },
    { line: 17, explanation: "Serial output verifies value-range and duty mapping." },
    { line: 22, explanation: "Increment by step size to animate PWM level transitions." },
    { line: 24, explanation: "Reverse step direction when hitting min/max range." },
    { line: 28, explanation: "Short delay controls fade speed in timeline playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
