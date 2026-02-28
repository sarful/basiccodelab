import type { ProgramExample } from "@/lib/simulator/types";

export const usingMapFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l80-using-map-function",
  name: "map() Function (Lesson 80)",
  category: "Math Functions",
  description:
    "Practice scaling sensor values with map() and safe PWM output using constrain().",
  code: `const int LED_PIN = 2;
int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulated sensor value sweep from 0 to 4095.
  sensorValue = sensorValue + 350;
  if (sensorValue > 4095) {
    sensorValue = 0;
  }

  int pwmValue = map(sensorValue, 0, 4095, 0, 255);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensorValue: ");
  Serial.print(sensorValue);
  Serial.print(" | mapped pwm: ");
  Serial.println(pwmValue);

  delay(600);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "sensorValue", value: 0 },
    { kind: "setVariable", variable: "pwmValue", value: 0 },
    { kind: "analogWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "sensorValue: 0 | mapped pwm: 0" },
    { kind: "setVariable", variable: "sensorValue", value: 2048 },
    { kind: "setVariable", variable: "pwmValue", value: 127 },
    { kind: "analogWrite", pin: 2, value: 127 },
    { kind: "serialPrint", message: "sensorValue: 2048 | mapped pwm: 127" },
    { kind: "setVariable", variable: "sensorValue", value: 4095 },
    { kind: "setVariable", variable: "pwmValue", value: 255 },
    { kind: "analogWrite", pin: 2, value: 255 },
    { kind: "serialPrint", message: "sensorValue: 4095 | mapped pwm: 255" },
    { kind: "delay", ms: 600 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Initialize LED pin for PWM output updates." },
    { line: 11, explanation: "Simulate changing sensor input over ADC-like range." },
    { line: 16, explanation: "map() scales sensorValue from 0..4095 into 0..255." },
    { line: 17, explanation: "constrain() keeps mapped value within safe PWM bounds." },
    { line: 19, explanation: "Apply mapped PWM value to LED pin." },
    { line: 21, explanation: "Print raw sensor input for scaling visibility." },
    { line: 23, explanation: "Print mapped PWM output for verification." },
    { line: 26, explanation: "Delay keeps value transitions readable in simulator timeline." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [{ id: "adc-sensor", label: "ADC Sensor (simulated)", min: 0, max: 4095, initial: 0 }]
  }
};
