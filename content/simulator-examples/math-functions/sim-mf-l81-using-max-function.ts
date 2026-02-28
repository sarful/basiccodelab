import type { ProgramExample } from "@/lib/simulator/types";

export const usingMaxFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l81-using-max-function",
  name: "max() Function (Lesson 81)",
  category: "Math Functions",
  description:
    "Practice max() comparison with dual sensor values and map the selected maximum to PWM output.",
  code: `const int LED_PIN = 2;
int sensorA = 320;
int sensorB = 450;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate changing sensor values.
  sensorA = sensorA + 40;
  sensorB = sensorB - 25;

  if (sensorA > 700) sensorA = 250;
  if (sensorB < 180) sensorB = 520;

  int selectedValue = max(sensorA, sensorB);
  int pwmValue = map(selectedValue, 0, 700, 0, 255);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensorA: ");
  Serial.print(sensorA);
  Serial.print(" | sensorB: ");
  Serial.print(sensorB);
  Serial.print(" | max: ");
  Serial.print(selectedValue);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "sensorA", value: 320 },
    { kind: "setVariable", variable: "sensorB", value: 450 },
    { kind: "setVariable", variable: "selectedValue", value: 450 },
    { kind: "setVariable", variable: "pwmValue", value: 163 },
    { kind: "analogWrite", pin: 2, value: 163 },
    { kind: "serialPrint", message: "sensorA: 320 | sensorB: 450 | max: 450 | pwm: 163" },
    { kind: "setVariable", variable: "sensorA", value: 600 },
    { kind: "setVariable", variable: "sensorB", value: 280 },
    { kind: "setVariable", variable: "selectedValue", value: 600 },
    { kind: "setVariable", variable: "pwmValue", value: 218 },
    { kind: "analogWrite", pin: 2, value: 218 },
    { kind: "serialPrint", message: "sensorA: 600 | sensorB: 280 | max: 600 | pwm: 218" },
    { kind: "delay", ms: 700 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Initialize LED pin for PWM output." },
    { line: 11, explanation: "Update sensorA and sensorB to simulate dynamic input values." },
    { line: 16, explanation: "max(sensorA, sensorB) selects the larger reading this cycle." },
    { line: 17, explanation: "Map selected maximum from 0..700 into PWM range 0..255." },
    { line: 18, explanation: "Constrain mapped PWM value to safe hardware range." },
    { line: 20, explanation: "Write final PWM value to LED output pin." },
    { line: 22, explanation: "Print both sensors and selected max for comparison debugging." },
    { line: 30, explanation: "Delay keeps each comparison cycle readable in the simulator timeline." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [
      { id: "sensor-a", label: "Sensor A (simulated)", min: 200, max: 700, initial: 320 },
      { id: "sensor-b", label: "Sensor B (simulated)", min: 180, max: 520, initial: 450 }
    ]
  }
};
