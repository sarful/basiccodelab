import type { ProgramExample } from "@/lib/simulator/types";

export const usingAnalogWritePwmOutputSimulatorExample: ProgramExample = {
  id: "sim-aio-l71-using-analogwrite-pwm-output",
  name: "Using analogWrite() for PWM Output (Lesson 71)",
  category: "Analog I/O",
  description:
    "Practice PWM brightness control with analogWrite(), including fade up/down using step changes.",
  code: `const int LED_PIN = 2;
int brightness = 0;
int stepValue = 25;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  analogWrite(LED_PIN, brightness);

  Serial.print("brightness=");
  Serial.println(brightness);

  brightness = brightness + stepValue;

  if (brightness >= 255 || brightness <= 0) {
    stepValue = -stepValue;
  }

  delay(120);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "brightness", value: 0 },
    { kind: "setVariable", variable: "stepValue", value: 25 },
    { kind: "analogWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "brightness=0" },
    { kind: "delay", ms: 120 },
    { kind: "setVariable", variable: "brightness", value: 25 },
    { kind: "analogWrite", pin: 2, value: 25 },
    { kind: "serialPrint", message: "brightness=25" },
    { kind: "delay", ms: 120 },
    { kind: "setVariable", variable: "brightness", value: 250 },
    { kind: "analogWrite", pin: 2, value: 250 },
    { kind: "serialPrint", message: "brightness=250" },
    { kind: "setVariable", variable: "brightness", value: 255 },
    { kind: "setVariable", variable: "stepValue", value: -25 },
    { kind: "delay", ms: 120 }
  ],
  stepAnnotations: [
    { line: 11, explanation: "analogWrite sets PWM duty level based on brightness value." },
    { line: 13, explanation: "Serial output helps track each PWM level update." },
    { line: 16, explanation: "Brightness steps upward or downward each loop cycle." },
    { line: 18, explanation: "At range edges, step direction flips for fade reversal." },
    { line: 22, explanation: "Short delay controls fade speed and smoothness." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
