import { notFound } from "next/navigation";
import { SimulatorWorkbenchLoader } from "@/components/simulator/SimulatorWorkbenchLoader";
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
  usingShiftOutAdvancedIoLesson
} from "@/content/lessons";
import { getSimulatorBackend } from "@/lib/simulator/backend";
import {
  isSupportedLanguage,
  languageMeta,
  type SupportedLanguage
} from "@/lib/content/languages";

type Props = {
  params: Promise<{ language: string }>;
  searchParams?: Promise<{ example?: string }>;
};

const arduinoLessonTitleByExampleId: Record<string, string> = {
  [boolBooleanLesson.simulatorExampleId]: boolBooleanLesson.title,
  [intDataTypeLesson.simulatorExampleId]: intDataTypeLesson.title,
  [longDataTypeLesson.simulatorExampleId]: longDataTypeLesson.title,
  [unsignedIntDataTypeLesson.simulatorExampleId]: unsignedIntDataTypeLesson.title,
  [unsignedLongDataTypeLesson.simulatorExampleId]: unsignedLongDataTypeLesson.title,
  [charDataTypeLesson.simulatorExampleId]: charDataTypeLesson.title,
  [stringAndStringConstructorLesson.simulatorExampleId]: stringAndStringConstructorLesson.title,
  [floatDataTypeLesson.simulatorExampleId]: floatDataTypeLesson.title,
  [doubleDataTypeLesson.simulatorExampleId]: doubleDataTypeLesson.title,
  [shortDataTypeLesson.simulatorExampleId]: shortDataTypeLesson.title,
  [wordDataTypeLesson.simulatorExampleId]: wordDataTypeLesson.title,
  [arraysInArduinoLesson.simulatorExampleId]: arraysInArduinoLesson.title,
  [digitalInputArduinoLesson.simulatorExampleId]: digitalInputArduinoLesson.title,
  [digitalOutputArduinoLesson.simulatorExampleId]: digitalOutputArduinoLesson.title,
  [usingDelayBasicTimingLesson.simulatorExampleId]: usingDelayBasicTimingLesson.title,
  [usingDelayMicrosecondsPreciseDelaysLesson.simulatorExampleId]:
    usingDelayMicrosecondsPreciseDelaysLesson.title,
  [usingMillisNonBlockingTimingLesson.simulatorExampleId]:
    usingMillisNonBlockingTimingLesson.title,
  [usingMicrosMicrosecondTimingLesson.simulatorExampleId]:
    usingMicrosMicrosecondTimingLesson.title,
  [usingIfStatementLesson.simulatorExampleId]: usingIfStatementLesson.title,
  [usingElseStatementLesson.simulatorExampleId]: usingElseStatementLesson.title,
  [usingForLoopLesson.simulatorExampleId]: usingForLoopLesson.title,
  [usingWhileLoopLesson.simulatorExampleId]: usingWhileLoopLesson.title,
  [usingDoWhileLoopLesson.simulatorExampleId]: usingDoWhileLoopLesson.title,
  [usingBreakStatementLesson.simulatorExampleId]: usingBreakStatementLesson.title,
  [usingContinueStatementLesson.simulatorExampleId]: usingContinueStatementLesson.title,
  [usingSwitchCaseStatementLesson.simulatorExampleId]: usingSwitchCaseStatementLesson.title,
  [usingReturnStatementLesson.simulatorExampleId]: usingReturnStatementLesson.title,
  [understandingGotoAvoidItLesson.simulatorExampleId]: understandingGotoAvoidItLesson.title,
  [usingAssignmentOperatorLesson.simulatorExampleId]: usingAssignmentOperatorLesson.title,
  [usingAdditionOperatorLesson.simulatorExampleId]: usingAdditionOperatorLesson.title,
  [usingSubtractionOperatorLesson.simulatorExampleId]: usingSubtractionOperatorLesson.title,
  [usingMultiplicationOperatorLesson.simulatorExampleId]: usingMultiplicationOperatorLesson.title,
  [usingDivisionOperatorLesson.simulatorExampleId]: usingDivisionOperatorLesson.title,
  [usingRemainderOperatorLesson.simulatorExampleId]: usingRemainderOperatorLesson.title,
  [usingLogicalAndOperatorLesson.simulatorExampleId]: usingLogicalAndOperatorLesson.title,
  [usingLogicalNotOperatorLesson.simulatorExampleId]: usingLogicalNotOperatorLesson.title,
  [usingEqualToOperatorLesson.simulatorExampleId]: usingEqualToOperatorLesson.title,
  [usingGreaterThanOperatorLesson.simulatorExampleId]: usingGreaterThanOperatorLesson.title,
  [usingGreaterThanOrEqualOperatorLesson.simulatorExampleId]:
    usingGreaterThanOrEqualOperatorLesson.title,
  [usingLessThanOperatorLesson.simulatorExampleId]: usingLessThanOperatorLesson.title,
  [usingLessThanOrEqualOperatorLesson.simulatorExampleId]:
    usingLessThanOrEqualOperatorLesson.title,
  [usingNotEqualToOperatorLesson.simulatorExampleId]: usingNotEqualToOperatorLesson.title,
  [usingCompoundAdditionOperatorLesson.simulatorExampleId]:
    usingCompoundAdditionOperatorLesson.title,
  [usingCompoundSubtractionOperatorLesson.simulatorExampleId]:
    usingCompoundSubtractionOperatorLesson.title,
  [usingCompoundMultiplicationOperatorLesson.simulatorExampleId]:
    usingCompoundMultiplicationOperatorLesson.title,
  [usingCompoundDivisionOperatorLesson.simulatorExampleId]:
    usingCompoundDivisionOperatorLesson.title,
  [usingCompoundRemainderOperatorLesson.simulatorExampleId]:
    usingCompoundRemainderOperatorLesson.title,
  [usingCompoundBitwiseAndOperatorLesson.simulatorExampleId]:
    usingCompoundBitwiseAndOperatorLesson.title,
  [usingCompoundBitwiseOrOperatorLesson.simulatorExampleId]:
    usingCompoundBitwiseOrOperatorLesson.title,
  [usingCompoundBitwiseXorOperatorLesson.simulatorExampleId]:
    usingCompoundBitwiseXorOperatorLesson.title,
  [usingIncrementOperatorLesson.simulatorExampleId]:
    usingIncrementOperatorLesson.title,
  [usingDecrementOperatorLesson.simulatorExampleId]:
    usingDecrementOperatorLesson.title,
  [usingBitshiftLeftOperatorLesson.simulatorExampleId]:
    usingBitshiftLeftOperatorLesson.title,
  [usingBitshiftRightOperatorLesson.simulatorExampleId]:
    usingBitshiftRightOperatorLesson.title,
  [usingBitwiseAndOperatorLesson.simulatorExampleId]:
    usingBitwiseAndOperatorLesson.title,
  [usingBitwiseOrOperatorLesson.simulatorExampleId]: usingBitwiseOrOperatorLesson.title,
  [usingBitwiseXorOperatorLesson.simulatorExampleId]:
    usingBitwiseXorOperatorLesson.title,
  [usingBitwiseNotOperatorLesson.simulatorExampleId]:
    usingBitwiseNotOperatorLesson.title,
  [usingByteConversionLesson.simulatorExampleId]:
    usingByteConversionLesson.title,
  [usingCharConversionLesson.simulatorExampleId]:
    usingCharConversionLesson.title,
  [usingFloatConversionLesson.simulatorExampleId]:
    usingFloatConversionLesson.title,
  [usingLongConversionLesson.simulatorExampleId]:
    usingLongConversionLesson.title,
  [usingUnsignedIntConversionLesson.simulatorExampleId]:
    usingUnsignedIntConversionLesson.title,
  [usingUnsignedLongConversionLesson.simulatorExampleId]:
    usingUnsignedLongConversionLesson.title,
  [usingAnalogReferenceLesson.simulatorExampleId]:
    usingAnalogReferenceLesson.title,
  [usingAnalogWritePwmOutputLesson.simulatorExampleId]:
    usingAnalogWritePwmOutputLesson.title,
  [usingAnalogWriteResolutionLesson.simulatorExampleId]:
    usingAnalogWriteResolutionLesson.title,
  [spiCommunicationLesson.simulatorExampleId]:
    spiCommunicationLesson.title,
  [usingCosFunctionLesson.simulatorExampleId]:
    usingCosFunctionLesson.title,
  [usingSinFunctionLesson.simulatorExampleId]:
    usingSinFunctionLesson.title,
  [usingTanFunctionLesson.simulatorExampleId]:
    usingTanFunctionLesson.title,
  [usingRandomFunctionLesson.simulatorExampleId]:
    usingRandomFunctionLesson.title,
  [usingRandomSeedFunctionLesson.simulatorExampleId]:
    usingRandomSeedFunctionLesson.title,
  [usingInterruptsFunctionLesson.simulatorExampleId]:
    usingInterruptsFunctionLesson.title,
  [usingNoInterruptsFunctionLesson.simulatorExampleId]:
    usingNoInterruptsFunctionLesson.title,
  [usingAttachInterruptExternalInterruptsLesson.simulatorExampleId]:
    usingAttachInterruptExternalInterruptsLesson.title,
  [usingDetachInterruptExternalInterruptsLesson.simulatorExampleId]:
    usingDetachInterruptExternalInterruptsLesson.title,
  [usingDigitalPinToInterruptExternalInterruptsLesson.simulatorExampleId]:
    usingDigitalPinToInterruptExternalInterruptsLesson.title,
  [usingNoToneAdvancedIoLesson.simulatorExampleId]:
    usingNoToneAdvancedIoLesson.title,
  [usingToneAdvancedIoLesson.simulatorExampleId]:
    usingToneAdvancedIoLesson.title,
  [usingPulseInAdvancedIoLesson.simulatorExampleId]:
    usingPulseInAdvancedIoLesson.title,
  [usingPulseInLongAdvancedIoLesson.simulatorExampleId]:
    usingPulseInLongAdvancedIoLesson.title,
  [usingShiftInAdvancedIoLesson.simulatorExampleId]:
    usingShiftInAdvancedIoLesson.title,
  [usingShiftOutAdvancedIoLesson.simulatorExampleId]:
    usingShiftOutAdvancedIoLesson.title
};

export default async function SimulatorWorkbenchByLanguagePage({
  params,
  searchParams
}: Props) {
  const { language } = await params;
  if (!isSupportedLanguage(language)) {
    notFound();
  }

  const selectedLanguage = language as SupportedLanguage;
  const backend = getSimulatorBackend(selectedLanguage);
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const requestedExampleId = resolvedSearchParams?.example;
  const normalizedExampleId =
    requestedExampleId === "bool-led-state" ? boolBooleanLesson.simulatorExampleId : requestedExampleId;
  const initialExampleId =
    normalizedExampleId && backend.examplesById[normalizedExampleId]
      ? normalizedExampleId
      : undefined;
  const relatedLessonTitle =
    selectedLanguage === "arduino" && initialExampleId
      ? arduinoLessonTitleByExampleId[initialExampleId] ?? null
      : null;

  return (
    <main className="py-6">
      <div className="container">
        <div className="mb-4 rounded-xl border border-text/10 bg-bg p-4">
          <h1 className="text-xl font-semibold text-text">ESP32 Simulator Workspace</h1>
          <p className="mt-2 text-sm leading-6 text-text/70">
            Shared simulator frontend with language-specific backend logic.
          </p>
          <p className="mt-2 text-xs leading-5 text-text/70">
            Language:{" "}
            <span className="font-semibold text-text">{languageMeta[selectedLanguage].title}</span>
          </p>
          {relatedLessonTitle ? (
            <div className="mt-3 rounded-lg border border-primary/20 bg-primary/10 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Related Lesson
              </p>
              <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-text">
                <li>{relatedLessonTitle}</li>
              </ul>
            </div>
          ) : null}
        </div>
        <SimulatorWorkbenchLoader language={selectedLanguage} initialExampleId={initialExampleId} />
      </div>
    </main>
  );
}
