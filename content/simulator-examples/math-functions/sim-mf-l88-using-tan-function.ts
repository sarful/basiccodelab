import type { ProgramExample } from "@/lib/simulator/types";

export const usingTanFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l88-using-tan-function",
  name: "tan() Function (Lesson 88)",
  category: "Math Functions",
  description:
    "Practice tangent output with safe angle limits and map clamped values into LED PWM.",
  code: `const int LED_PIN = 2;
float angleRad = -1.30;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Keep angle away from PI/2 singularity.
  angleRad = angleRad + 0.08;
  if (angleRad > 1.30) {
    angleRad = -1.30;
  }

  float slopeLike = tan(angleRad);
  float clamped = constrain(slopeLike, -2.0, 2.0);
  float normalized = (clamped + 2.0) / 4.0;
  int pwmValue = (int)(normalized * 255.0);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("angle(rad): ");
  Serial.print(angleRad, 2);
  Serial.print(" | tan: ");
  Serial.print(slopeLike, 3);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(120);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "angleRad", value: -1.22 },
    { kind: "setVariable", variable: "slopeLike", value: -2.747 },
    { kind: "setVariable", variable: "clamped", value: -2.0 },
    { kind: "setVariable", variable: "normalized", value: 0.0 },
    { kind: "setVariable", variable: "pwmValue", value: 0 },
    { kind: "analogWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "angle(rad): -1.22 | tan: -2.747 | pwm: 0" },
    { kind: "setVariable", variable: "angleRad", value: 0.0 },
    { kind: "setVariable", variable: "slopeLike", value: 0.0 },
    { kind: "setVariable", variable: "clamped", value: 0.0 },
    { kind: "setVariable", variable: "normalized", value: 0.5 },
    { kind: "setVariable", variable: "pwmValue", value: 128 },
    { kind: "analogWrite", pin: 2, value: 128 },
    { kind: "serialPrint", message: "angle(rad): 0.00 | tan: 0.000 | pwm: 128" },
    { kind: "setVariable", variable: "angleRad", value: 1.22 },
    { kind: "setVariable", variable: "slopeLike", value: 2.747 },
    { kind: "setVariable", variable: "clamped", value: 2.0 },
    { kind: "setVariable", variable: "normalized", value: 1.0 },
    { kind: "setVariable", variable: "pwmValue", value: 255 },
    { kind: "analogWrite", pin: 2, value: 255 },
    { kind: "serialPrint", message: "angle(rad): 1.22 | tan: 2.747 | pwm: 255" },
    { kind: "delay", ms: 120 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Configure LED output and serial debug in setup()." },
    { line: 10, explanation: "Increment angle in small steps inside a safe tangent window." },
    { line: 11, explanation: "Reset angle when upper bound is reached to keep loop stable." },
    { line: 15, explanation: "Compute tangent (slope-like ratio) from current angle." },
    { line: 16, explanation: "Clamp tan output to prevent large spikes near unstable regions." },
    { line: 17, explanation: "Normalize clamped range (-2..2) into 0..1 for mapping." },
    { line: 18, explanation: "Scale normalized value into PWM range (0..255)." },
    { line: 19, explanation: "Constrain final PWM to safe hardware bounds." },
    { line: 21, explanation: "Write PWM to LED pin so brightness follows mapped tangent values." },
    { line: 23, explanation: "Print angle, tan output, and PWM for easy debugging." },
    { line: 31, explanation: "Delay controls update speed and readability in timeline playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
