import type { ProgramExample } from "@/lib/simulator/types";

export const usingBitwiseAndOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l56-using-bitwise-and-operator",
  name: "Using & Bitwise AND Operator (Lesson 56)",
  category: "Operators",
  description:
    "Practice bitwise AND masking with two flag snapshots so you can compare ON/OFF bit extraction in one timeline.",
  code: `const int LED_PIN = 2;
byte flags = 0b10110010;
const byte LED_ENABLE_MASK = 0b00000010;
const byte SENSOR_READY_MASK = 0b00100000;
const byte ERROR_MASK = 0b00010000;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  byte ledEnabled = flags & LED_ENABLE_MASK;
  byte sensorReady = flags & SENSOR_READY_MASK;
  byte errorState = flags & ERROR_MASK;

  if (ledEnabled) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("flags=");
  Serial.print(flags, BIN);
  Serial.print(", ledEnabled=");
  Serial.print(ledEnabled ? 1 : 0);
  Serial.print(", sensorReady=");
  Serial.print(sensorReady ? 1 : 0);
  Serial.print(", errorState=");
  Serial.println(errorState ? 1 : 0);

  delay(700);

  if (flags == 0b10110010) {
    flags = 0b10000000;
  } else {
    flags = 0b10110010;
  }
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "flags", value: 178 },
    { kind: "setVariable", variable: "ledEnabled", value: 2 },
    { kind: "setVariable", variable: "sensorReady", value: 32 },
    { kind: "setVariable", variable: "errorState", value: 16 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    {
      kind: "serialPrint",
      message: "flags=10110010, ledEnabled=1, sensorReady=1, errorState=1"
    },
    { kind: "delay", ms: 700 },
    { kind: "setVariable", variable: "flags", value: 128 },
    { kind: "setVariable", variable: "ledEnabled", value: 0 },
    { kind: "setVariable", variable: "sensorReady", value: 0 },
    { kind: "setVariable", variable: "errorState", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    {
      kind: "serialPrint",
      message: "flags=10000000, ledEnabled=0, sensorReady=0, errorState=0"
    },
    { kind: "delay", ms: 700 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Mask 00000010 keeps only the LED-enable bit from flags." },
    { line: 13, explanation: "Mask 00100000 checks whether sensor-ready bit is active." },
    { line: 14, explanation: "Mask 00010000 checks whether error bit is active." },
    { line: 16, explanation: "Non-zero ledEnabled means LED-enable bit is ON." },
    { line: 17, explanation: "LED turns ON when extracted ledEnabled bit is true." },
    { line: 19, explanation: "LED turns OFF when extracted ledEnabled bit is zero." },
    { line: 22, explanation: "Serial starts printing a full debug snapshot of the packed flags." },
    { line: 29, explanation: "Serial shows extracted bits as 1/0 so bit-mask results are explicit." },
    { line: 31, explanation: "Delay creates visible spacing between two flag snapshots." },
    { line: 33, explanation: "Flags switch to 10000000 so masked bits become zero in next cycle." },
    { line: 35, explanation: "Else branch restores 10110010 so learners can compare both states repeatedly." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
