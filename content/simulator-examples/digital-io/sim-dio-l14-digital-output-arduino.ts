import type { ProgramExample } from "@/lib/simulator/types";

export const digitalOutputArduinoSimulatorExample: ProgramExample = {
  id: "sim-dio-l14-digital-output-arduino",
  name: "Digital Output (Lesson 14)",
  category: "Digital I/O",
  description:
    "Practice pinMode(), digitalWrite(), and delay() timing by blinking an LED in a beginner-friendly loop.",
  code: `const int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  Serial.println("LED ON");
  delay(1000);

  digitalWrite(ledPin, LOW);
  Serial.println("LED OFF");
  delay(1000);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "LED ON" },
    { kind: "delay", ms: 1000 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "LED OFF" },
    { kind: "delay", ms: 1000 }
  ],
  stepAnnotations: [
    { line: 4, explanation: "Set ledPin as OUTPUT so the board can send ON/OFF signals to the LED." },
    { line: 5, explanation: "Start Serial communication so the simulator can show debug messages." },
    { line: 9, explanation: "Write HIGH to ledPin, which turns the LED ON in this beginner example." },
    { line: 10, explanation: "Print a message to confirm the LED ON action." },
    { line: 11, explanation: "Wait 1000 ms so the ON state is easy to observe." },
    { line: 13, explanation: "Write LOW to ledPin, which turns the LED OFF." },
    { line: 14, explanation: "Print a message to confirm the LED OFF action." },
    { line: 15, explanation: "Wait again before loop() repeats the blink pattern." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};

