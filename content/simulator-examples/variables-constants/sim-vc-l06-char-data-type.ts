import type { ProgramExample } from "@/lib/simulator/types";

export const charDataTypeSimulatorExample: ProgramExample = {
  id: "sim-vc-l06-char-data-type",
  name: "char Data Type (Lesson 6)",
  category: "Variables & Constants",
  description:
    "Practice char variables as single-character labels and status markers while blinking an LED.",
  code: `char ledLabel = 'A';
char statusChar = 'O';   // O = ON, F = OFF
char newlineChar = '\\n';

void setup() {
  Serial.begin(115200);
  pinMode(2, OUTPUT);
}

void loop() {
  digitalWrite(2, HIGH);
  statusChar = 'O';
  Serial.println("LED ON");
  delay(500);

  digitalWrite(2, LOW);
  statusChar = 'F';
  Serial.println("LED OFF");
  delay(500);
}`,
  instructions: [
    { kind: "setVariable", variable: "ledLabel", value: "A" },
    { kind: "setVariable", variable: "statusChar", value: "O" },
    { kind: "setVariable", variable: "newlineChar", value: "\\n" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "setVariable", variable: "statusChar", value: "O" },
    { kind: "serialPrint", message: "LED ON" },
    { kind: "delay", ms: 500 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "setVariable", variable: "statusChar", value: "F" },
    { kind: "serialPrint", message: "LED OFF" },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create a char label and store the single character 'A'." },
    { line: 2, explanation: "Create a char status marker and start with 'O' (ON)." },
    { line: 3, explanation: "Store a special newline character in a char variable." },
    { line: 6, explanation: "Start serial communication for debug messages." },
    { line: 7, explanation: "Set GPIO 2 as an output for the LED." },
    { line: 11, explanation: "Turn the LED ON." },
    { line: 12, explanation: "Update statusChar to 'O' to represent the ON state." },
    { line: 13, explanation: "Print LED ON to the Serial Monitor." },
    { line: 14, explanation: "Wait 500 ms so the ON state is visible." },
    { line: 16, explanation: "Turn the LED OFF." },
    { line: 17, explanation: "Update statusChar to 'F' to represent the OFF state." },
    { line: 18, explanation: "Print LED OFF to the Serial Monitor." },
    { line: 19, explanation: "Wait 500 ms before the loop repeats." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
