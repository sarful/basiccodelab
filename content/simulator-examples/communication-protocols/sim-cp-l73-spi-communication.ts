import type { ProgramExample } from "@/lib/simulator/types";

export const spiCommunicationSimulatorExample: ProgramExample = {
  id: "sim-cp-l73-spi-communication",
  name: "SPI Communication (Lesson 73)",
  category: "Communication Protocols",
  description:
    "Practice SPI transaction flow: begin transaction, CS control, transfer, and serial debug output.",
  code: `#include <SPI.h>

const int CS_PIN = 5;
byte txValue = 0x3A;

void setup() {
  Serial.begin(115200);
  pinMode(CS_PIN, OUTPUT);
  digitalWrite(CS_PIN, HIGH);

  SPI.begin();
}

void loop() {
  SPI.beginTransaction(SPISettings(1000000, MSBFIRST, SPI_MODE0));

  digitalWrite(CS_PIN, LOW);
  byte rxValue = SPI.transfer(txValue);
  digitalWrite(CS_PIN, HIGH);

  SPI.endTransaction();

  Serial.print("TX=0x");
  Serial.print(txValue, HEX);
  Serial.print(", RX=0x");
  Serial.println(rxValue, HEX);

  delay(500);
}`,
  instructions: [
    { kind: "setVariable", variable: "txValue", value: 58 },
    { kind: "setVariable", variable: "rxValue", value: 165 },
    { kind: "pinMode", pin: 5, mode: "OUTPUT" },
    { kind: "digitalWrite", pin: 5, value: 0 },
    { kind: "serialPrint", message: "SPI begin: clock=1000000, order=MSBFIRST, mode=MODE0" },
    { kind: "serialPrint", message: "TX=0x3A, RX=0xA5" },
    { kind: "digitalWrite", pin: 5, value: 1 },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 14, explanation: "Start SPI transaction with clock, bit order, and mode settings." },
    { line: 16, explanation: "CS LOW selects target slave for communication." },
    { line: 17, explanation: "SPI transfer sends txValue and receives rxValue simultaneously." },
    { line: 18, explanation: "CS HIGH deselects slave and ends frame." },
    { line: 20, explanation: "End transaction and release bus settings safely." },
    { line: 22, explanation: "Serial output prints TX/RX bytes for validation." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [{ id: "spi-device", label: "SPI Slave (simulated)", min: 0, max: 255, initial: 165 }]
  }
};
