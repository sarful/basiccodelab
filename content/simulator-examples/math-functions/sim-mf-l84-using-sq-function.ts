import type { ProgramExample } from "@/lib/simulator/types";

export const usingSqFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l84-using-sq-function",
  name: "sq() Function (Lesson 84)",
  category: "Math Functions",
  description:
    "Practice sq() to amplify error magnitude and drive LED intensity with squared response.",
  code: `const int LED_PIN = 2;
int setPoint = 500;
int sensorValue = 430;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate changing sensor value.
  sensorValue = sensorValue + 35;
  if (sensorValue > 620) {
    sensorValue = 380;
  }

  int error = sensorValue - setPoint;
  long errorSquared = sq(error);

  // Convert squared error into a PWM-like indicator.
  int pwmValue = (int)(errorSquared / 20);
  pwmValue = constrain(pwmValue, 0, 255);
  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensor: ");
  Serial.print(sensorValue);
  Serial.print(" | error: ");
  Serial.print(error);
  Serial.print(" | sq(error): ");
  Serial.print(errorSquared);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "sensorValue", value: 430 },
    { kind: "setVariable", variable: "error", value: -70 },
    { kind: "setVariable", variable: "errorSquared", value: 4900 },
    { kind: "setVariable", variable: "pwmValue", value: 245 },
    { kind: "analogWrite", pin: 2, value: 245 },
    { kind: "serialPrint", message: "sensor: 430 | error: -70 | sq(error): 4900 | pwm: 245" },
    { kind: "setVariable", variable: "sensorValue", value: 510 },
    { kind: "setVariable", variable: "error", value: 10 },
    { kind: "setVariable", variable: "errorSquared", value: 100 },
    { kind: "setVariable", variable: "pwmValue", value: 5 },
    { kind: "analogWrite", pin: 2, value: 5 },
    { kind: "serialPrint", message: "sensor: 510 | error: 10 | sq(error): 100 | pwm: 5" },
    { kind: "delay", ms: 700 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Initialize LED pin for PWM-based error visualization." },
    { line: 11, explanation: "Update sensor input in a repeating range for demo behavior." },
    { line: 16, explanation: "Compute signed error relative to target setPoint." },
    { line: 17, explanation: "sq(error) squares error and emphasizes larger deviation." },
    { line: 20, explanation: "Scale squared error into PWM-friendly output range." },
    { line: 21, explanation: "Clamp PWM result to safe hardware bounds." },
    { line: 22, explanation: "Write final PWM value to LED output." },
    { line: 24, explanation: "Print full error pipeline for debugging and learning." },
    { line: 32, explanation: "Delay keeps each cycle readable in simulator playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [{ id: "error-sensor", label: "Error Sensor (simulated)", min: 380, max: 620, initial: 430 }]
  }
};
