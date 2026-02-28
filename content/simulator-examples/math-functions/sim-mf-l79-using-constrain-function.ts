import type { ProgramExample } from "@/lib/simulator/types";

export const usingConstrainFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l79-using-constrain-function",
  name: "constrain() Function (Lesson 79)",
  category: "Math Functions",
  description:
    "Practice clamping sensor values with constrain() before mapping to safe PWM output.",
  code: `const int LED_PIN = 2;
int rawSensor = -120;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate noisy/out-of-range sensor values.
  rawSensor = rawSensor + 180;
  if (rawSensor > 1200) {
    rawSensor = -150;
  }

  int safeSensor = constrain(rawSensor, 0, 1023);
  int pwmValue = map(safeSensor, 0, 1023, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("rawSensor: ");
  Serial.print(rawSensor);
  Serial.print(" | safeSensor: ");
  Serial.print(safeSensor);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "rawSensor", value: -120 },
    { kind: "setVariable", variable: "safeSensor", value: 0 },
    { kind: "setVariable", variable: "pwmValue", value: 0 },
    { kind: "analogWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "rawSensor: -120 | safeSensor: 0 | pwm: 0" },
    { kind: "setVariable", variable: "rawSensor", value: 640 },
    { kind: "setVariable", variable: "safeSensor", value: 640 },
    { kind: "setVariable", variable: "pwmValue", value: 159 },
    { kind: "analogWrite", pin: 2, value: 159 },
    { kind: "serialPrint", message: "rawSensor: 640 | safeSensor: 640 | pwm: 159" },
    { kind: "delay", ms: 700 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Configure LED pin for PWM output behavior." },
    { line: 11, explanation: "Simulate changing raw sensor value that can exceed valid range." },
    { line: 16, explanation: "constrain() clamps rawSensor into safe range 0..1023." },
    { line: 17, explanation: "map() converts clamped sensor value to PWM range 0..255." },
    { line: 19, explanation: "Write safe PWM value to LED output pin." },
    { line: 21, explanation: "Print raw input value for debugging and tuning." },
    { line: 23, explanation: "Print constrained value to confirm clamping behavior." },
    { line: 25, explanation: "Print final PWM value used by hardware output." },
    { line: 28, explanation: "Delay keeps each cycle clear during step playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [{ id: "noisy-sensor", label: "Noisy Sensor (simulated)", min: -150, max: 1200, initial: -120 }]
  }
};
