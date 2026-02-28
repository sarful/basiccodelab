import type { ProgramExample } from "@/lib/simulator/types";

export const usingShiftInAdvancedIoSimulatorExample: ProgramExample = {
  id: "sim-aio-l100-using-shiftin",
  name: "shiftIn() Advanced I/O (Lesson 100)",
  category: "Advanced I/O",
  description:
    "Practice shiftIn()-style serial byte capture, bit-order awareness, and binary/decimal output interpretation.",
  code: `const int DATA_PIN = 19;
const int CLOCK_PIN = 18;
const int LATCH_PIN = 5;

void setup() {
  pinMode(DATA_PIN, INPUT);
  pinMode(CLOCK_PIN, OUTPUT);
  pinMode(LATCH_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(LATCH_PIN, LOW);
  delayMicroseconds(5);
  digitalWrite(LATCH_PIN, HIGH);

  byte sensorByte = shiftIn(DATA_PIN, CLOCK_PIN, MSBFIRST);

  Serial.print("Raw bits: ");
  Serial.println(sensorByte, BIN);
  Serial.print("Decimal value: ");
  Serial.println(sensorByte);

  delay(300);
}`,
  instructions: [
    { kind: "pinMode", pin: 19, mode: "INPUT" },
    { kind: "pinMode", pin: 18, mode: "OUTPUT" },
    { kind: "pinMode", pin: 5, mode: "OUTPUT" },
    { kind: "readSensor", sensorId: "shiftByte", variable: "sensorByte" },
    { kind: "setVariable", variable: "bit0", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Raw bits: {{sensorByte}}" },
    { kind: "serialPrint", message: "Decimal value: {{sensorByte}}" },
    { kind: "delay", ms: 300 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Configure data input plus clock/latch outputs for serial read flow." },
    { line: 12, explanation: "Latch pulse captures current external parallel input states." },
    { line: 16, explanation: "shiftIn() reads 8 bits using clock pulses and builds one byte." },
    { line: 19, explanation: "Serial output prints raw captured value for debugging." },
    { line: 23, explanation: "Delay keeps updates readable and stable in continuous loop execution." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Read Activity LED", color: "#F59E0B" }],
    sensors: [{ id: "shiftByte", label: "Shift Register Byte", min: 0, max: 255, initial: 90 }]
  }
};
