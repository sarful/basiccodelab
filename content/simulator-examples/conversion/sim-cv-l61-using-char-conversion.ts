import type { ProgramExample } from "@/lib/simulator/types";

export const usingCharConversionSimulatorExample: ProgramExample = {
  id: "sim-cv-l61-using-char-conversion",
  name: "Using char() Conversion (Lesson 61)",
  category: "Conversion",
  description:
    "Practice char() conversion from numeric codes to characters and inspect text output behavior in Serial logs.",
  code: `const int LED_PIN = 2;

int asciiA = 65;
int asciiZ = 90;
int digitCode = 51;
int symbolCode = 35;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  char letterA = char(asciiA);
  char letterZ = char(asciiZ);
  char digit = char(digitCode);
  char symbol = char(symbolCode);

  if (letterA == 'A') {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("char(65)=");
  Serial.print(letterA);
  Serial.print(", char(90)=");
  Serial.print(letterZ);
  Serial.print(", char(51)=");
  Serial.print(digit);
  Serial.print(", char(35)=");
  Serial.println(symbol);

  delay(800);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "asciiA", value: 65 },
    { kind: "setVariable", variable: "asciiZ", value: 90 },
    { kind: "setVariable", variable: "digitCode", value: 51 },
    { kind: "setVariable", variable: "symbolCode", value: 35 },
    { kind: "setVariable", variable: "letterA", value: "A" },
    { kind: "setVariable", variable: "letterZ", value: "Z" },
    { kind: "setVariable", variable: "digit", value: "3" },
    { kind: "setVariable", variable: "symbol", value: "#" },
    {
      kind: "digitalWriteIfVarEquals",
      pin: 2,
      variable: "letterA",
      equals: "A",
      thenValue: 1,
      elseValue: 0
    },
    { kind: "serialPrint", message: "char(65)={{letterA}}, char(90)={{letterZ}}, char(51)={{digit}}, char(35)={{symbol}}" },
    { kind: "delay", ms: 800 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "char(asciiA) converts 65 to character 'A'." },
    { line: 13, explanation: "char(asciiZ) converts 90 to character 'Z'." },
    { line: 14, explanation: "char(51) maps to digit character '3', not numeric 3." },
    { line: 15, explanation: "char(35) maps to symbol '#' for text/protocol style output." },
    { line: 17, explanation: "LED turns ON when converted char matches 'A' literal." },
    { line: 24, explanation: "Serial prints converted character results for validation." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
