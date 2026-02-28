import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingAdditionOperatorLesson } from "@/content/lessons";

const codeExample = `int ledPin = 2;
int baseDelay = 300;
int extraDelay = 200;
long totalMs = 0;
float voltageA = 1.5;
float voltageB = 1.8;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int blinkDelay = baseDelay + extraDelay;
  float totalVoltage = voltageA + voltageB;

  digitalWrite(ledPin, HIGH);
  delay(blinkDelay);
  digitalWrite(ledPin, LOW);
  delay(blinkDelay);

  totalMs += blinkDelay;

  Serial.print("blinkDelay = ");
  Serial.println(blinkDelay);
  Serial.print("totalVoltage = ");
  Serial.println(totalVoltage);
  Serial.print("totalMs = ");
  Serial.println(totalMs);
}`;

export default function UsingAdditionOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingAdditionOperatorLesson.title}
          subtitle={usingAdditionOperatorLesson.subtitle}
          lessonNumber={usingAdditionOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the + operator does in Arduino.",
            "Use + with variables, constants, and expressions.",
            "Apply + with int, long, and float values.",
            "Understand the difference between + and +=.",
            "Avoid overflow and common type-conversion mistakes when adding values."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Addition Operator (+)
              </h3>
              <p className="mt-2">
                The <code>+</code> operator adds two values and returns the result.
              </p>
              <p className="mt-2">
                In Arduino, it is commonly used for counters, timing math, and sensor calculations.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Addition Operator Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = valueA + valueB;
result = variable + 10;
result = (a + b) + c;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How + Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read the value on the left side of <code>+</code>.</li>
                <li>Read the value on the right side of <code>+</code>.</li>
                <li>Add both values and produce one result.</li>
                <li>Store or use that result in the current statement.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                The result type can change based on input types. For example, <code>int + float</code>{" "}
                gives a float result.
              </p>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">Adding Variables and Constants</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                You can add variable + variable, variable + constant, or constant + constant.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`int delayA = 300;
int delayB = 200;
int totalDelay = delayA + delayB;`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">+ with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>int + int</code> gives an integer result.</li>
                <li><code>long + int</code> is promoted to a wider integer type.</li>
                <li><code>float + int</code> gives a float result.</li>
                <li>Use a suitable type to avoid overflow in big additions.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 pr-3 font-semibold">Output Type</th>
                      <th className="py-2 font-semibold">Example Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>int + int</code></td>
                      <td className="py-2 pr-3">int</td>
                      <td className="py-2"><code>200 + 100 = 300</code></td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>long + int</code></td>
                      <td className="py-2 pr-3">long</td>
                      <td className="py-2"><code>70000L + 100 = 70100</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>float + int</code></td>
                      <td className="py-2 pr-3">float</td>
                      <td className="py-2"><code>1.5 + 2 = 3.5</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">+ vs += (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>a = a + b;</code> and <code>a += b;</code> are equivalent.</li>
                <li><code>+=</code> is shorter and often easier to read for repeated updates.</li>
                <li>
                  Use <code>+</code> when you want to build a new expression, and <code>+=</code> when
                  you want to update the same variable.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use +</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Building elapsed-time totals</li>
                <li>Combining sensor values</li>
                <li>Computing thresholds and offsets</li>
                <li>Increasing counters in loops</li>
              </ul>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">Overflow and Wrap-Around</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If the result is bigger than the variable can store, overflow happens. The value wraps
                to an unexpected number.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-error/20 bg-bg p-3 text-xs text-text">
                <code>{`int x = 32760;
x = x + 20; // overflow on many boards`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Use <code>long</code> or <code>unsigned long</code> when sums can grow large.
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
                This sketch uses <code>+</code> for delay math and float addition, then uses{" "}
                <code>+=</code> to accumulate total time.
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

        <section className="edu-card p-6 sm:p-8" aria-labelledby="code-explanation">
          <h2 id="code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li><code>int ledPin = 2;</code> stores LED pin number once for reuse.</li>
            <li><code>baseDelay</code> and <code>extraDelay</code> hold separate timing parts.</li>
            <li><code>long totalMs = 0;</code> keeps a growing total without early overflow.</li>
            <li><code>float voltageA</code> and <code>voltageB</code> store decimal values.</li>
            <li><code>blinkDelay = baseDelay + extraDelay</code> calculates one combined delay.</li>
            <li><code>totalVoltage = voltageA + voltageB</code> performs decimal addition.</li>
            <li>LED turns ON, waits, turns OFF, then waits again using <code>blinkDelay</code>.</li>
            <li><code>totalMs += blinkDelay</code> adds current cycle delay to running total.</li>
            <li><code>Serial.print/println</code> shows current computed values in monitor.</li>
            <li>The loop repeats, so totals and prints keep updating continuously.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of a school day timer: class time + break time = one full period. After each
              period, you add that period time to your total day time.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="inside-view">
          <h2 id="inside-view" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Compiler generates machine instructions for add operation.</li>
            <li>CPU loads left operand and right operand into working registers.</li>
            <li>ALU executes addition in binary form.</li>
            <li>Status flags may change (carry/overflow depending on architecture).</li>
            <li>Result is written back to the destination register/memory variable.</li>
            <li>Next line executes using updated value.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm font-semibold text-text">Why this matters for beginners</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Understanding this flow helps you debug wrong totals, unexpected negative numbers,
              and loop counters that behave strangely after many iterations.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with +
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using a too-small data type and causing overflow.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing integer math and expecting decimal output without float types.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>+</code> for numeric math with text concatenation behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Writing <code>x =+ 5</code> by mistake instead of <code>x += 5</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Adding values before variables are initialized to known defaults.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for +
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Choose the correct data type before adding values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use meaningful names for intermediate math results.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>+=</code> for clean repeated accumulation.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print values with Serial while learning math flow.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use temporary variables to make long expressions easy to read.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>For long-running totals, prefer wider types like <code>long</code>.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>baseDelay</code> from 300 to 400 and observe new <code>blinkDelay</code>.</li>
            <li>Add <code>int warmup = 100;</code> and compute <code>int cycle = blinkDelay + warmup;</code>.</li>
            <li>
              Create <code>float avgVoltage = totalVoltage / 2.0;</code> and print it in Serial Monitor.
            </li>
            <li>
              Replace one <code>totalMs += blinkDelay;</code> with <code>totalMs = totalMs + blinkDelay;</code> and
              compare behavior.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and step through + and += behavior line by line.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingAdditionOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-assignment-operator"
          nextHref="/lessons/operators/using-subtraction-operator"
        />
      </div>
    </main>
  );
}
