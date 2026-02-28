import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { floatDataTypeLesson } from "@/content/lessons";

const codeExample = `float voltage = 3.30;
float temperatureC = 27.5;
float offset = 0.5;

void setup() {
  Serial.begin(115200);

  float adjustedTemp = temperatureC + offset;
  float voltagePercent = (voltage / 3.30) * 100.0;

  Serial.println("Float values calculated");
}

void loop() {
  // Lesson focus is decimal values in setup()
}`;

const floatSyntaxExamples = `float temperature;
float voltage = 3.3;
float ratio = 0.75;`;

export default function FloatDataTypeLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={floatDataTypeLesson.title}
          subtitle={floatDataTypeLesson.subtitle}
          lessonNumber={floatDataTypeLesson.lessonNumber}
          totalLessons={8}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that float stores decimal (fractional) numbers.",
            "Learn float syntax, declaration, initialization, range, and memory size basics.",
            "Compare float and double in beginner-friendly language.",
            "Use float values for measurements, percentages, and sensor calculations.",
            "Avoid common mistakes when working with decimal values in Arduino code.",
            "Understand that float values are approximate and may not store every decimal exactly."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is float</h3>
              <p className="mt-2">
                <code>float</code> is a data type used to store decimal numbers (numbers
                with a fractional part), such as <code>3.14</code>, <code>0.5</code>, or{" "}
                <code>27.5</code>.
              </p>
              <p className="mt-2">
                It is commonly used for sensor readings, voltages, temperatures, and
                percentage calculations.
              </p>
              <p className="mt-2">
                If your value includes a decimal point and you care about the fractional
                part, <code>float</code> is usually a better choice than <code>int</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">float Syntax</h3>
              <p className="mt-2">Basic syntax:</p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>float variableName;</code>
              </pre>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{floatSyntaxExamples}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Beginners often use <code>float</code> for sensor values first because
                many real-world measurements are not whole numbers.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Declaring float Variables</h3>
              <p className="mt-2">
                Declaring means creating a variable and choosing <code>float</code> as the
                type so it can store decimal values.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`float humidity;\nfloat sensorVoltage;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Initializing float</h3>
              <p className="mt-2">
                Initializing means giving the variable a starting decimal value.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`float tempC = 26.5;\nfloat threshold = 0.75;`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Adding <code>.0</code> (like <code>100.0</code>) can make your decimal math
                intention clearer for beginners.
              </p>
              <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
                <p className="text-sm font-semibold text-text">Beginner tip</p>
                <p className="mt-2 text-sm leading-6 text-text/80">
                  Writing <code>100.0</code> instead of <code>100</code> helps signal that
                  you want decimal math, not just whole-number thinking.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">float Range</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>float</code> can store a wide range of decimal values (very small
                  and very large), but with limited precision. That means it may not store
                  every decimal exactly.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  For example, a calculation may print a value like <code>0.299999</code>{" "}
                  instead of exactly <code>0.3</code>. This is normal for floating-point
                  numbers.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">float Memory Size</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  In many Arduino/ESP32 examples, <code>float</code> commonly uses 4 bytes
                  of memory. This gives decimal support with limited precision.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  This is usually fine for beginner projects, but it is good to remember
                  that decimal support costs more memory than small integer types.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">
                Why float Stores Decimal Numbers
              </h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Unlike <code>int</code>, which stores whole numbers only, <code>float</code>{" "}
                is designed to store values with fractional parts. This is why it is useful
                for measurements like <code>27.5 C</code> or <code>3.30 V</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Internally, the value is stored in a floating-point format, which allows a
                decimal-like representation but with limited exact precision.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use float</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Temperature or humidity values with decimals</li>
                <li>Voltage/current measurements</li>
                <li>Ratios, percentages, and scaling calculations</li>
                <li>Math where whole numbers are not enough</li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-text/80">
                If the value is always a whole number (like a pin number or simple counter),
                use <code>int</code> instead to keep the code simpler.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A room temperature sensor may report values like <code>26.8 C</code>. A
                battery monitor may read <code>3.72 V</code>. These are natural examples
                for <code>float</code> because they include decimal parts.
              </p>
            </div>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="float-vs-double">
          <h2 id="float-vs-double" className="text-xl font-semibold text-text">
            float vs double (Comparison)
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-text/10">
            <table className="min-w-full divide-y divide-text/10 text-sm">
              <thead className="bg-primary/5 text-left text-xs uppercase tracking-wide text-text/70">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3">float</th>
                  <th className="px-4 py-3">double</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-text/10">
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Main use</td>
                  <td className="px-4 py-3 text-text/80">Decimal values (common beginner use)</td>
                  <td className="px-4 py-3 text-text/80">Higher precision decimal values (platform-dependent)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Memory/precision</td>
                  <td className="px-4 py-3 text-text/80">Usually less than or equal to double</td>
                  <td className="px-4 py-3 text-text/80">May have more precision (depends on board)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Beginner choice</td>
                  <td className="px-4 py-3 text-text/80">Very common</td>
                  <td className="px-4 py-3 text-text/80">Learn after float basics</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            For beginner Arduino/ESP32 lessons, <code>float</code> is usually enough for
            basic sensor and measurement examples.
          </p>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner note</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              On some boards, <code>double</code> may behave very similarly to{" "}
              <code>float</code>. On others, it may provide more precision. Always check
              board/platform documentation when precision matters.
            </p>
          </div>
        </section>

        <section aria-labelledby="example-code" className="edu-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="example-code" className="text-lg font-semibold text-text">
                Example Code
              </h2>
              <p className="mt-1 text-sm text-text/70">
                This example stores decimal measurements and performs simple float calculations.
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
              <li>How to declare and initialize float variables</li>
              <li>How to add decimal values with float</li>
              <li>How to compute a percentage using decimal math</li>
              <li>Why decimal values are useful in measurement-based projects</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>float voltage = 3.30;</code> stores a decimal voltage value.
            </li>
            <li>
              <code>float temperatureC = 27.5;</code> stores a decimal temperature.
            </li>
            <li>
              <code>float offset = 0.5;</code> stores a decimal correction value.
            </li>
            <li>
              <code>float adjustedTemp = temperatureC + offset;</code> adds decimal values.
            </li>
            <li>
              <code>float voltagePercent = (voltage / 3.30) * 100.0;</code> uses decimal
              math to calculate a percentage.
            </li>
            <li>
              <code>Serial.println(...)</code> is used to print a message after the
              calculations are complete.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              When reading float code, first identify:
              <code> measured values</code> (like <code>voltage</code>),
              <code> correction values</code> (like <code>offset</code>), and
              <code> calculated values</code> (like <code>adjustedTemp</code> or{" "}
              <code>voltagePercent</code>).
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A battery monitor may read a voltage like <code>3.72 V</code> and calculate
              a battery percentage using float values.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with float
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using int when a value needs decimals (losing the fractional part).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting every decimal result to be exact (float precision is limited).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to use decimal values (like <code>100.0</code>) in calculations when needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using too many floats in memory-limited projects without planning.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing float values with exact equality in advanced logic without tolerance checks.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for float
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>float</code> for measurements and values with decimals.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>temperatureC</code>, <code>voltage</code>, and <code>humidityPercent</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Remember that float values are approximate, not always perfectly exact.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>For simple whole-number counters and pin numbers, use int instead of float.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep formulas readable by using intermediate float variables like <code>adjustedTemp</code>.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Change <code>temperatureC</code> to <code>30.2</code> and explain how
              <code> adjustedTemp</code> changes.
            </li>
            <li>
              Change <code>offset</code> from <code>0.5</code> to <code>-0.3</code> and
              explain what a negative correction means.
            </li>
            <li>
              Rename <code>voltagePercent</code> to <code>batteryPercentEstimate</code> for
              clearer meaning.
            </li>
            <li>
              Explain why <code>float</code> is a better choice than <code>int</code> for
              voltage values like <code>3.30</code>.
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
              href={`/simulator/arduino/workbench?example=${floatDataTypeLesson.simulatorExampleId}`}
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
