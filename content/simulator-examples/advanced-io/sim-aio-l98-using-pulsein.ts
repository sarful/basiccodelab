import type { ProgramExample } from "@/lib/simulator/types";

export const usingPulseInAdvancedIoSimulatorExample: ProgramExample = {
  id: "sim-aio-l98-using-pulsein",
  name: "pulseIn() Advanced I/O (Lesson 98)",
  category: "Advanced I/O",
  description:
    "Practice pulse-width measurement flow with trigger timing, timeout handling, and distance-style conversion.",
  code: `const int TRIG_PIN = 5;
const int ECHO_PIN = 18;

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  unsigned long pulseWidth = pulseIn(ECHO_PIN, HIGH, 30000);
  float distanceCm = pulseWidth * 0.0343 / 2.0;

  Serial.print("Pulse width (us): ");
  Serial.println(pulseWidth);
  Serial.print("Distance (cm): ");
  Serial.println(distanceCm);

  delay(250);
}`,
  instructions: [
    { kind: "pinMode", pin: 5, mode: "OUTPUT" },
    { kind: "pinMode", pin: 18, mode: "INPUT" },
    { kind: "readSensor", sensorId: "echoTime", variable: "pulseWidth" },
    { kind: "setVariable", variable: "speedFactor", value: 0.0343 },
    { kind: "setVariable", variable: "distanceDivisor", value: 2 },
    { kind: "serialPrint", message: "Pulse width (us): {{pulseWidth}}" },
    { kind: "serialPrint", message: "Distance calc: pulseWidth * 0.0343 / 2.0" },
    { kind: "delay", ms: 250 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Configure trigger pin as OUTPUT and echo pin as INPUT." },
    { line: 10, explanation: "Send trigger pulse sequence to start echo timing measurement." },
    { line: 16, explanation: "pulseIn() waits for HIGH pulse and measures width in microseconds." },
    { line: 17, explanation: "Convert pulse width to distance estimate using speed-of-sound factor." },
    { line: 20, explanation: "Serial monitor prints raw pulse width for debugging and validation." },
    { line: 24, explanation: "Delay keeps updates readable and avoids overloading the output stream." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Measurement Status LED", color: "#F59E0B" }],
    sensors: [{ id: "echoTime", label: "Echo Pulse Width (us)", min: 0, max: 30000, initial: 4500 }],
    buttonLabel: "Trigger Pulse"
  }
};
