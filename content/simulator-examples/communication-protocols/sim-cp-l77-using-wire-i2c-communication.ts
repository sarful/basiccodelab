import type { ProgramExample } from "@/lib/simulator/types";

export const usingWireI2cCommunicationSimulatorExample: ProgramExample = {
  id: "sim-cp-l77-using-wire-i2c-communication",
  name: "Wire (I2C) Communication (Lesson 77)",
  category: "Communication Protocols",
  description:
    "Practice Wire.begin(), beginTransmission(), write/read flow, requestFrom(), and I2C status checking.",
  code: `#include <Wire.h>

const byte SENSOR_ADDR = 0x3C;

void setup() {
  Serial.begin(115200);
  Wire.begin(); // Start as I2C master
  Serial.println("I2C master ready");
}

void loop() {
  Wire.beginTransmission(SENSOR_ADDR);
  Wire.write(0x01);      // Register address
  Wire.write(0x64);      // Example config value
  byte txStatus = Wire.endTransmission();

  Serial.print("TX status: ");
  Serial.println(txStatus);

  Wire.requestFrom(SENSOR_ADDR, (byte)2);
  if (Wire.available() >= 2) {
    byte highByte = Wire.read();
    byte lowByte = Wire.read();
    int value = (highByte << 8) | lowByte;

    Serial.print("I2C value: ");
    Serial.println(value);
  } else {
    Serial.println("No I2C data available");
  }

  delay(800);
}`,
  instructions: [
    { kind: "setVariable", variable: "sensorAddr", value: "0x3C" },
    { kind: "serialPrint", message: "I2C master ready" },
    { kind: "setVariable", variable: "txStatus", value: 0 },
    { kind: "serialPrint", message: "TX status: 0" },
    { kind: "setVariable", variable: "highByte", value: 1 },
    { kind: "setVariable", variable: "lowByte", value: 244 },
    { kind: "setVariable", variable: "value", value: 500 },
    { kind: "serialPrint", message: "I2C value: 500" },
    { kind: "delay", ms: 800 }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Start serial output for transaction debugging." },
    { line: 7, explanation: "Initialize Wire library in I2C master mode." },
    { line: 11, explanation: "Begin transmission to slave address 0x3C." },
    { line: 12, explanation: "Write register address byte to the slave." },
    { line: 13, explanation: "Write config payload byte to the slave." },
    { line: 14, explanation: "End transmission and capture status code (0 means success)." },
    { line: 17, explanation: "Print TX status so communication errors are visible." },
    { line: 19, explanation: "Request two bytes from slave device." },
    { line: 20, explanation: "Check available bytes before reading from Wire buffer." },
    { line: 21, explanation: "Read high byte from incoming I2C data." },
    { line: 22, explanation: "Read low byte from incoming I2C data." },
    { line: 23, explanation: "Combine two bytes into one 16-bit value." },
    { line: 26, explanation: "Print decoded value for verification in Serial Monitor." },
    { line: 31, explanation: "Delay to make each I2C cycle easy to observe." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    sensors: [{ id: "i2c-device", label: "I2C Sensor (simulated)", min: 0, max: 1023, initial: 500 }]
  }
};
