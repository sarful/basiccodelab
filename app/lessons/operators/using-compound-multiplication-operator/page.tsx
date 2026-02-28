import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCompoundMultiplicationOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int blinkDelay = 100;
int factor = 2;
int cycleCount = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(blinkDelay);
  digitalWrite(LED_PIN, LOW);
  delay(blinkDelay);

  cycleCount += 1;
  blinkDelay *= factor;

  if (blinkDelay > 800) {
    blinkDelay = 100;
  }

  Serial.print("cycleCount = ");
  Serial.print(cycleCount);
  Serial.print(", blinkDelay = ");
  Serial.println(blinkDelay);
}`;

export default function UsingCompoundMultiplicationOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingCompoundMultiplicationOperatorLesson.title}
          subtitle={usingCompoundMultiplicationOperatorLesson.subtitle}
          lessonNumber={usingCompoundMultiplicationOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the compound multiplication operator (*=) does.",
            "Use *= to scale variables in one step.",
            "Compare *= with using * and = separately.",
            "Use *= in loop-based growth patterns.",
            "Understand how *= changes values exponentially across loop cycles.",
            "Avoid common mistakes when repeatedly multiplying values."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Compound Multiplication Operator (*=)
              </h3>
              <p className="mt-2">
                The <code>*=</code> operator multiplies a variable by another value and stores the
                new result back into the same variable.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Compound Multiplication Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`value *= 2;
gain *= scaleFactor;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How *= Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read current variable value.</li>
                <li>Multiply by right-side operand.</li>
                <li>Store result back in the same variable.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Updating Variables with *=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>value *= 2</code> doubles value each cycle.</li>
                <li><code>pwm *= 2</code> quickly scales brightness steps.</li>
                <li><code>delayMs *= factor</code> increases timing exponentially.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">*= vs * and = (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x = x * 3</code> and <code>x *= 3</code> do the same update.</li>
                <li><code>*=</code> is shorter and clearer in repeated loops.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`x = x * 3;   // long form
x *= 3;      // compound form`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using *= in Loops</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use <code>*=</code> when values need to grow by scale factors each loop.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real embedded examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>sampleWindow *= 2</code> for adaptive timing intervals.</li>
                  <li><code>gain *= 2</code> while increasing amplifier sensitivity in steps.</li>
                  <li><code>pwmStep *= factor</code> for fast scaling demos.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use *=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Scaling values quickly.</li>
                <li>Exponential growth examples.</li>
                <li>Loop-based gain adjustments.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Loop Growth Table</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This shows how <code>blinkDelay</code> changes with <code>*= 2</code> each cycle.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Cycle</th>
                      <th className="py-2 pr-3 font-semibold">blinkDelay</th>
                      <th className="py-2 font-semibold">Update</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">Start</td>
                      <td className="py-2 pr-3">100</td>
                      <td className="py-2">Initial value</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">After loop 1</td>
                      <td className="py-2 pr-3">200</td>
                      <td className="py-2"><code>100 *= 2</code></td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">After loop 2</td>
                      <td className="py-2 pr-3">400</td>
                      <td className="py-2"><code>200 *= 2</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">After loop 3</td>
                      <td className="py-2 pr-3">800</td>
                      <td className="py-2"><code>400 *= 2</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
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
                This sketch uses *= to multiply blink delay after each cycle.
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
            <li><code>blinkDelay</code> starts at 100 ms and controls blink timing.</li>
            <li><code>cycleCount += 1</code> increments each loop for progress tracking.</li>
            <li><code>blinkDelay *= factor</code> multiplies delay by 2 on every cycle.</li>
            <li>This creates fast growth: 100, 200, 400, 800, ...</li>
            <li>Reset logic prevents value from growing beyond practical range.</li>
            <li>Serial output helps you verify each scaled value in sequence.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Imagine folding paper where thickness doubles each fold. That doubling behavior is
              exactly how <code>*= 2</code> scales a value.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Current variable value is loaded.</li>
            <li>Multiplication executes with right operand.</li>
            <li>Result is stored back into same variable.</li>
            <li>Next loop uses the scaled value.</li>
            <li>Repeated multiplication creates non-linear growth.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with *=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting initialization before applying <code>*=</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using large factors that overflow quickly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Missing max-bound reset in growing loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using integer types without checking potential overflow limits.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for *=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use small multiplication factors for predictable behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Add upper bounds and reset logic to control growth.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log scaled values in Serial while tuning.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep multiplication factors small for controlled growth.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always define upper bounds and reset conditions.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>factor</code> from 2 to 3 and compare growth speed.</li>
            <li>Print <code>blinkDelay</code> before and after <code>*=</code>.</li>
            <li>Set max threshold to 500 instead of 800 and observe reset timing.</li>
            <li>Add a counter for total reset events in the loop.</li>
          </ol>
        </section>

        {usingCompoundMultiplicationOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how <code>*=</code> scales values each loop cycle.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCompoundMultiplicationOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-compound-subtraction-operator"
          nextHref="/lessons/operators/using-compound-division-operator"
        />
      </div>
    </main>
  );
}
