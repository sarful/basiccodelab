import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { doubleDataTypeLesson } from "@/content/lessons";

const codeExample = `double sensorVoltage = 3.7125;
double calibrationOffset = -0.0125;
double referenceVoltage = 4.2000;

void setup() {
  Serial.begin(115200);

  double correctedVoltage = sensorVoltage + calibrationOffset;
  double batteryPercent = (correctedVoltage / referenceVoltage) * 100.0;

  Serial.println("Double values calculated");
}

void loop() {
  // Lesson focus is decimal precision in setup()
}`;

const doubleSyntaxExamples = `double voltage;
double ratio = 0.333333;
double calibration = -0.0125;`;

export default function DoubleDataTypeLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={doubleDataTypeLesson.title}
          subtitle={doubleDataTypeLesson.subtitle}
          lessonNumber={doubleDataTypeLesson.lessonNumber}
          totalLessons={9}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that double stores decimal (fractional) numbers like float.",
            "Learn double syntax, declaration, initialization, range, and memory size basics.",
            "Compare double and float in beginner-friendly language.",
            "Use double values for precision-focused calculations and measurements.",
            "Avoid common mistakes when working with decimal precision in Arduino/ESP32 code.",
            "Understand that precision and memory behavior can vary by board/platform."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is double</h3>
              <p className="mt-2">
                <code>double</code> is a decimal number data type, similar to{" "}
                <code>float</code>, used for values with fractional parts such as{" "}
                <code>3.7125</code>, <code>0.333333</code>, or <code>-0.0125</code>.
              </p>
              <p className="mt-2">
                It is often introduced when you need more precision than a basic decimal
                value example, especially in calculations involving calibration or detailed
                measurements.
              </p>
              <p className="mt-2">
                In embedded programming, the exact benefit of <code>double</code> depends on
                the board. Some boards treat it similarly to <code>float</code>, while
                others provide more precision.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">double Syntax</h3>
              <p className="mt-2">Basic syntax:</p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>double variableName;</code>
              </pre>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{doubleSyntaxExamples}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                If you are unsure whether to choose <code>float</code> or{" "}
                <code>double</code>, start by learning the calculation goal first (range
                and required precision), then choose the type.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Beginner rule: choose <code>float</code> for simple decimal lessons, and
                choose <code>double</code> when you are specifically learning about
                precision or your project requires it.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Declaring double Variables</h3>
              <p className="mt-2">
                Declaring means creating a variable and choosing <code>double</code> as the
                type so it can store decimal values.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`double preciseVoltage;\ndouble calibrationValue;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Initializing double</h3>
              <p className="mt-2">
                Initializing means assigning a starting decimal value when you create the
                variable.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`double sensorValue = 2.71828;\ndouble correction = -0.01;`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Use decimal literals like <code>100.0</code> when your math is intended to
                be decimal-based.
              </p>
              <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
                <p className="text-sm font-semibold text-text">Beginner tip</p>
                <p className="mt-2 text-sm leading-6 text-text/80">
                  Writing values like <code>4.2000</code> can improve readability in
                  measurement code by showing intended precision, even if the stored value
                  is approximate internally.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">double Range</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>double</code> can store a wide range of decimal values, but the
                  exact range and precision depend on the board/platform implementation.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Beginner rule: think of <code>double</code> as a decimal type often used
                  when precision matters more than a simple float example.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Like other floating-point types, <code>double</code> can still have
                  precision limits. Very small differences may not always be represented
                  exactly.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">double Memory Size</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  The memory size of <code>double</code> is platform-dependent. On some
                  boards it may be the same as <code>float</code>, while on others it may
                  use more memory for extra precision.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  This tradeoff is important in embedded systems: more precision may also
                  mean more memory usage and sometimes slower math operations.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">
                Why double Stores Decimal Numbers
              </h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Like <code>float</code>, <code>double</code> is built for values with
                fractional parts, which makes it suitable for measurements, ratios, and
                precision-oriented calculations.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is why types like <code>int</code> are not a good fit for values such
                as <code>3.7125 V</code> or calibration offsets like <code>-0.0125</code>.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use double</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>When you need decimal values and may need more precision than float</li>
                <li>Calibration math and engineering-style calculations</li>
                <li>Scientific/measurement code where precision matters</li>
                <li>Board-specific projects where double provides higher precision</li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-text/80">
                If your board treats <code>double</code> like <code>float</code>, the
                practical behavior may be similar. Always check your board documentation.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A calibrated sensor system might measure a voltage, apply a tiny offset,
                and then convert the result to a percentage. Small decimal differences may
                matter, which is why this lesson discusses <code>double</code>.
              </p>
            </div>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="double-vs-float">
          <h2 id="double-vs-float" className="text-xl font-semibold text-text">
            double vs float (Comparison)
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-text/10">
            <table className="min-w-full divide-y divide-text/10 text-sm">
              <thead className="bg-primary/5 text-left text-xs uppercase tracking-wide text-text/70">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3">double</th>
                  <th className="px-4 py-3">float</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-text/10">
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Decimal support</td>
                  <td className="px-4 py-3 text-text/80">Yes</td>
                  <td className="px-4 py-3 text-text/80">Yes</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Precision</td>
                  <td className="px-4 py-3 text-text/80">Often higher (platform-dependent)</td>
                  <td className="px-4 py-3 text-text/80">Common beginner decimal type</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Memory usage</td>
                  <td className="px-4 py-3 text-text/80">May be same as or larger than float</td>
                  <td className="px-4 py-3 text-text/80">Usually smaller or equal</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Beginner use</td>
                  <td className="px-4 py-3 text-text/80">When precision needs are discussed</td>
                  <td className="px-4 py-3 text-text/80">Default decimal lessons</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            The exact difference depends on the board. On some microcontrollers,{" "}
            <code>double</code> and <code>float</code> may behave very similarly.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="text-sm font-semibold text-text">Use float when</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                You need simple decimal values for beginner sensor examples and do not
                require extra precision.
              </p>
            </div>
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="text-sm font-semibold text-text">Use double when</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Your board supports higher precision and your calculations benefit from it.
              </p>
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
                This example stores decimal values using <code>double</code> and performs
                a calibration-style calculation.
              </p>
            </div>
            <CopyCodeButton code={codeExample} />
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <pre className="text-sm leading-7 text-text">
              <code>{codeExample}</code>
            </pre>
          </div>

          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">What this example teaches</p>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-text/75">
              <li>How to declare and initialize double variables</li>
              <li>How to apply a calibration offset to a measured value</li>
              <li>How to compute a percentage using decimal math</li>
              <li>How to think about precision-oriented decimal calculations</li>
            </ul>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Important reminder</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Even when using <code>double</code>, decimal results can still be approximate.
              The goal is often better precision, not perfect decimal storage.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>double sensorVoltage = 3.7125;</code> stores a measured decimal voltage.
            </li>
            <li>
              <code>double calibrationOffset = -0.0125;</code> stores a negative decimal
              correction used to adjust the measurement.
            </li>
            <li>
              <code>double referenceVoltage = 4.2000;</code> stores a decimal reference
              value for percentage calculation.
            </li>
            <li>
              <code>double correctedVoltage = sensorVoltage + calibrationOffset;</code>{" "}
              applies the correction to the measurement.
            </li>
            <li>
              <code>double batteryPercent = (correctedVoltage / referenceVoltage) * 100.0;</code>{" "}
              calculates a percentage using decimal math.
            </li>
            <li>
              <code>Serial.println(...)</code> prints a message after calculations are done.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Break the code into 3 parts when reading:
              <code> measured values</code> (<code>sensorVoltage</code>),
              <code> correction values</code> (<code>calibrationOffset</code>), and
              <code> final calculated values</code> (<code>correctedVoltage</code> and{" "}
              <code>batteryPercent</code>).
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A calibrated measurement system may apply a tiny correction offset before
              showing a final value. This is a common situation where decimal precision is
              important.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with double
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming double always has more precision than float on every board.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using int when decimal precision is required.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting all decimal values to be stored exactly with no precision limits.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using double everywhere without considering memory usage in embedded projects.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing decimal values with exact equality in advanced logic without tolerance checks.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for double
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>double</code> when your board and use case benefit from extra precision.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Check your board documentation to understand double size and precision.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>correctedVoltage</code> and <code>referenceVoltage</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>For simpler decimal examples, float may be enough and easier to teach first.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use intermediate variables (like <code>correctedVoltage</code>) to keep formulas readable.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Change <code>sensorVoltage</code> to <code>3.8450</code> and explain how
              <code> correctedVoltage</code> changes.
            </li>
            <li>
              Change <code>calibrationOffset</code> to <code>0.0050</code> and explain why
              a positive offset changes the result differently from a negative offset.
            </li>
            <li>
              Rename <code>batteryPercent</code> to <code>batteryPercentEstimate</code> for
              clearer meaning.
            </li>
            <li>
              Explain when <code>double</code> may be better than <code>float</code> and
              why board documentation matters.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and observe variables while stepping through examples.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${doubleDataTypeLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter nextHref="/lessons/variables-constants" />
      </div>
    </main>
  );
}
