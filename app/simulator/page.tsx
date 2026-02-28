import Link from "next/link";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import {
  boolBooleanLesson,
  intDataTypeLesson,
  longDataTypeLesson,
  unsignedIntDataTypeLesson,
  unsignedLongDataTypeLesson,
  charDataTypeLesson,
  stringAndStringConstructorLesson,
  floatDataTypeLesson,
  doubleDataTypeLesson,
  shortDataTypeLesson,
  wordDataTypeLesson,
  arraysInArduinoLesson,
  digitalInputArduinoLesson,
  digitalOutputArduinoLesson,
  usingDelayBasicTimingLesson,
  usingDelayMicrosecondsPreciseDelaysLesson,
  usingMillisNonBlockingTimingLesson,
  usingMicrosMicrosecondTimingLesson,
  usingIfStatementLesson,
  usingElseStatementLesson,
  usingForLoopLesson,
  usingWhileLoopLesson,
  usingDoWhileLoopLesson,
  usingBreakStatementLesson,
  usingContinueStatementLesson,
  usingSwitchCaseStatementLesson,
  usingReturnStatementLesson,
  understandingGotoAvoidItLesson,
  usingAssignmentOperatorLesson,
  usingAdditionOperatorLesson,
  usingSubtractionOperatorLesson,
  usingMultiplicationOperatorLesson,
  usingDivisionOperatorLesson,
  usingRemainderOperatorLesson,
  usingLogicalAndOperatorLesson,
  usingLogicalNotOperatorLesson,
  usingEqualToOperatorLesson,
  usingGreaterThanOperatorLesson,
  usingGreaterThanOrEqualOperatorLesson,
  usingLessThanOperatorLesson,
  usingLessThanOrEqualOperatorLesson,
  usingNotEqualToOperatorLesson,
  usingCompoundAdditionOperatorLesson,
  usingCompoundSubtractionOperatorLesson,
  usingCompoundMultiplicationOperatorLesson,
  usingCompoundDivisionOperatorLesson,
  usingCompoundRemainderOperatorLesson,
  usingCompoundBitwiseAndOperatorLesson,
  usingCompoundBitwiseOrOperatorLesson,
  usingCompoundBitwiseXorOperatorLesson,
  usingIncrementOperatorLesson,
  usingDecrementOperatorLesson,
  usingBitshiftLeftOperatorLesson,
  usingBitshiftRightOperatorLesson,
  usingBitwiseAndOperatorLesson,
  usingBitwiseOrOperatorLesson,
  usingBitwiseXorOperatorLesson,
  usingBitwiseNotOperatorLesson,
  usingByteConversionLesson,
  usingCharConversionLesson,
  usingFloatConversionLesson,
  usingLongConversionLesson,
  usingUnsignedIntConversionLesson,
  usingUnsignedLongConversionLesson,
  usingAnalogReferenceLesson,
  usingAnalogWritePwmOutputLesson,
  usingAnalogWriteResolutionLesson,
  spiCommunicationLesson,
  usingWireI2cCommunicationLesson,
  usingAbsMathFunctionLesson,
  usingConstrainFunctionLesson,
  usingMapFunctionLesson,
  usingMaxFunctionLesson,
  usingMinFunctionLesson,
  usingPowFunctionLesson,
  usingSqFunctionLesson,
  usingSqrtFunctionLesson,
  usingCosFunctionLesson,
  usingSinFunctionLesson,
  usingTanFunctionLesson,
  usingRandomFunctionLesson,
  usingRandomSeedFunctionLesson,
  usingInterruptsFunctionLesson,
  usingNoInterruptsFunctionLesson,
  usingAttachInterruptExternalInterruptsLesson,
  usingDetachInterruptExternalInterruptsLesson,
  usingDigitalPinToInterruptExternalInterruptsLesson,
  usingNoToneAdvancedIoLesson,
  usingToneAdvancedIoLesson,
  usingPulseInAdvancedIoLesson,
  usingPulseInLongAdvancedIoLesson,
  usingShiftInAdvancedIoLesson,
  usingShiftOutAdvancedIoLesson,
  usingPrintClassArduinoLesson,
  usingSerialCommunicationLesson,
  understandingStreamClassLesson
} from "@/content/lessons";

const simulatorLessonLinks = [
  {
    title: boolBooleanLesson.title,
    lessonHref: `/lessons/${boolBooleanLesson.sectionId}/${boolBooleanLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${boolBooleanLesson.simulatorExampleId}`,
    description:
      "Beginner lesson on true/false values with a real-time bool simulator example."
  },
  {
    title: intDataTypeLesson.title,
    lessonHref: `/lessons/${intDataTypeLesson.sectionId}/${intDataTypeLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${intDataTypeLesson.simulatorExampleId}`,
    description:
      "Learn how int stores whole numbers and practice changing delay and counter values."
  },
  {
    title: longDataTypeLesson.title,
    lessonHref: `/lessons/${longDataTypeLesson.sectionId}/${longDataTypeLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${longDataTypeLesson.simulatorExampleId}`,
    description:
      "Explore long timing values and a millis()-style interval example in the simulator workspace."
  },
  {
    title: unsignedIntDataTypeLesson.title,
    lessonHref: `/lessons/${unsignedIntDataTypeLesson.sectionId}/${unsignedIntDataTypeLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${unsignedIntDataTypeLesson.simulatorExampleId}`,
    description:
      "Practice unsigned int counters and non-negative timing values with LED blink simulation."
  },
  {
    title: unsignedLongDataTypeLesson.title,
    lessonHref: `/lessons/${unsignedLongDataTypeLesson.sectionId}/${unsignedLongDataTypeLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${unsignedLongDataTypeLesson.simulatorExampleId}`,
    description:
      "Practice unsigned long millis()-style timing and long-running counters in the simulator workspace."
  },
  {
    title: charDataTypeLesson.title,
    lessonHref: `/lessons/${charDataTypeLesson.sectionId}/${charDataTypeLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${charDataTypeLesson.simulatorExampleId}`,
    description:
      "Learn char variables as single-character labels and status markers in a guided LED example."
  },
  {
    title: stringAndStringConstructorLesson.title,
    lessonHref: `/lessons/${stringAndStringConstructorLesson.sectionId}/${stringAndStringConstructorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${stringAndStringConstructorLesson.simulatorExampleId}`,
    description:
      "Practice String variables, String() conversion, and Serial text messages in a guided workspace example."
  },
  {
    title: floatDataTypeLesson.title,
    lessonHref: `/lessons/${floatDataTypeLesson.sectionId}/${floatDataTypeLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${floatDataTypeLesson.simulatorExampleId}`,
    description:
      "Practice float variables for decimal values, sensor-style calculations, and measurement logic."
  },
  {
    title: doubleDataTypeLesson.title,
    lessonHref: `/lessons/${doubleDataTypeLesson.sectionId}/${doubleDataTypeLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${doubleDataTypeLesson.simulatorExampleId}`,
    description:
      "Practice double variables for precision-focused decimal calculations and calibration-style examples."
  },
  {
    title: shortDataTypeLesson.title,
    lessonHref: `/lessons/${shortDataTypeLesson.sectionId}/${shortDataTypeLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${shortDataTypeLesson.simulatorExampleId}`,
    description:
      "Practice short and unsigned short variables for small-range values, offsets, and counters."
  },
  {
    title: wordDataTypeLesson.title,
    lessonHref: `/lessons/${wordDataTypeLesson.sectionId}/${wordDataTypeLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${wordDataTypeLesson.simulatorExampleId}`,
    description:
      "Practice word variables for positive readings, scaled values, and compact counters."
  },
  {
    title: arraysInArduinoLesson.title,
    lessonHref: `/lessons/${arraysInArduinoLesson.sectionId}/${arraysInArduinoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${arraysInArduinoLesson.simulatorExampleId}`,
    description:
      "Practice arrays, indexing, and matching pin/delay values in a guided multi-LED example."
  },
  {
    title: digitalInputArduinoLesson.title,
    lessonHref: `/lessons/${digitalInputArduinoLesson.sectionId}/${digitalInputArduinoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${digitalInputArduinoLesson.simulatorExampleId}`,
    description:
      "Practice digitalRead(), INPUT_PULLUP, and active-low button logic in a guided button input example."
  },
  {
    title: digitalOutputArduinoLesson.title,
    lessonHref: `/lessons/${digitalOutputArduinoLesson.sectionId}/${digitalOutputArduinoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${digitalOutputArduinoLesson.simulatorExampleId}`,
    description:
      "Practice pinMode(), digitalWrite(), and delay() timing in a guided LED output example."
  },
  {
    title: usingDelayBasicTimingLesson.title,
    lessonHref: `/lessons/${usingDelayBasicTimingLesson.sectionId}/${usingDelayBasicTimingLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingDelayBasicTimingLesson.simulatorExampleId}`,
    description:
      "Practice delay() timing, blink phase durations, and blocking wait behavior in a guided example."
  },
  {
    title: usingDelayMicrosecondsPreciseDelaysLesson.title,
    lessonHref: `/lessons/${usingDelayMicrosecondsPreciseDelaysLesson.sectionId}/${usingDelayMicrosecondsPreciseDelaysLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingDelayMicrosecondsPreciseDelaysLesson.simulatorExampleId}`,
    description:
      "Practice microsecond pulse timing, short delays, and precision-focused timing concepts in a guided example."
  },
  {
    title: usingMillisNonBlockingTimingLesson.title,
    lessonHref: `/lessons/${usingMillisNonBlockingTimingLesson.sectionId}/${usingMillisNonBlockingTimingLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingMillisNonBlockingTimingLesson.simulatorExampleId}`,
    description:
      "Practice non-blocking millis() timing, interval checks, and responsive loop behavior in a guided example."
  },
  {
    title: usingMicrosMicrosecondTimingLesson.title,
    lessonHref: `/lessons/${usingMicrosMicrosecondTimingLesson.sectionId}/${usingMicrosMicrosecondTimingLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingMicrosMicrosecondTimingLesson.simulatorExampleId}`,
    description:
      "Practice non-blocking micros() timing, microsecond interval checks, and short pulse timing patterns."
  },
  {
    title: usingIfStatementLesson.title,
    lessonHref: `/lessons/${usingIfStatementLesson.sectionId}/${usingIfStatementLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingIfStatementLesson.simulatorExampleId}`,
    description:
      "Practice if-else decisions with INPUT_PULLUP button input and LED output behavior."
  },
  {
    title: usingElseStatementLesson.title,
    lessonHref: `/lessons/${usingElseStatementLesson.sectionId}/${usingElseStatementLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingElseStatementLesson.simulatorExampleId}`,
    description:
      "Practice false-path logic with else and verify branch behavior using button input."
  },
  {
    title: usingForLoopLesson.title,
    lessonHref: `/lessons/${usingForLoopLesson.sectionId}/${usingForLoopLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingForLoopLesson.simulatorExampleId}`,
    description:
      "Practice fixed-count repetition with for loop flow, LED blinking, and loop index updates."
  },
  {
    title: usingWhileLoopLesson.title,
    lessonHref: `/lessons/${usingWhileLoopLesson.sectionId}/${usingWhileLoopLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingWhileLoopLesson.simulatorExampleId}`,
    description:
      "Practice condition-based repetition with while loop checks, counter updates, and safe loop exits."
  },
  {
    title: usingDoWhileLoopLesson.title,
    lessonHref: `/lessons/${usingDoWhileLoopLesson.sectionId}/${usingDoWhileLoopLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingDoWhileLoopLesson.simulatorExampleId}`,
    description:
      "Practice post-condition loop flow where the body runs first, then the condition is checked."
  },
  {
    title: usingBreakStatementLesson.title,
    lessonHref: `/lessons/${usingBreakStatementLesson.sectionId}/${usingBreakStatementLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingBreakStatementLesson.simulatorExampleId}`,
    description:
      "Practice early loop exit with break when a stop condition is met."
  },
  {
    title: usingContinueStatementLesson.title,
    lessonHref: `/lessons/${usingContinueStatementLesson.sectionId}/${usingContinueStatementLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingContinueStatementLesson.simulatorExampleId}`,
    description:
      "Practice skipping selected loop iterations with continue while the loop still progresses."
  },
  {
    title: usingSwitchCaseStatementLesson.title,
    lessonHref: `/lessons/${usingSwitchCaseStatementLesson.sectionId}/${usingSwitchCaseStatementLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingSwitchCaseStatementLesson.simulatorExampleId}`,
    description:
      "Practice multi-option mode handling with switch...case, default fallback, and break behavior."
  },
  {
    title: usingReturnStatementLesson.title,
    lessonHref: `/lessons/${usingReturnStatementLesson.sectionId}/${usingReturnStatementLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingReturnStatementLesson.simulatorExampleId}`,
    description:
      "Practice function-level exits, early return checks, and return value flow from helper functions."
  },
  {
    title: understandingGotoAvoidItLesson.title,
    lessonHref: `/lessons/${understandingGotoAvoidItLesson.sectionId}/${understandingGotoAvoidItLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${understandingGotoAvoidItLesson.simulatorExampleId}`,
    description:
      "Practice goto label jumps, observe non-linear control flow, and compare it with safer structured patterns."
  },
  {
    title: usingAssignmentOperatorLesson.title,
    lessonHref: `/lessons/${usingAssignmentOperatorLesson.sectionId}/${usingAssignmentOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingAssignmentOperatorLesson.simulatorExampleId}`,
    description:
      "Practice assignment updates, expression-based value storage, and variable tracking in the simulator."
  },
  {
    title: usingAdditionOperatorLesson.title,
    lessonHref: `/lessons/${usingAdditionOperatorLesson.sectionId}/${usingAdditionOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingAdditionOperatorLesson.simulatorExampleId}`,
    description:
      "Practice + addition with integer and float values, then track totals with += in the simulator."
  },
  {
    title: usingSubtractionOperatorLesson.title,
    lessonHref: `/lessons/${usingSubtractionOperatorLesson.sectionId}/${usingSubtractionOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingSubtractionOperatorLesson.simulatorExampleId}`,
    description:
      "Practice - subtraction and -= updates with timing budgets and float differences."
  },
  {
    title: usingMultiplicationOperatorLesson.title,
    lessonHref: `/lessons/${usingMultiplicationOperatorLesson.sectionId}/${usingMultiplicationOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingMultiplicationOperatorLesson.simulatorExampleId}`,
    description:
      "Practice * multiplication and *= scaling with timing and gain examples."
  },
  {
    title: usingDivisionOperatorLesson.title,
    lessonHref: `/lessons/${usingDivisionOperatorLesson.sectionId}/${usingDivisionOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingDivisionOperatorLesson.simulatorExampleId}`,
    description:
      "Practice / division, integer-vs-float behavior, and /= updates in guided examples."
  },
  {
    title: usingRemainderOperatorLesson.title,
    lessonHref: `/lessons/${usingRemainderOperatorLesson.sectionId}/${usingRemainderOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingRemainderOperatorLesson.simulatorExampleId}`,
    description:
      "Practice % remainder logic for even/odd checks, cycle patterns, and wrapped indexing."
  },
  {
    title: usingLogicalAndOperatorLesson.title,
    lessonHref: `/lessons/${usingLogicalAndOperatorLesson.sectionId}/${usingLogicalAndOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingLogicalAndOperatorLesson.simulatorExampleId}`,
    description:
      "Practice && logical conditions with button state and threshold checks that drive LED ON/OFF."
  },
  {
    title: usingLogicalNotOperatorLesson.title,
    lessonHref: `/lessons/${usingLogicalNotOperatorLesson.sectionId}/${usingLogicalNotOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingLogicalNotOperatorLesson.simulatorExampleId}`,
    description:
      "Practice ! negation, active-low input logic, and readable branch control using boolean inversion."
  },
  {
    title: usingEqualToOperatorLesson.title,
    lessonHref: `/lessons/${usingEqualToOperatorLesson.sectionId}/${usingEqualToOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingEqualToOperatorLesson.simulatorExampleId}`,
    description:
      "Practice == value comparisons for button checks and state-change detection in live simulation."
  },
  {
    title: usingGreaterThanOperatorLesson.title,
    lessonHref: `/lessons/${usingGreaterThanOperatorLesson.sectionId}/${usingGreaterThanOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingGreaterThanOperatorLesson.simulatorExampleId}`,
    description:
      "Practice > threshold comparisons and observe output changes as values move above limits."
  },
  {
    title: usingGreaterThanOrEqualOperatorLesson.title,
    lessonHref: `/lessons/${usingGreaterThanOrEqualOperatorLesson.sectionId}/${usingGreaterThanOrEqualOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingGreaterThanOrEqualOperatorLesson.simulatorExampleId}`,
    description:
      "Practice >= inclusive threshold checks and verify equal-value behavior with LED output."
  },
  {
    title: usingLessThanOperatorLesson.title,
    lessonHref: `/lessons/${usingLessThanOperatorLesson.sectionId}/${usingLessThanOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingLessThanOperatorLesson.simulatorExampleId}`,
    description:
      "Practice < strict lower-than checks and verify behavior below and at the exact limit."
  },
  {
    title: usingLessThanOrEqualOperatorLesson.title,
    lessonHref: `/lessons/${usingLessThanOrEqualOperatorLesson.sectionId}/${usingLessThanOrEqualOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingLessThanOrEqualOperatorLesson.simulatorExampleId}`,
    description:
      "Practice <= inclusive upper-limit checks and confirm equal-value behavior in simulation."
  },
  {
    title: usingNotEqualToOperatorLesson.title,
    lessonHref: `/lessons/${usingNotEqualToOperatorLesson.sectionId}/${usingNotEqualToOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingNotEqualToOperatorLesson.simulatorExampleId}`,
    description:
      "Practice != mismatch checks and detect state changes without repeating actions."
  },
  {
    title: usingCompoundAdditionOperatorLesson.title,
    lessonHref: `/lessons/${usingCompoundAdditionOperatorLesson.sectionId}/${usingCompoundAdditionOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCompoundAdditionOperatorLesson.simulatorExampleId}`,
    description:
      "Practice += loop updates for counters and timing values in a guided simulator example."
  },
  {
    title: usingCompoundSubtractionOperatorLesson.title,
    lessonHref: `/lessons/${usingCompoundSubtractionOperatorLesson.sectionId}/${usingCompoundSubtractionOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCompoundSubtractionOperatorLesson.simulatorExampleId}`,
    description:
      "Practice -= loop countdown updates and decreasing timing values in guided simulation."
  },
  {
    title: usingCompoundMultiplicationOperatorLesson.title,
    lessonHref: `/lessons/${usingCompoundMultiplicationOperatorLesson.sectionId}/${usingCompoundMultiplicationOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCompoundMultiplicationOperatorLesson.simulatorExampleId}`,
    description:
      "Practice *= loop scaling updates and exponential growth patterns with safe reset behavior."
  },
  {
    title: usingCompoundDivisionOperatorLesson.title,
    lessonHref: `/lessons/${usingCompoundDivisionOperatorLesson.sectionId}/${usingCompoundDivisionOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCompoundDivisionOperatorLesson.simulatorExampleId}`,
    description:
      "Practice /= loop scaling-down updates and observe integer division behavior in timing values."
  },
  {
    title: usingCompoundRemainderOperatorLesson.title,
    lessonHref: `/lessons/${usingCompoundRemainderOperatorLesson.sectionId}/${usingCompoundRemainderOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCompoundRemainderOperatorLesson.simulatorExampleId}`,
    description:
      "Practice %= wrap-around updates for repeating cycles and periodic LED events."
  },
  {
    title: usingCompoundBitwiseAndOperatorLesson.title,
    lessonHref: `/lessons/${usingCompoundBitwiseAndOperatorLesson.sectionId}/${usingCompoundBitwiseAndOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCompoundBitwiseAndOperatorLesson.simulatorExampleId}`,
    description:
      "Practice &= mask updates that preserve selected bits and clear unwanted flag bits."
  },
  {
    title: usingCompoundBitwiseOrOperatorLesson.title,
    lessonHref: `/lessons/${usingCompoundBitwiseOrOperatorLesson.sectionId}/${usingCompoundBitwiseOrOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCompoundBitwiseOrOperatorLesson.simulatorExampleId}`,
    description:
      "Practice |= mask updates that set selected bits while preserving existing flags."
  },
  {
    title: usingCompoundBitwiseXorOperatorLesson.title,
    lessonHref: `/lessons/${usingCompoundBitwiseXorOperatorLesson.sectionId}/${usingCompoundBitwiseXorOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCompoundBitwiseXorOperatorLesson.simulatorExampleId}`,
    description:
      "Practice ^= mask updates that toggle selected bits for alternating LED/flag behavior."
  },
  {
    title: usingIncrementOperatorLesson.title,
    lessonHref: `/lessons/${usingIncrementOperatorLesson.sectionId}/${usingIncrementOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingIncrementOperatorLesson.simulatorExampleId}`,
    description:
      "Practice ++ counters with pre/post increment behavior and serial-traced value changes."
  },
  {
    title: usingDecrementOperatorLesson.title,
    lessonHref: `/lessons/${usingDecrementOperatorLesson.sectionId}/${usingDecrementOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingDecrementOperatorLesson.simulatorExampleId}`,
    description:
      "Practice -- counters with pre/post decrement behavior and serial-traced value changes."
  },
  {
    title: usingBitshiftLeftOperatorLesson.title,
    lessonHref: `/lessons/${usingBitshiftLeftOperatorLesson.sectionId}/${usingBitshiftLeftOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingBitshiftLeftOperatorLesson.simulatorExampleId}`,
    description:
      "Practice << bit movement, power-of-two scaling, and flag-mask patterns in guided simulation."
  },
  {
    title: usingBitshiftRightOperatorLesson.title,
    lessonHref: `/lessons/${usingBitshiftRightOperatorLesson.sectionId}/${usingBitshiftRightOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingBitshiftRightOperatorLesson.simulatorExampleId}`,
    description:
      "Practice >> bit movement, divide-by-two scaling, and bit extraction with mask checks."
  },
  {
    title: usingBitwiseAndOperatorLesson.title,
    lessonHref: `/lessons/${usingBitwiseAndOperatorLesson.sectionId}/${usingBitwiseAndOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingBitwiseAndOperatorLesson.simulatorExampleId}`,
    description:
      "Practice & masking to extract LED/sensor/error flags from a packed status byte."
  },
  {
    title: usingBitwiseOrOperatorLesson.title,
    lessonHref: `/lessons/${usingBitwiseOrOperatorLesson.sectionId}/${usingBitwiseOrOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingBitwiseOrOperatorLesson.simulatorExampleId}`,
    description:
      "Practice | bitwise OR with masks to set flags and control LED/Serial behavior."
  },
  {
    title: usingBitwiseXorOperatorLesson.title,
    lessonHref: `/lessons/${usingBitwiseXorOperatorLesson.sectionId}/${usingBitwiseXorOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingBitwiseXorOperatorLesson.simulatorExampleId}`,
    description:
      "Practice ^ bitwise XOR to toggle selected bits and observe state flips across loop cycles."
  },
  {
    title: usingBitwiseNotOperatorLesson.title,
    lessonHref: `/lessons/${usingBitwiseNotOperatorLesson.sectionId}/${usingBitwiseNotOperatorLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingBitwiseNotOperatorLesson.simulatorExampleId}`,
    description:
      "Practice ~ bitwise inversion and use masks to keep only the bits needed for output logic."
  },
  {
    title: usingByteConversionLesson.title,
    lessonHref: `/lessons/${usingByteConversionLesson.sectionId}/${usingByteConversionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingByteConversionLesson.simulatorExampleId}`,
    description:
      "Practice byte() conversion behavior, including wrap-around results for large and negative values."
  },
  {
    title: usingCharConversionLesson.title,
    lessonHref: `/lessons/${usingCharConversionLesson.sectionId}/${usingCharConversionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCharConversionLesson.simulatorExampleId}`,
    description:
      "Practice char() conversion from numeric codes to letters/symbols and verify character output behavior."
  },
  {
    title: usingFloatConversionLesson.title,
    lessonHref: `/lessons/${usingFloatConversionLesson.sectionId}/${usingFloatConversionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingFloatConversionLesson.simulatorExampleId}`,
    description:
      "Practice float() casting to preserve decimal math for normalization, voltage scaling, and threshold logic."
  },
  {
    title: usingLongConversionLesson.title,
    lessonHref: `/lessons/${usingLongConversionLesson.sectionId}/${usingLongConversionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingLongConversionLesson.simulatorExampleId}`,
    description:
      "Practice long() casting to protect large multiplication/timing values from overflow in conversion math."
  },
  {
    title: usingUnsignedIntConversionLesson.title,
    lessonHref: `/lessons/${usingUnsignedIntConversionLesson.sectionId}/${usingUnsignedIntConversionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingUnsignedIntConversionLesson.simulatorExampleId}`,
    description:
      "Practice (unsigned int) casting behavior for non-negative values, wrap-around cases, and threshold logic."
  },
  {
    title: usingUnsignedLongConversionLesson.title,
    lessonHref: `/lessons/${usingUnsignedLongConversionLesson.sectionId}/${usingUnsignedLongConversionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingUnsignedLongConversionLesson.simulatorExampleId}`,
    description:
      "Practice (unsigned long) casting for large non-negative timing values and wrap-around conversion behavior."
  },
  {
    title: usingAnalogReferenceLesson.title,
    lessonHref: `/lessons/${usingAnalogReferenceLesson.sectionId}/${usingAnalogReferenceLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingAnalogReferenceLesson.simulatorExampleId}`,
    description:
      "Practice analogReference(DEFAULT), observe ADC scaling, and inspect raw-to-voltage conversion flow."
  },
  {
    title: usingAnalogWritePwmOutputLesson.title,
    lessonHref: `/lessons/${usingAnalogWritePwmOutputLesson.sectionId}/${usingAnalogWritePwmOutputLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingAnalogWritePwmOutputLesson.simulatorExampleId}`,
    description:
      "Practice analogWrite() PWM brightness control with smooth fade up/down transitions."
  },
  {
    title: usingAnalogWriteResolutionLesson.title,
    lessonHref: `/lessons/${usingAnalogWriteResolutionLesson.sectionId}/${usingAnalogWriteResolutionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingAnalogWriteResolutionLesson.simulatorExampleId}`,
    description:
      "Practice analogWriteResolution() with 12-bit range and inspect duty-percent precision changes."
  },
  {
    title: spiCommunicationLesson.title,
    lessonHref: `/lessons/${spiCommunicationLesson.sectionId}/${spiCommunicationLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${spiCommunicationLesson.simulatorExampleId}`,
    description:
      "Practice SPI transaction sequence with CS control, transfer flow, and TX/RX debug output."
  },
  {
    title: usingWireI2cCommunicationLesson.title,
    lessonHref: `/lessons/${usingWireI2cCommunicationLesson.sectionId}/${usingWireI2cCommunicationLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingWireI2cCommunicationLesson.simulatorExampleId}`,
    description:
      "Practice Wire.begin(), transmit/request flow, status checking, and multi-byte I2C value parsing."
  },
  {
    title: usingAbsMathFunctionLesson.title,
    lessonHref: `/lessons/${usingAbsMathFunctionLesson.sectionId}/${usingAbsMathFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingAbsMathFunctionLesson.simulatorExampleId}`,
    description:
      "Practice abs() magnitude comparison for sensor error tolerance and LED warning decisions."
  },
  {
    title: usingConstrainFunctionLesson.title,
    lessonHref: `/lessons/${usingConstrainFunctionLesson.sectionId}/${usingConstrainFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingConstrainFunctionLesson.simulatorExampleId}`,
    description:
      "Practice value clamping with constrain() before map()/PWM output for stable control logic."
  },
  {
    title: usingMapFunctionLesson.title,
    lessonHref: `/lessons/${usingMapFunctionLesson.sectionId}/${usingMapFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingMapFunctionLesson.simulatorExampleId}`,
    description:
      "Practice map() range scaling from sensor input to PWM output with proportional behavior."
  },
  {
    title: usingMaxFunctionLesson.title,
    lessonHref: `/lessons/${usingMaxFunctionLesson.sectionId}/${usingMaxFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingMaxFunctionLesson.simulatorExampleId}`,
    description:
      "Practice max() comparison to pick higher sensor values before mapping to output."
  },
  {
    title: usingMinFunctionLesson.title,
    lessonHref: `/lessons/${usingMinFunctionLesson.sectionId}/${usingMinFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingMinFunctionLesson.simulatorExampleId}`,
    description:
      "Practice min() comparison to pick lower values for conservative mapping and output behavior."
  },
  {
    title: usingPowFunctionLesson.title,
    lessonHref: `/lessons/${usingPowFunctionLesson.sectionId}/${usingPowFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingPowFunctionLesson.simulatorExampleId}`,
    description:
      "Practice pow() exponent curves for non-linear sensor shaping and PWM control behavior."
  },
  {
    title: usingSqFunctionLesson.title,
    lessonHref: `/lessons/${usingSqFunctionLesson.sectionId}/${usingSqFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingSqFunctionLesson.simulatorExampleId}`,
    description:
      "Practice sq() to amplify error magnitude and drive non-linear LED intensity behavior."
  },
  {
    title: usingSqrtFunctionLesson.title,
    lessonHref: `/lessons/${usingSqrtFunctionLesson.sectionId}/${usingSqrtFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingSqrtFunctionLesson.simulatorExampleId}`,
    description:
      "Practice sqrt() to compute vector magnitude and convert multi-axis input into output intensity."
  },
  {
    title: usingCosFunctionLesson.title,
    lessonHref: `/lessons/${usingCosFunctionLesson.sectionId}/${usingCosFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingCosFunctionLesson.simulatorExampleId}`,
    description:
      "Practice cos() wave output, normalize -1..1 to PWM range, and observe smooth LED breathing."
  },
  {
    title: usingSinFunctionLesson.title,
    lessonHref: `/lessons/${usingSinFunctionLesson.sectionId}/${usingSinFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingSinFunctionLesson.simulatorExampleId}`,
    description:
      "Practice sin() wave output, normalize -1..1 to PWM range, and observe smooth LED breathing."
  },
  {
    title: usingTanFunctionLesson.title,
    lessonHref: `/lessons/${usingTanFunctionLesson.sectionId}/${usingTanFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingTanFunctionLesson.simulatorExampleId}`,
    description:
      "Practice tan() with safe angle windows, clamp high ratios, and map results to stable PWM output."
  },
  {
    title: usingRandomFunctionLesson.title,
    lessonHref: `/lessons/${usingRandomFunctionLesson.sectionId}/${usingRandomFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingRandomFunctionLesson.simulatorExampleId}`,
    description:
      "Practice random() ranges, pseudo-random sequence behavior, and variable blink timing in simulation."
  },
  {
    title: usingRandomSeedFunctionLesson.title,
    lessonHref: `/lessons/${usingRandomSeedFunctionLesson.sectionId}/${usingRandomSeedFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingRandomSeedFunctionLesson.simulatorExampleId}`,
    description:
      "Practice randomSeed() startup seeding and observe how seed choice affects random() output sequences."
  },
  {
    title: usingInterruptsFunctionLesson.title,
    lessonHref: `/lessons/${usingInterruptsFunctionLesson.sectionId}/${usingInterruptsFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingInterruptsFunctionLesson.simulatorExampleId}`,
    description:
      "Practice noInterrupts()/interrupts() flow and safe snapshot reads from ISR-updated counters."
  },
  {
    title: usingNoInterruptsFunctionLesson.title,
    lessonHref: `/lessons/${usingNoInterruptsFunctionLesson.sectionId}/${usingNoInterruptsFunctionLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingNoInterruptsFunctionLesson.simulatorExampleId}`,
    description:
      "Practice noInterrupts() critical sections, safe shared-variable copies, and fast interrupt restore."
  },
  {
    title: usingAttachInterruptExternalInterruptsLesson.title,
    lessonHref: `/lessons/${usingAttachInterruptExternalInterruptsLesson.sectionId}/${usingAttachInterruptExternalInterruptsLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingAttachInterruptExternalInterruptsLesson.simulatorExampleId}`,
    description:
      "Practice attachInterrupt() trigger flow, ISR flag/counter updates, and safe loop-side snapshots."
  },
  {
    title: usingDetachInterruptExternalInterruptsLesson.title,
    lessonHref: `/lessons/${usingDetachInterruptExternalInterruptsLesson.sectionId}/${usingDetachInterruptExternalInterruptsLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingDetachInterruptExternalInterruptsLesson.simulatorExampleId}`,
    description:
      "Practice detachInterrupt() threshold-based shutdown of ISR callbacks and stable post-detach state handling."
  },
  {
    title: usingDigitalPinToInterruptExternalInterruptsLesson.title,
    lessonHref: `/lessons/${usingDigitalPinToInterruptExternalInterruptsLesson.sectionId}/${usingDigitalPinToInterruptExternalInterruptsLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingDigitalPinToInterruptExternalInterruptsLesson.simulatorExampleId}`,
    description:
      "Practice digitalPinToInterrupt() mapping checks, supported-pin validation, and safe attachInterrupt() setup."
  },
  {
    title: usingNoToneAdvancedIoLesson.title,
    lessonHref: `/lessons/${usingNoToneAdvancedIoLesson.sectionId}/${usingNoToneAdvancedIoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingNoToneAdvancedIoLesson.simulatorExampleId}`,
    description:
      "Practice noTone() sound-stop behavior with tone() pairing and button-driven alarm state control."
  },
  {
    title: usingToneAdvancedIoLesson.title,
    lessonHref: `/lessons/${usingToneAdvancedIoLesson.sectionId}/${usingToneAdvancedIoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingToneAdvancedIoLesson.simulatorExampleId}`,
    description:
      "Practice tone() frequency and duration behavior with button-triggered buzzer activation flow."
  },
  {
    title: usingPulseInAdvancedIoLesson.title,
    lessonHref: `/lessons/${usingPulseInAdvancedIoLesson.sectionId}/${usingPulseInAdvancedIoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingPulseInAdvancedIoLesson.simulatorExampleId}`,
    description:
      "Practice pulseIn() pulse-width measurement with timeout handling and distance-style timing conversion."
  },
  {
    title: usingPulseInLongAdvancedIoLesson.title,
    lessonHref: `/lessons/${usingPulseInLongAdvancedIoLesson.sectionId}/${usingPulseInLongAdvancedIoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingPulseInLongAdvancedIoLesson.simulatorExampleId}`,
    description:
      "Practice pulseInLong() long-duration pulse timing with timeout checks and unit conversion workflow."
  },
  {
    title: usingShiftInAdvancedIoLesson.title,
    lessonHref: `/lessons/${usingShiftInAdvancedIoLesson.sectionId}/${usingShiftInAdvancedIoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingShiftInAdvancedIoLesson.simulatorExampleId}`,
    description:
      "Practice shiftIn() byte capture, bit-order interpretation, and serial debugging for shift-register style inputs."
  },
  {
    title: usingShiftOutAdvancedIoLesson.title,
    lessonHref: `/lessons/${usingShiftOutAdvancedIoLesson.sectionId}/${usingShiftOutAdvancedIoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingShiftOutAdvancedIoLesson.simulatorExampleId}`,
    description:
      "Practice shiftOut() byte transmission, latch sequencing, and output-pattern updates for shift-register control."
  },
  {
    title: usingPrintClassArduinoLesson.title,
    lessonHref: `/lessons/${usingPrintClassArduinoLesson.sectionId}/${usingPrintClassArduinoLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingPrintClassArduinoLesson.simulatorExampleId}`,
    description:
      "Practice print()/println() formatting with labels, values, and clean Serial Monitor line output."
  },
  {
    title: usingSerialCommunicationLesson.title,
    lessonHref: `/lessons/${usingSerialCommunicationLesson.sectionId}/${usingSerialCommunicationLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${usingSerialCommunicationLesson.simulatorExampleId}`,
    description:
      "Practice Serial.begin(), available/read input flow, and command-based LED control with serial feedback."
  },
  {
    title: understandingStreamClassLesson.title,
    lessonHref: `/lessons/${understandingStreamClassLesson.sectionId}/${understandingStreamClassLesson.slug}`,
    simulatorHref: `/simulator/arduino/workbench?example=${understandingStreamClassLesson.simulatorExampleId}`,
    description:
      "Practice Stream input parsing with readStringUntil(), parseInt(), parseFloat(), and command validation."
  }
];

export default function SimulatorPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <header className="edu-card p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Simulator
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
            Interactive ESP32 Simulator Workspace
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-text/70">
            Use the simulator to step through beginner examples, inspect variables,
            and observe LED behavior. Start with the lesson pages, then launch the
            full workspace.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryLinkButton href="/simulator/arduino/workbench">
              Open Arduino Workspace
            </PrimaryLinkButton>
            <PrimaryLinkButton href="/simulator/micropython/workbench">
              Open MicroPython Workspace
            </PrimaryLinkButton>
            <Link
              href="/lessons"
              className="focus-ring inline-flex items-center justify-center rounded-xl border border-text/15 bg-bg px-4 py-2.5 text-sm font-semibold text-text hover:border-primary/30 hover:text-primary"
            >
              Browse Lessons
            </Link>
          </div>
        </header>

        <section className="edu-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-text">What you can practice</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-text/10 p-4">
              <p className="font-semibold text-text">Digital output</p>
              <p className="mt-2 text-sm leading-6 text-text/70">
                Step through LED ON/OFF examples using digitalWrite() and delay().
              </p>
            </div>
            <div className="rounded-xl border border-text/10 p-4">
              <p className="font-semibold text-text">PWM and inputs</p>
              <p className="mt-2 text-sm leading-6 text-text/70">
                Explore brightness control, buttons, and simulated sensor values.
              </p>
            </div>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-text">Simulator-Ready Lessons</h2>
          <p className="mt-2 text-sm leading-6 text-text/70">
            Open a lesson first or jump directly into the matching simulator workspace.
          </p>

          <div className="mt-4 space-y-3">
            {simulatorLessonLinks.map((item) => (
              <article key={item.title} className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="text-sm font-semibold text-text">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-text/70">{item.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href={item.lessonHref}
                    className="focus-ring inline-flex items-center justify-center rounded-lg border border-text/15 bg-bg px-3 py-2 text-sm font-semibold text-text hover:border-primary/30 hover:text-primary"
                  >
                    Open Lesson
                  </Link>
                  <PrimaryLinkButton href={item.simulatorHref} prefetch={false}>
                    Open in Simulator
                  </PrimaryLinkButton>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

