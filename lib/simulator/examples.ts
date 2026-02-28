import type { ProgramExample } from "@/lib/simulator/types";
import { boolLedStateSimulatorExample } from "@/content/simulator-examples";
import { intDataTypeSimulatorExample } from "@/content/simulator-examples";
import { longDataTypeSimulatorExample } from "@/content/simulator-examples";
import { unsignedIntDataTypeSimulatorExample } from "@/content/simulator-examples";
import { unsignedLongDataTypeSimulatorExample } from "@/content/simulator-examples";
import { charDataTypeSimulatorExample } from "@/content/simulator-examples";
import { stringAndStringConstructorSimulatorExample } from "@/content/simulator-examples";
import { floatDataTypeSimulatorExample } from "@/content/simulator-examples";
import { doubleDataTypeSimulatorExample } from "@/content/simulator-examples";
import { shortDataTypeSimulatorExample } from "@/content/simulator-examples";
import { wordDataTypeSimulatorExample } from "@/content/simulator-examples";
import { arraysInArduinoSimulatorExample } from "@/content/simulator-examples";
import { digitalInputArduinoSimulatorExample } from "@/content/simulator-examples";
import { digitalOutputArduinoSimulatorExample } from "@/content/simulator-examples";
import { usingDelayBasicTimingSimulatorExample } from "@/content/simulator-examples";
import { usingDelayMicrosecondsPreciseDelaysSimulatorExample } from "@/content/simulator-examples";
import { usingMillisNonBlockingTimingSimulatorExample } from "@/content/simulator-examples";
import { usingMicrosMicrosecondTimingSimulatorExample } from "@/content/simulator-examples";
import { usingIfStatementSimulatorExample } from "@/content/simulator-examples";
import { usingElseStatementSimulatorExample } from "@/content/simulator-examples";
import { usingForLoopSimulatorExample } from "@/content/simulator-examples";
import { usingWhileLoopSimulatorExample } from "@/content/simulator-examples";
import { usingDoWhileLoopSimulatorExample } from "@/content/simulator-examples";
import { usingBreakStatementSimulatorExample } from "@/content/simulator-examples";
import { usingContinueStatementSimulatorExample } from "@/content/simulator-examples";
import { usingSwitchCaseStatementSimulatorExample } from "@/content/simulator-examples";
import { usingReturnStatementSimulatorExample } from "@/content/simulator-examples";
import { understandingGotoAvoidItSimulatorExample } from "@/content/simulator-examples";
import { usingAssignmentOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingAdditionOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingSubtractionOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingMultiplicationOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingDivisionOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingRemainderOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingLogicalAndOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingLogicalNotOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingEqualToOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingGreaterThanOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingGreaterThanOrEqualOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingLessThanOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingLessThanOrEqualOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingNotEqualToOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingCompoundAdditionOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingCompoundSubtractionOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingCompoundMultiplicationOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingCompoundDivisionOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingCompoundRemainderOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingCompoundBitwiseAndOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingCompoundBitwiseOrOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingCompoundBitwiseXorOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingIncrementOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingDecrementOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingBitshiftLeftOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingBitshiftRightOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingBitwiseAndOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingBitwiseOrOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingBitwiseXorOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingBitwiseNotOperatorSimulatorExample } from "@/content/simulator-examples";
import { usingByteConversionSimulatorExample } from "@/content/simulator-examples";
import { usingCharConversionSimulatorExample } from "@/content/simulator-examples";
import { usingFloatConversionSimulatorExample } from "@/content/simulator-examples";
import { usingLongConversionSimulatorExample } from "@/content/simulator-examples";
import { usingUnsignedIntConversionSimulatorExample } from "@/content/simulator-examples";
import { usingUnsignedLongConversionSimulatorExample } from "@/content/simulator-examples";
import { usingAnalogReferenceSimulatorExample } from "@/content/simulator-examples";
import { usingAnalogWritePwmOutputSimulatorExample } from "@/content/simulator-examples";
import { usingAnalogWriteResolutionSimulatorExample } from "@/content/simulator-examples";
import { usingNoToneAdvancedIoSimulatorExample } from "@/content/simulator-examples";
import { usingToneAdvancedIoSimulatorExample } from "@/content/simulator-examples";
import { usingPulseInAdvancedIoSimulatorExample } from "@/content/simulator-examples";
import { usingPulseInLongAdvancedIoSimulatorExample } from "@/content/simulator-examples";
import { usingShiftInAdvancedIoSimulatorExample } from "@/content/simulator-examples";
import { usingShiftOutAdvancedIoSimulatorExample } from "@/content/simulator-examples";
import { spiCommunicationSimulatorExample } from "@/content/simulator-examples";
import { usingWireI2cCommunicationSimulatorExample } from "@/content/simulator-examples";
import { usingAbsMathFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingConstrainFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingMapFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingMaxFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingMinFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingPowFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingSqFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingSqrtFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingCosFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingSinFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingTanFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingRandomFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingRandomSeedFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingInterruptsFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingNoInterruptsFunctionSimulatorExample } from "@/content/simulator-examples";
import { usingAttachInterruptExternalInterruptsSimulatorExample } from "@/content/simulator-examples";
import { usingDetachInterruptExternalInterruptsSimulatorExample } from "@/content/simulator-examples";
import { usingDigitalPinToInterruptExternalInterruptsSimulatorExample } from "@/content/simulator-examples";
import { usingPrintClassArduinoSimulatorExample } from "@/content/simulator-examples";
import { usingSerialCommunicationSimulatorExample } from "@/content/simulator-examples";
import { understandingStreamClassSimulatorExample } from "@/content/simulator-examples";

export const simulatorExamples: ProgramExample[] = [
  boolLedStateSimulatorExample,
  intDataTypeSimulatorExample,
  longDataTypeSimulatorExample,
  unsignedIntDataTypeSimulatorExample,
  unsignedLongDataTypeSimulatorExample,
  charDataTypeSimulatorExample,
  stringAndStringConstructorSimulatorExample,
  floatDataTypeSimulatorExample,
  doubleDataTypeSimulatorExample,
  shortDataTypeSimulatorExample,
  wordDataTypeSimulatorExample,
  arraysInArduinoSimulatorExample,
  digitalInputArduinoSimulatorExample,
  digitalOutputArduinoSimulatorExample,
  usingDelayBasicTimingSimulatorExample,
  usingDelayMicrosecondsPreciseDelaysSimulatorExample,
  usingMillisNonBlockingTimingSimulatorExample,
  usingMicrosMicrosecondTimingSimulatorExample,
  usingIfStatementSimulatorExample,
  usingElseStatementSimulatorExample,
  usingForLoopSimulatorExample,
  usingWhileLoopSimulatorExample,
  usingDoWhileLoopSimulatorExample,
  usingBreakStatementSimulatorExample,
  usingContinueStatementSimulatorExample,
  usingSwitchCaseStatementSimulatorExample,
  usingReturnStatementSimulatorExample,
  understandingGotoAvoidItSimulatorExample,
  usingAssignmentOperatorSimulatorExample,
  usingAdditionOperatorSimulatorExample,
  usingSubtractionOperatorSimulatorExample,
  usingMultiplicationOperatorSimulatorExample,
  usingDivisionOperatorSimulatorExample,
  usingRemainderOperatorSimulatorExample,
  usingLogicalAndOperatorSimulatorExample,
  usingLogicalNotOperatorSimulatorExample,
  usingEqualToOperatorSimulatorExample,
  usingGreaterThanOperatorSimulatorExample,
  usingGreaterThanOrEqualOperatorSimulatorExample,
  usingLessThanOperatorSimulatorExample,
  usingLessThanOrEqualOperatorSimulatorExample,
  usingNotEqualToOperatorSimulatorExample,
  usingCompoundAdditionOperatorSimulatorExample,
  usingCompoundSubtractionOperatorSimulatorExample,
  usingCompoundMultiplicationOperatorSimulatorExample,
  usingCompoundDivisionOperatorSimulatorExample,
  usingCompoundRemainderOperatorSimulatorExample,
  usingCompoundBitwiseAndOperatorSimulatorExample,
  usingCompoundBitwiseOrOperatorSimulatorExample,
  usingCompoundBitwiseXorOperatorSimulatorExample,
  usingIncrementOperatorSimulatorExample,
  usingDecrementOperatorSimulatorExample,
  usingBitshiftLeftOperatorSimulatorExample,
  usingBitshiftRightOperatorSimulatorExample,
  usingBitwiseAndOperatorSimulatorExample,
  usingBitwiseOrOperatorSimulatorExample,
  usingBitwiseXorOperatorSimulatorExample,
  usingBitwiseNotOperatorSimulatorExample,
  usingByteConversionSimulatorExample,
  usingCharConversionSimulatorExample,
  usingFloatConversionSimulatorExample,
  usingLongConversionSimulatorExample,
  usingUnsignedIntConversionSimulatorExample,
  usingUnsignedLongConversionSimulatorExample,
  usingAnalogReferenceSimulatorExample,
  usingAnalogWritePwmOutputSimulatorExample,
  usingAnalogWriteResolutionSimulatorExample,
  usingNoToneAdvancedIoSimulatorExample,
  usingToneAdvancedIoSimulatorExample,
  usingPulseInAdvancedIoSimulatorExample,
  usingPulseInLongAdvancedIoSimulatorExample,
  usingShiftInAdvancedIoSimulatorExample,
  usingShiftOutAdvancedIoSimulatorExample,
  spiCommunicationSimulatorExample,
  usingWireI2cCommunicationSimulatorExample,
  usingAbsMathFunctionSimulatorExample,
  usingConstrainFunctionSimulatorExample,
  usingMapFunctionSimulatorExample,
  usingMaxFunctionSimulatorExample,
  usingMinFunctionSimulatorExample,
  usingPowFunctionSimulatorExample,
  usingSqFunctionSimulatorExample,
  usingSqrtFunctionSimulatorExample,
  usingCosFunctionSimulatorExample,
  usingSinFunctionSimulatorExample,
  usingTanFunctionSimulatorExample,
  usingRandomFunctionSimulatorExample,
  usingRandomSeedFunctionSimulatorExample,
  usingInterruptsFunctionSimulatorExample,
  usingNoInterruptsFunctionSimulatorExample,
  usingAttachInterruptExternalInterruptsSimulatorExample,
  usingDetachInterruptExternalInterruptsSimulatorExample,
  usingDigitalPinToInterruptExternalInterruptsSimulatorExample,
  usingPrintClassArduinoSimulatorExample,
  usingSerialCommunicationSimulatorExample,
  understandingStreamClassSimulatorExample,
  {
    id: "blink-led",
    name: "Blink LED (digitalWrite)",
    category: "Digital Output",
    description:
      "Learn how digitalWrite turns an LED ON and OFF with delay() timing.",
    code: `const int LED_PIN = 2;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  Serial.println("LED ON");
  delay(1000);

  digitalWrite(LED_PIN, LOW);
  Serial.println("LED OFF");
  delay(1000);
}`,
    instructions: [
      { kind: "pinMode", pin: 2, mode: "OUTPUT" },
      { kind: "serialPrint", message: "Serial started at 115200 baud" },
      { kind: "digitalWrite", pin: 2, value: 1 },
      { kind: "serialPrint", message: "LED ON" },
      { kind: "delay", ms: 1000 },
      { kind: "digitalWrite", pin: 2, value: 0 },
      { kind: "serialPrint", message: "LED OFF" },
      { kind: "delay", ms: 1000 }
    ],
    stepAnnotations: [
      { line: 4, explanation: "Set the LED pin mode to OUTPUT in setup()." },
      { line: 5, explanation: "Start serial communication for debug messages." },
      { line: 9, explanation: "Turn the LED ON using digitalWrite(HIGH)." },
      { line: 10, explanation: "Print a message to the Serial Monitor: LED ON." },
      { line: 11, explanation: "Pause for 1000 ms so the ON state is visible." },
      { line: 13, explanation: "Turn the LED OFF using digitalWrite(LOW)." },
      { line: 14, explanation: "Print a message to the Serial Monitor: LED OFF." },
      { line: 15, explanation: "Pause again for 1000 ms before the loop repeats." }
    ],
    hardware: {
      leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
      buttonLabel: "Boot Button"
    }
  },
  {
    id: "pwm-fade",
    name: "PWM Fade (analogWrite)",
    category: "PWM Output",
    description:
      "See LED brightness change using analogWrite() and compare numeric PWM values.",
    code: `const int LED_A = 2;
const int LED_B = 4;
int brightness = 64;

void setup() {
  pinMode(LED_A, OUTPUT);
  pinMode(LED_B, OUTPUT);
}

void loop() {
  analogWrite(LED_A, 64);
  analogWrite(LED_B, 180);
  delay(500);

  analogWrite(LED_A, 255);
  analogWrite(LED_B, 20);
  delay(500);
}`,
    instructions: [
      { kind: "pinMode", pin: 2, mode: "OUTPUT" },
      { kind: "pinMode", pin: 4, mode: "OUTPUT" },
      { kind: "analogWrite", pin: 2, value: 64 },
      { kind: "analogWrite", pin: 4, value: 180 },
      { kind: "serialPrint", message: "PWM update: LED_A=64, LED_B=180" },
      { kind: "delay", ms: 500 },
      { kind: "analogWrite", pin: 2, value: 255 },
      { kind: "analogWrite", pin: 4, value: 20 },
      { kind: "serialPrint", message: "PWM update: LED_A=255, LED_B=20" },
      { kind: "delay", ms: 500 }
    ],
    stepAnnotations: [
      { line: 6, explanation: "Set LED_A pin mode to OUTPUT." },
      { line: 7, explanation: "Set LED_B pin mode to OUTPUT." },
      { line: 11, explanation: "Set LED_A brightness to a low PWM value (64)." },
      { line: 12, explanation: "Set LED_B brightness to a brighter PWM value (180)." },
      { line: 13, explanation: "Wait 500 ms to observe the brightness levels." },
      { line: 15, explanation: "Set LED_A to full brightness (255)." },
      { line: 16, explanation: "Set LED_B to a low brightness (20)." },
      { line: 17, explanation: "Wait 500 ms before the loop repeats." },
      { line: 17, explanation: "Serial feedback logs the PWM values for learning." },
      { line: 17, explanation: "Delay keeps the transitions visible." }
    ],
    hardware: {
      leds: [
        { pin: 2, label: "LED A", color: "#2563EB" },
        { pin: 4, label: "LED B", color: "#F59E0B" }
      ]
    }
  },
  {
    id: "button-sensor-demo",
    name: "Button + Sensor Demo",
    category: "Inputs",
    description:
      "Interact with a push button and a simulated light sensor, then drive LED brightness.",
    code: `const int LED_PIN = 2;
const int BUTTON_PIN = 0;
const int LDR_PIN = A0;

void loop() {
  int buttonState = digitalRead(BUTTON_PIN);
  int sensorValue = analogRead(LDR_PIN);
  int pwm = map(sensorValue, 0, 4095, 0, 255);

  if (buttonState == HIGH) {
    analogWrite(LED_PIN, pwm);
  } else {
    analogWrite(LED_PIN, 0);
  }

  Serial.println("button=" + String(buttonState) + ", pwm=" + String(pwm));
  delay(300);
}`,
    instructions: [
      { kind: "pinMode", pin: 2, mode: "OUTPUT" },
      { kind: "readButton", variable: "buttonState" },
      { kind: "readSensor", sensorId: "light", variable: "sensorValue" },
      {
        kind: "mapRange",
        fromVar: "sensorValue",
        toVar: "pwmValue",
        inMin: 0,
        inMax: 4095,
        outMin: 0,
        outMax: 255
      },
      {
        kind: "multiplyVars",
        aVar: "pwmValue",
        bVar: "buttonState",
        toVar: "outputPwm"
      },
      { kind: "analogWrite", pin: 2, value: { var: "outputPwm" } },
      {
        kind: "serialPrint",
        message: "button={{buttonState}}, sensor={{sensorValue}}, pwm={{outputPwm}}"
      },
      { kind: "delay", ms: 300 }
    ],
    stepAnnotations: [
      { line: 6, explanation: "Prepare the LED pin as an output." },
      { line: 7, explanation: "Read the push button state into buttonState." },
      { line: 8, explanation: "Read the sensor value into sensorValue." },
      { line: 9, explanation: "Map the sensor value into a PWM range from 0 to 255." },
      {
        line: 11,
        explanation:
          "Combine buttonState and pwmValue so the LED is only on when the button is pressed."
      },
      { line: 12, explanation: "Write the computed PWM output to the LED pin." },
      { line: 19, explanation: "Print button, sensor, and PWM values to Serial." },
      { line: 20, explanation: "Wait 300 ms before the next sensor update." }
    ],
    hardware: {
      leds: [{ pin: 2, label: "LED", color: "#DC2626" }],
      sensors: [{ id: "light", label: "Light Sensor", min: 0, max: 4095, initial: 1800 }],
      buttonLabel: "Push Button"
    }
  }
];

export const examplesById = Object.fromEntries(
  simulatorExamples.map((example) => [example.id, example])
) as Record<string, ProgramExample>;
