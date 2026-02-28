import type { ProgramExample } from "@/lib/simulator/types";

export const usingAbsMathFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l78-using-abs-math-function",
  name: "abs() Math Function (Lesson 78)",
  category: "Math Functions",
  description:
    "Practice abs() with sensor error magnitude, tolerance checks, and LED warning behavior.",
  code: `const int LED_PIN = 2;
int setPoint = 500;
int sensorValue = 460;
int tolerance = 30;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int error = sensorValue - setPoint;
  int distanceFromTarget = abs(error);

  Serial.print("sensorValue: ");
  Serial.print(sensorValue);
  Serial.print(" | setPoint: ");
  Serial.print(setPoint);
  Serial.print(" | abs(error): ");
  Serial.println(distanceFromTarget);

  if (distanceFromTarget > tolerance) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Outside tolerance -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Within tolerance -> LED OFF");
  }

  sensorValue = sensorValue + 15;
  if (sensorValue > 560) {
    sensorValue = 440;
  }

  delay(700);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "setPoint", value: 500 },
    { kind: "setVariable", variable: "sensorValue", value: 460 },
    { kind: "setVariable", variable: "error", value: -40 },
    { kind: "setVariable", variable: "distanceFromTarget", value: 40 },
    { kind: "serialPrint", message: "sensorValue: 460 | setPoint: 500 | abs(error): 40" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Outside tolerance -> LED ON" },
    { kind: "setVariable", variable: "sensorValue", value: 505 },
    { kind: "setVariable", variable: "error", value: 5 },
    { kind: "setVariable", variable: "distanceFromTarget", value: 5 },
    { kind: "serialPrint", message: "sensorValue: 505 | setPoint: 500 | abs(error): 5" },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Within tolerance -> LED OFF" },
    { kind: "delay", ms: 700 }
  ],
  stepAnnotations: [
    { line: 7, explanation: "Configure LED pin as OUTPUT for warning state visualization." },
    { line: 11, explanation: "Compute signed error as sensor minus setPoint." },
    { line: 12, explanation: "Use abs(error) to convert signed error into non-negative magnitude." },
    { line: 14, explanation: "Print current sensor value for comparison and debugging." },
    { line: 18, explanation: "Print absolute error value to observe magnitude-only behavior." },
    { line: 20, explanation: "If absolute error exceeds tolerance, system is outside safe range." },
    { line: 21, explanation: "Turn LED ON to indicate out-of-tolerance condition." },
    { line: 24, explanation: "Otherwise keep LED OFF when value remains within tolerance." },
    { line: 28, explanation: "Update sensorValue to simulate changing measurements over time." },
    { line: 33, explanation: "Delay keeps each cycle readable in timeline and serial monitor." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [{ id: "target-sensor", label: "Target Sensor (simulated)", min: 400, max: 600, initial: 460 }]
  }
};
