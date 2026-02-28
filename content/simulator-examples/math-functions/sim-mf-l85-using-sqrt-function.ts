import type { ProgramExample } from "@/lib/simulator/types";

export const usingSqrtFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l85-using-sqrt-function",
  name: "sqrt() Function (Lesson 85)",
  category: "Math Functions",
  description:
    "Practice sqrt() magnitude calculations from two-axis values and observe mapped PWM output.",
  code: `const int LED_PIN = 2;
float axisX = 0.0;
float axisY = 0.0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulated 2D input movement.
  axisX = axisX + 0.8;
  axisY = axisY + 0.5;
  if (axisX > 8.0) axisX = 0.0;
  if (axisY > 8.0) axisY = 0.0;

  float magnitude = sqrt(axisX * axisX + axisY * axisY);
  int pwmValue = (int)(magnitude * 30.0);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("x: ");
  Serial.print(axisX, 2);
  Serial.print(" | y: ");
  Serial.print(axisY, 2);
  Serial.print(" | sqrt(x^2+y^2): ");
  Serial.print(magnitude, 3);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "axisX", value: 1.6 },
    { kind: "setVariable", variable: "axisY", value: 1.0 },
    { kind: "setVariable", variable: "magnitude", value: 1.887 },
    { kind: "setVariable", variable: "pwmValue", value: 56 },
    { kind: "analogWrite", pin: 2, value: 56 },
    { kind: "serialPrint", message: "x: 1.60 | y: 1.00 | sqrt(x^2+y^2): 1.887 | pwm: 56" },
    { kind: "setVariable", variable: "axisX", value: 5.6 },
    { kind: "setVariable", variable: "axisY", value: 3.5 },
    { kind: "setVariable", variable: "magnitude", value: 6.604 },
    { kind: "setVariable", variable: "pwmValue", value: 198 },
    { kind: "analogWrite", pin: 2, value: 198 },
    { kind: "serialPrint", message: "x: 5.60 | y: 3.50 | sqrt(x^2+y^2): 6.604 | pwm: 198" },
    { kind: "delay", ms: 700 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Initialize LED pin for PWM output updates." },
    { line: 11, explanation: "Update x and y components to simulate movement." },
    { line: 16, explanation: "Compute squared-sum magnitude formula." },
    { line: 17, explanation: "Scale linear magnitude to PWM range." },
    { line: 18, explanation: "Constrain PWM output to safe hardware limits." },
    { line: 20, explanation: "Write final PWM value to LED output pin." },
    { line: 22, explanation: "Print axis values and root magnitude for debugging." },
    { line: 30, explanation: "Delay keeps transitions readable in simulator timeline." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [
      { id: "axis-x", label: "Axis X (simulated)", min: 0, max: 8, initial: 0 },
      { id: "axis-y", label: "Axis Y (simulated)", min: 0, max: 8, initial: 0 }
    ]
  }
};
