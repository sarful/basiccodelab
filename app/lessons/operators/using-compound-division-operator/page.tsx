import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCompoundDivisionOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int blinkDelay = 800;
int divisor = 2;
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
  blinkDelay /= divisor;

  if (blinkDelay < 100) {
    blinkDelay = 800;
  }

  Serial.print("cycleCount = ");
  Serial.print(cycleCount);
  Serial.print(", blinkDelay = ");
  Serial.println(blinkDelay);
}`;

export default function UsingCompoundDivisionOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingCompoundDivisionOperatorLesson.title}
          subtitle={usingCompoundDivisionOperatorLesson.subtitle}
          lessonNumber={usingCompoundDivisionOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the compound division operator (/=) does.",
            "Use /= to reduce values in one step.",
            "Compare /= with using / and = separately.",
            "Use /= in loop-based scaling-down logic.",
            "Understand how integer vs float division changes /= results.",
            "Avoid common mistakes such as division by zero."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Compound Division Operator (/=)
              </h3>
              <p className="mt-2">
                The <code>/=</code> operator divides a variable by a value and stores the result
                back in the same variable.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Compound Division Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`value /= 2;
delayMs /= divisor;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How /= Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read current variable value.</li>
                <li>Divide by right-side operand.</li>
                <li>Store quotient back into same variable.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Updating Variables with /=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>value /= 2</code> halves a value.</li>
                <li><code>timeMs /= 2</code> shortens interval progressively.</li>
                <li><code>scale /= factor</code> reduces growth values step by step.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">/= vs / and = (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x = x / 2</code> and <code>x /= 2</code> do the same update.</li>
                <li><code>/=</code> keeps loop update code shorter and clearer.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`x = x / 2;   // long form
x /= 2;      // compound form`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using /= in Loops</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In loops, <code>/=</code> is useful for reducing values quickly while keeping update
                logic compact.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real embedded examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>samplingInterval /= 2</code> for faster sample rates.</li>
                  <li><code>pwmValue /= 2</code> to dim LED intensity step by step.</li>
                  <li><code>retryDelay /= factor</code> to shorten retries over time.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use /=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Step-down scaling.</li>
                <li>Reducing delay or interval values.</li>
                <li>Shrinking ranges in repeated logic.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Integer vs Float Behavior</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                With <code>int</code>, division drops fractional parts. With <code>float</code>, fractions
                are preserved.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Type</th>
                      <th className="py-2 pr-3 font-semibold">Before</th>
                      <th className="py-2 pr-3 font-semibold">Operation</th>
                      <th className="py-2 font-semibold">After</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>int</code></td>
                      <td className="py-2 pr-3">5</td>
                      <td className="py-2 pr-3"><code>x /= 2</code></td>
                      <td className="py-2">2</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>float</code></td>
                      <td className="py-2 pr-3">5.0</td>
                      <td className="py-2 pr-3"><code>x /= 2</code></td>
                      <td className="py-2">2.5</td>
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
                This sketch uses /= to reduce blink delay after each cycle.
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
            <li><code>blinkDelay</code> starts at 800 and controls blink timing speed.</li>
            <li><code>cycleCount += 1</code> increments the loop counter each cycle.</li>
            <li><code>blinkDelay /= divisor</code> scales delay down every loop.</li>
            <li>Because <code>blinkDelay</code> is <code>int</code>, fractional parts are dropped.</li>
            <li>Minimum threshold check resets value to avoid too-fast blinking.</li>
            <li>Serial output prints each updated result for easy verification.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of cutting a rope length in half repeatedly. Each cut applies a division step,
              similar to <code>length /= 2</code> every cycle.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Current value is loaded from memory.</li>
            <li>Division operation computes quotient.</li>
            <li>Quotient is stored back in same variable.</li>
            <li>Next loop uses reduced value for behavior.</li>
            <li>Repeated loops create non-linear step-down behavior.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with /=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Dividing by zero (critical error).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Unexpected integer truncation when using int division.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Missing lower-bound reset for repeatedly reduced values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming integer division keeps decimal values.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for /=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Check divisor is never zero.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use float type if fractional precision is needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use minimum bounds and reset logic in loop-based reduction.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use float when you need fractional results.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep divisor values small and validated before dividing.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>divisor</code> from 2 to 4 and compare speed changes.</li>
            <li>Print <code>blinkDelay</code> before and after each <code>/=</code> update.</li>
            <li>Replace <code>int blinkDelay</code> with <code>float blinkDelay</code> and compare output.</li>
            <li>Add a counter to track how many times reset logic runs.</li>
          </ol>
        </section>

        {usingCompoundDivisionOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how <code>/=</code> scales down timing
                  values each loop.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCompoundDivisionOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-compound-multiplication-operator"
          nextHref="/lessons/operators/using-compound-remainder-operator"
        />
      </div>
    </main>
  );
}
