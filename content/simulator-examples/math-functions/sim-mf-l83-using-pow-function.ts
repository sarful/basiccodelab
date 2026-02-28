import type { ProgramExample } from "@/lib/simulator/types";

export const usingPowFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l83-using-pow-function",
  name: "pow() Function (Lesson 83)",
  category: "Math Functions",
  description:
    "Practice exponent-based curve shaping with pow() and observe non-linear PWM output changes.",
  code: `const int LED_PIN = 2;
float sensorNormalized = 0.0; // 0.0 to 1.0

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate normalized sensor increase.
  sensorNormalized = sensorNormalized + 0.12;
  if (sensorNormalized > 1.0) {
    sensorNormalized = 0.0;
  }

  // Apply non-linear response curve with exponent.
  float curved = pow(sensorNormalized, 2.0); // square curve
  int pwmValue = (int)(curved * 255.0);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensor: ");
  Serial.print(sensorNormalized, 2);
  Serial.print(" | pow(sensor,2): ");
  Serial.print(curved, 3);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "sensorNormalized", value: 0.2 },
    { kind: "setVariable", variable: "curved", value: 0.04 },
    { kind: "setVariable", variable: "pwmValue", value: 10 },
    { kind: "analogWrite", pin: 2, value: 10 },
    { kind: "serialPrint", message: "sensor: 0.20 | pow(sensor,2): 0.040 | pwm: 10" },
    { kind: "setVariable", variable: "sensorNormalized", value: 0.8 },
    { kind: "setVariable", variable: "curved", value: 0.64 },
    { kind: "setVariable", variable: "pwmValue", value: 163 },
    { kind: "analogWrite", pin: 2, value: 163 },
    { kind: "serialPrint", message: "sensor: 0.80 | pow(sensor,2): 0.640 | pwm: 163" },
    { kind: "delay", ms: 700 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Initialize LED pin for PWM output control." },
    { line: 11, explanation: "Update normalized sensor input in small increments." },
    { line: 16, explanation: "pow(sensorNormalized, 2.0) applies a square response curve." },
    { line: 17, explanation: "Scale curved floating value to PWM range 0..255." },
    { line: 18, explanation: "Constrain PWM result to safe hardware output bounds." },
    { line: 20, explanation: "Write final PWM value to LED pin." },
    { line: 22, explanation: "Print normalized input value for curve comparison." },
    { line: 24, explanation: "Print curved pow() result to observe non-linear transformation." },
    { line: 30, explanation: "Delay makes each update cycle easier to follow in timeline." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [{ id: "normalized-sensor", label: "Normalized Sensor (simulated)", min: 0, max: 1, initial: 0 }]
  }
};
