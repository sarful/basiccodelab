import type { ProgramExample } from "@/lib/simulator/types";

export const usingSerialCommunicationSimulatorExample: ProgramExample = {
  id: "sim-sc-l75-using-serial-communication",
  name: "Serial Communication (Lesson 75)",
  category: "Serial Communication",
  description:
    "Practice Serial.begin(), Serial.available(), Serial.read(), and command-based LED control using serial input.",
  code: `const int LED_PIN = 2;
char incomingChar = '\\0';
bool ledState = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
  Serial.println("Serial ready. Send: '1' to turn LED ON, '0' to turn LED OFF.");
}

void loop() {
  if (Serial.available() > 0) {
    incomingChar = Serial.read();

    if (incomingChar == '1') {
      ledState = true;
      digitalWrite(LED_PIN, HIGH);
      Serial.println("LED is ON");
    } else if (incomingChar == '0') {
      ledState = false;
      digitalWrite(LED_PIN, LOW);
      Serial.println("LED is OFF");
    } else {
      Serial.print("Unknown input: ");
      Serial.println(incomingChar);
    }
  }

  delay(50);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial ready. Send: '1' to turn LED ON, '0' to turn LED OFF." },
    { kind: "setVariable", variable: "incomingChar", value: "1" },
    { kind: "setVariable", variable: "ledState", value: true },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "LED is ON" },
    { kind: "delay", ms: 50 },
    { kind: "setVariable", variable: "incomingChar", value: "0" },
    { kind: "setVariable", variable: "ledState", value: false },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "LED is OFF" },
    { kind: "delay", ms: 50 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Configure LED pin for output control." },
    { line: 7, explanation: "Start serial communication at 115200 baud." },
    { line: 8, explanation: "Print startup instructions so user knows valid commands." },
    { line: 12, explanation: "Check whether at least one input byte is available." },
    { line: 13, explanation: "Read one byte from serial buffer into incomingChar." },
    { line: 15, explanation: "If input is '1', set ledState true and turn LED ON." },
    { line: 18, explanation: "Print confirmation: LED is ON." },
    { line: 19, explanation: "If input is '0', set ledState false and turn LED OFF." },
    { line: 22, explanation: "Print confirmation: LED is OFF." },
    { line: 24, explanation: "For any other input, print an Unknown input message." },
    { line: 29, explanation: "Small delay keeps loop stable and avoids excessive serial spam." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
