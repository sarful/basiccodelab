import type { ProgramExample } from "@/lib/simulator/types";

export const usingShiftOutAdvancedIoSimulatorExample: ProgramExample = {
  id: "sim-aio-l101-using-shiftout",
  name: "shiftOut() Advanced I/O (Lesson 101)",
  category: "Advanced I/O",
  description:
    "Practice serial byte output flow with latch control, pattern switching, and shift-register style output behavior.",
  code: `const int DATA_PIN = 23;
const int CLOCK_PIN = 18;
const int LATCH_PIN = 5;

byte patternA = B10101010;
byte patternB = B01010101;

void setup() {
  pinMode(DATA_PIN, OUTPUT);
  pinMode(CLOCK_PIN, OUTPUT);
  pinMode(LATCH_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(LATCH_PIN, LOW);
  shiftOut(DATA_PIN, CLOCK_PIN, MSBFIRST, patternA);
  digitalWrite(LATCH_PIN, HIGH);
  Serial.println("Sent patternA");
  delay(500);

  digitalWrite(LATCH_PIN, LOW);
  shiftOut(DATA_PIN, CLOCK_PIN, MSBFIRST, patternB);
  digitalWrite(LATCH_PIN, HIGH);
  Serial.println("Sent patternB");
  delay(500);
}`,
  instructions: [
    { kind: "pinMode", pin: 23, mode: "OUTPUT" },
    { kind: "pinMode", pin: 18, mode: "OUTPUT" },
    { kind: "pinMode", pin: 5, mode: "OUTPUT" },
    { kind: "readSensor", sensorId: "patternByte", variable: "patternByte" },
    { kind: "analogWrite", pin: 2, value: { var: "patternByte" } },
    { kind: "serialPrint", message: "shiftOut sent: {{patternByte}}" },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 8, explanation: "Configure DATA, CLOCK, and LATCH pins as digital outputs." },
    { line: 15, explanation: "Latch LOW prepares shift register to receive a new serial byte." },
    { line: 16, explanation: "shiftOut sends 8 bits using clock pulses in MSBFIRST order." },
    { line: 17, explanation: "Latch HIGH applies the transmitted byte to register outputs." },
    { line: 18, explanation: "Serial log confirms which pattern was transmitted." },
    { line: 19, explanation: "Delay keeps output pattern changes readable in sequence." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "ShiftOut Activity LED", color: "#F59E0B" }],
    sensors: [{ id: "patternByte", label: "Output Byte Pattern", min: 0, max: 255, initial: 170 }]
  }
};
