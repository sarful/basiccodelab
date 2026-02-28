import type { ProgramExample } from "@/lib/simulator/types";

export const understandingStreamClassSimulatorExample: ProgramExample = {
  id: "sim-sc-l76-understanding-stream-class",
  name: "Stream Class (Lesson 76)",
  category: "Serial Communication",
  description:
    "Practice available(), readStringUntil(), parseInt(), and parseFloat() with command-style serial input.",
  code: `int setPoint = 25;
float gain = 1.5;

void setup() {
  Serial.begin(115200);
  Serial.setTimeout(300);
  Serial.println("Send command format:");
  Serial.println("TEMP 30");
  Serial.println("GAIN 2.25");
}

void loop() {
  if (Serial.available() > 0) {
    String command = Serial.readStringUntil(' ');
    command.trim();

    if (command == "TEMP") {
      int value = Serial.parseInt();
      if (value > 0) {
        setPoint = value;
        Serial.print("Updated setPoint: ");
        Serial.println(setPoint);
      } else {
        Serial.println("Invalid TEMP value");
      }
    } else if (command == "GAIN") {
      float value = Serial.parseFloat();
      if (value > 0.0) {
        gain = value;
        Serial.print("Updated gain: ");
        Serial.println(gain, 2);
      } else {
        Serial.println("Invalid GAIN value");
      }
    } else {
      Serial.print("Unknown command: ");
      Serial.println(command);
    }
  }

  delay(50);
}`,
  instructions: [
    { kind: "setVariable", variable: "setPoint", value: 25 },
    { kind: "setVariable", variable: "gain", value: 1.5 },
    { kind: "serialPrint", message: "Send command format:" },
    { kind: "serialPrint", message: "TEMP 30" },
    { kind: "serialPrint", message: "GAIN 2.25" },
    { kind: "setVariable", variable: "command", value: "TEMP" },
    { kind: "setVariable", variable: "value", value: 30 },
    { kind: "setVariable", variable: "setPoint", value: 30 },
    { kind: "serialPrint", message: "Updated setPoint: 30" },
    { kind: "delay", ms: 50 },
    { kind: "setVariable", variable: "command", value: "GAIN" },
    { kind: "setVariable", variable: "value", value: 2.25 },
    { kind: "setVariable", variable: "gain", value: 2.25 },
    { kind: "serialPrint", message: "Updated gain: 2.25" },
    { kind: "delay", ms: 50 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Start serial communication at 115200 baud." },
    { line: 6, explanation: "Set Stream parse timeout to 300 ms for faster response." },
    { line: 12, explanation: "Check if stream has data before reading." },
    { line: 13, explanation: "Read command token until space using readStringUntil(' ')." },
    { line: 14, explanation: "Trim whitespace/newline so command comparison is reliable." },
    { line: 17, explanation: "parseInt() scans next numeric token from the stream buffer." },
    { line: 19, explanation: "Valid TEMP input updates setPoint and confirms with serial output." },
    { line: 26, explanation: "parseFloat() scans decimal token for GAIN command." },
    { line: 28, explanation: "Valid GAIN input updates gain and prints formatted confirmation." },
    { line: 35, explanation: "Unknown command path gives feedback for debugging input format." },
    { line: 40, explanation: "Small delay reduces loop noise and keeps output readable." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
