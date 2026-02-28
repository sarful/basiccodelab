import type { ProgramExample } from "@/lib/simulator/types";

export const micropythonBlinkSimulatorExample: ProgramExample = {
  id: "sim-mpy-getting-started-blink",
  name: "MicroPython Blink (Getting Started)",
  category: "MicroPython",
  description:
    "Use MicroPython syntax to blink the onboard LED and print logs in a simple loop.",
  code: `from machine import Pin
from time import sleep_ms

led = Pin(2, Pin.OUT)

while True:
  led.value(1)
  print("LED ON")
  sleep_ms(500)
  led.value(0)
  print("LED OFF")
  sleep_ms(500)`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "LED ON" },
    { kind: "delay", ms: 500 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "LED OFF" },
    { kind: "delay", ms: 500 }
  ],
  stepAnnotations: [
    { line: 4, explanation: "Create LED pin object as output." },
    { line: 7, explanation: "Set LED value to 1 (ON)." },
    { line: 8, explanation: "Print LED ON in console." },
    { line: 9, explanation: "Wait 500 ms with sleep_ms()." },
    { line: 10, explanation: "Set LED value to 0 (OFF)." },
    { line: 11, explanation: "Print LED OFF in console." },
    { line: 12, explanation: "Wait 500 ms before repeating." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
