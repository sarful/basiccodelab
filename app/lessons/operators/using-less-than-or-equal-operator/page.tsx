import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingLessThanOrEqualOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
const int LIMIT = 1200;

int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = analogRead(A0);

  if (sensorValue <= LIMIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("At or below limit -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Above limit -> LED OFF");
  }

  Serial.print("sensorValue = ");
  Serial.println(sensorValue);
  delay(300);
}`;

export default function UsingLessThanOrEqualOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingLessThanOrEqualOperatorLesson.title}
          subtitle={usingLessThanOrEqualOperatorLesson.subtitle}
          lessonNumber={usingLessThanOrEqualOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the less-than-or-equal operator (<=) checks.",
            "Use <= for inclusive upper-limit comparisons.",
            "Compare <= with < and choose correctly for boundary behavior.",
            "Use <= in if/else conditions with sensor data.",
            "Predict branch behavior at below, equal, and above edge values.",
            "Avoid common inclusive-comparison mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Less Than or Equal To Operator (&lt;=)
              </h3>
              <p className="mt-2">
                The <code>&lt;=</code> operator checks whether the left value is smaller than or equal
                to the right value.
              </p>
              <p className="mt-2">
                This means two cases return true: lower-than and exactly-equal.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Less Than or Equal To Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (valueA <= valueB) {
  // runs when valueA is smaller than or equal to valueB
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How &lt;= Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate the left and right expressions.</li>
                <li>Check if left is smaller than right.</li>
                <li>If not smaller, check equality.</li>
                <li>Return true if either lower-than or equal case is true.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Comparing Variables and Values</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>temperatureC &lt;= maxSafeTemp</code> for safe-range checks.</li>
                <li><code>batteryPercent &lt;= 20</code> for low-battery action at boundary.</li>
                <li><code>sensorValue &lt;= LIMIT</code> when equal should still pass.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">&lt;= vs &lt; (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>&lt;</code> passes only strictly smaller values.</li>
                <li><code>&lt;=</code> passes smaller values and equal value.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 pr-3 font-semibold">Value = 1200</th>
                      <th className="py-2 font-semibold">Behavior</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>value &lt; 1200</code></td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">Only 1199 and below pass</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>value &lt;= 1200</code></td>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2">1200 and below pass</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using &lt;= in Conditions</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use <code>&lt;=</code> when the boundary value should be included in the true case.
                This is common in limit checks and threshold-based control.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real embedded examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>if (motorTemp &lt;= maxTemp)</code>: keep motor running in safe range.</li>
                  <li><code>if (batteryDropCount &lt;= 3)</code>: allow retry attempts up to limit.</li>
                  <li><code>if (distanceCm &lt;= stopDistance)</code>: trigger stop at boundary too.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use &lt;=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Inclusive upper-limit checks.</li>
                <li>Safety limits where boundary counts as acceptable.</li>
                <li>Threshold logic where equal value should trigger action.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Edge-Value Behavior (Important)</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Boundary checks are where most beginner bugs happen. Always test three points:
                below, exactly equal, and above.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">sensorValue</th>
                      <th className="py-2 pr-3 font-semibold">Condition</th>
                      <th className="py-2 font-semibold">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">1199</td>
                      <td className="py-2 pr-3"><code>1199 &lt;= 1200</code></td>
                      <td className="py-2">true (if-branch)</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">1200</td>
                      <td className="py-2 pr-3"><code>1200 &lt;= 1200</code></td>
                      <td className="py-2">true (if-branch)</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">1201</td>
                      <td className="py-2 pr-3"><code>1201 &lt;= 1200</code></td>
                      <td className="py-2">false (else-branch)</td>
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
                This sketch turns LED ON when the value is at or below the limit.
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
            <li><code>const int LIMIT = 1200;</code> defines an inclusive boundary value.</li>
            <li><code>sensorValue = analogRead(A0);</code> reads the latest input sample each loop.</li>
            <li><code>if (sensorValue &lt;= LIMIT)</code> checks below-limit and equal-limit together.</li>
            <li>If true, LED is set HIGH and a clear Serial message is printed.</li>
            <li>If false, value is above limit, so LED is set LOW and else message is printed.</li>
            <li><code>Serial.print</code> lines help verify exact runtime values against the limit.</li>
            <li><code>delay(300)</code> slows the cycle so branch transitions are easy to observe.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A parking gate allows vehicles with height up to and including 2.0 m. That rule is
              <code>height &lt;= 2.0</code>. At exactly 2.0 m, the gate still allows entry.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Left and right operands are evaluated.</li>
            <li>The CPU checks lower-than path and equality path.</li>
            <li>A boolean result (true/false) is generated.</li>
            <li>Compiler-generated branch instruction picks if or else block.</li>
            <li>GPIO state is updated so hardware reflects branch decision.</li>
            <li>Serial monitor confirms runtime decision with textual feedback.</li>
            <li>Loop repeats with new readings and re-checks the boundary.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with &lt;=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>&lt;</code> when equal should be allowed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Setting wrong limit value and misreading boundary behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not testing exact boundary values like 1200 in this example.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing values from different scales without conversion.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for &lt;=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use named constants for comparison boundaries.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document whether the check is strict (<code>&lt;</code>) or inclusive (<code>&lt;=</code>).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Test below-limit, equal-limit, and above-limit values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep threshold constants centralized so updates stay consistent.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial logs that print both current value and limit for fast debugging.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Set <code>LIMIT</code> to 1000 and test 999, 1000, and 1001.</li>
            <li>Replace <code>&lt;=</code> with <code>&lt;</code> and compare the 1000 boundary result.</li>
            <li>Print both <code>sensorValue</code> and <code>LIMIT</code> each loop.</li>
            <li>Add <code>&amp;&amp; systemEnabled</code> so condition only runs when enabled.</li>
          </ol>
        </section>

        {usingLessThanOrEqualOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and test below, equal, and above boundary behavior with <code>&lt;=</code>.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingLessThanOrEqualOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-less-than-operator"
          nextHref="/lessons/operators/using-not-equal-to-operator"
        />
      </div>
    </main>
  );
}
