import type { ProgramExample } from "@/lib/simulator/types";

export const usingCosFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l86-using-cos-function",
  name: "cos() Function (Lesson 86)",
  category: "Math Functions",
  description:
    "Practice cosine wave generation and map smooth periodic values to LED PWM brightness.",
  code: `const int LED_PIN = 2;
float angleRad = 0.0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  angleRad = angleRad + 0.25;
  if (angleRad > 6.283185) { // 2 * PI
    angleRad = 0.0;
  }

  float wave = cos(angleRad); // -1.0 to 1.0
  float normalized = (wave + 1.0) * 0.5; // 0.0 to 1.0
  int pwmValue = (int)(normalized * 255.0);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("angle(rad): ");
  Serial.print(angleRad, 2);
  Serial.print(" | cos: ");
  Serial.print(wave, 3);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(120);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "angleRad", value: 0.25 },
    { kind: "setVariable", variable: "wave", value: 0.969 },
    { kind: "setVariable", variable: "normalized", value: 0.985 },
    { kind: "setVariable", variable: "pwmValue", value: 251 },
    { kind: "analogWrite", pin: 2, value: 251 },
    { kind: "serialPrint", message: "angle(rad): 0.25 | cos: 0.969 | pwm: 251" },
    { kind: "setVariable", variable: "angleRad", value: 1.57 },
    { kind: "setVariable", variable: "wave", value: 0.001 },
    { kind: "setVariable", variable: "normalized", value: 0.500 },
    { kind: "setVariable", variable: "pwmValue", value: 128 },
    { kind: "analogWrite", pin: 2, value: 128 },
    { kind: "serialPrint", message: "angle(rad): 1.57 | cos: 0.001 | pwm: 128" },
    { kind: "setVariable", variable: "angleRad", value: 3.14 },
    { kind: "setVariable", variable: "wave", value: -1.0 },
    { kind: "setVariable", variable: "normalized", value: 0.0 },
    { kind: "setVariable", variable: "pwmValue", value: 0 },
    { kind: "analogWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "angle(rad): 3.14 | cos: -1.000 | pwm: 0" },
    { kind: "delay", ms: 120 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Initialize LED pin and serial output in setup()." },
    { line: 10, explanation: "Increment angle in radians to move along the cosine wave." },
    { line: 11, explanation: "Wrap angle after one full cycle (2*PI) to repeat forever." },
    { line: 15, explanation: "cos(angleRad) returns a smooth value in the range -1 to 1." },
    { line: 16, explanation: "Normalize cosine output so it fits hardware-friendly 0 to 1 range." },
    { line: 17, explanation: "Scale normalized value into PWM range 0 to 255." },
    { line: 18, explanation: "Constrain keeps PWM safe even if calculations drift." },
    { line: 20, explanation: "Write PWM to LED for smooth breathing brightness effect." },
    { line: 22, explanation: "Print angle, cosine, and PWM to inspect the math pipeline." },
    { line: 30, explanation: "Delay controls update speed and visible smoothness." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
