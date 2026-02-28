import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingFloatConversionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

int adcRaw = 2048;
int maxAdc = 4095;
int resistorTop = 10000;
int resistorBottom = 2200;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  float normalized = float(adcRaw) / float(maxAdc);
  float voltage = normalized * 3.3;
  float dividerRatio = float(resistorTop + resistorBottom) / float(resistorBottom);
  float estimatedInputVoltage = voltage * dividerRatio;

  if (voltage > 1.65) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("normalized=");
  Serial.print(normalized, 4);
  Serial.print(", voltage=");
  Serial.print(voltage, 3);
  Serial.print(", estimatedInputVoltage=");
  Serial.println(estimatedInputVoltage, 3);

  delay(900);
}`;

export default function UsingFloatConversionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Conversion"
          title={usingFloatConversionLesson.title}
          subtitle={usingFloatConversionLesson.subtitle}
          lessonNumber={usingFloatConversionLesson.lessonNumber}
          totalLessons={62}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what float() conversion does in Arduino.",
            "Learn float() syntax and why casting changes math behavior.",
            "Differentiate float() conversion from declaring a float variable.",
            "Use float() in division and scaling calculations for sensor values.",
            "Avoid common precision and mixed-type mistakes with float conversions.",
            "Apply float() safely in real voltage and normalization workflows."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is float() Conversion</h3>
              <p className="mt-2">
                <code>float()</code> converts a value into <code>float</code> type so decimal parts can be
                preserved.
              </p>
              <p className="mt-2">
                This is important when integer math would otherwise cut off fractions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">float() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`float result = float(value);
float ratio = float(a) / float(b);`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How float() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate source value or expression term.</li>
                <li>Convert it to float representation.</li>
                <li>Subsequent math can keep decimal precision.</li>
                <li>Result is stored in float variable.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Important: conversion order matters. Casting before division keeps decimal results, but casting
                after integer division cannot recover lost fractional part.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Type Casting Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Casting forces a value into a chosen type explicitly.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`int a = 3;
int b = 2;
float x = float(a) / float(b); // 1.5`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Without casting, <code>a / b</code> would be integer division and become <code>1</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Correct pattern: cast at least one operand before division. Safer for beginners: cast both.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">float() vs float Variable</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  <code>float value;</code> declares a variable type.
                </li>
                <li>
                  <code>float(expr)</code> converts expression result to float.
                </li>
                <li>
                  Combined use: <code>float ratio = float(a) / float(b);</code>
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Left side defines storage type, right side controls how expression is evaluated.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use float()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Sensor normalization (0.0 to 1.0 range).</li>
                <li>Voltage/current/temperature formulas with decimals.</li>
                <li>Any division where fractional result matters.</li>
                <li>Calibration formulas where small decimal changes affect output behavior.</li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="example-code" className="edu-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="example-code" className="text-lg font-semibold text-text">
                Example Code
              </h2>
              <p className="mt-1 text-sm text-text/70">
                This sketch uses float() conversion to keep ADC normalization and voltage math accurate.
              </p>
            </div>
            <CopyCodeButton code={codeExample} />
          </div>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <pre className="text-sm leading-7 text-text">
              <code>{codeExample}</code>
            </pre>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li><code>float(adcRaw) / float(maxAdc)</code> keeps fractional normalized value.</li>
            <li><code>voltage</code> multiplies normalized value by 3.3V reference.</li>
            <li><code>dividerRatio</code> is computed using float conversion to avoid truncation.</li>
            <li><code>estimatedInputVoltage</code> scales measured voltage through divider ratio.</li>
            <li>LED threshold uses decimal voltage check for cleaner control.</li>
            <li>Serial prints with decimal precision to verify conversion behavior.</li>
            <li>
              This workflow mirrors real embedded measurement pipelines: raw ADC {"->"} normalize {"->"} physical unit.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Input integers are converted to float for math safety.</li>
            <li>Division runs in floating-point mode, preserving decimal part.</li>
            <li>Decimal results propagate through later calculations.</li>
            <li>Converted values drive both LED logic and Serial output.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4 text-sm leading-6 text-text/80">
            Key idea: cast before division when you need fractional results.
          </div>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[620px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Expression</th>
                  <th className="py-2 pr-3 font-semibold">Result</th>
                  <th className="py-2 font-semibold">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>3 / 2</code></td>
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2">Integer division truncates fraction.</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>float(3) / 2</code></td>
                  <td className="py-2 pr-3">1.5</td>
                  <td className="py-2">One operand is float, expression becomes float math.</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3"><code>float(3 / 2)</code></td>
                  <td className="py-2 pr-3">1.0</td>
                  <td className="py-2">Division already truncated before cast.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with float()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Casting after integer division (too late to recover decimals).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing int and float math without checking conversion order.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming float results are exact for every decimal value.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Printing too few decimals and misreading calculation accuracy.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Casting the final result only (<code>float(a / b)</code>) instead of operands.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for float()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Cast operands before division when fractions matter.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep critical formulas consistently float-based.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial precision (e.g., 3-4 decimals) during calibration.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document expected numeric range and tolerance in comments/docs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Cross-check key formulas with known manual examples during debugging.</span>
            </li>
          </ul>
        </section>

        {usingFloatConversionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and inspect float() conversion math step-by-step.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingFloatConversionLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/conversion" />
      </div>
    </main>
  );
}
