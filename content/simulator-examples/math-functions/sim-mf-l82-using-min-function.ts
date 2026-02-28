import type { ProgramExample } from "@/lib/simulator/types";

export const usingMinFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l82-using-min-function",
  name: "min() Function (Lesson 82)",
  category: "Math Functions",
  description:
    "Practice min() comparison with dual sensor values and map the selected minimum to PWM output.",
  code: `const int LED_PIN = 2;
int sensorA = 620;
int sensorB = 480;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate changing sensor values.
  sensorA = sensorA - 35;
  sensorB = sensorB + 30;

  if (sensorA < 180) sensorA = 650;
  if (sensorB > 700) sensorB = 260;

  int selectedValue = min(sensorA, sensorB);
  int pwmValue = map(selectedValue, 0, 700, 0, 255);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensorA: ");
  Serial.print(sensorA);
  Serial.print(" | sensorB: ");
  Serial.print(sensorB);
  Serial.print(" | min: ");
  Serial.print(selectedValue);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "sensorA", value: 620 },
    { kind: "setVariable", variable: "sensorB", value: 480 },
    { kind: "setVariable", variable: "selectedValue", value: 480 },
    { kind: "setVariable", variable: "pwmValue", value: 174 },
    { kind: "analogWrite", pin: 2, value: 174 },
    { kind: "serialPrint", message: "sensorA: 620 | sensorB: 480 | min: 480 | pwm: 174" },
    { kind: "setVariable", variable: "sensorA", value: 260 },
    { kind: "setVariable", variable: "sensorB", value: 640 },
    { kind: "setVariable", variable: "selectedValue", value: 260 },
    { kind: "setVariable", variable: "pwmValue", value: 94 },
    { kind: "analogWrite", pin: 2, value: 94 },
    { kind: "serialPrint", message: "sensorA: 260 | sensorB: 640 | min: 260 | pwm: 94" },
    { kind: "delay", ms: 700 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Initialize LED pin for PWM output updates." },
    { line: 11, explanation: "Update both sensor values to simulate changing measurements." },
    { line: 16, explanation: "min(sensorA, sensorB) selects the smaller reading." },
    { line: 17, explanation: "Map selected minimum from 0..700 into PWM 0..255 range." },
    { line: 18, explanation: "Constrain mapped PWM value to safe output limits." },
    { line: 20, explanation: "Write final PWM value to LED output." },
    { line: 22, explanation: "Print source values and selected minimum for debugging." },
    { line: 30, explanation: "Delay keeps each cycle readable in timeline playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [
      { id: "sensor-a", label: "Sensor A (simulated)", min: 180, max: 650, initial: 620 },
      { id: "sensor-b", label: "Sensor B (simulated)", min: 260, max: 700, initial: 480 }
    ]
  }
};
