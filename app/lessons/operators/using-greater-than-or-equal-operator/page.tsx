import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingGreaterThanOrEqualOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
const int THRESHOLD = 2000;

int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = analogRead(A0);

  if (sensorValue >= THRESHOLD) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("At or above threshold -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Below threshold -> LED OFF");
  }

  Serial.print("sensorValue = ");
  Serial.println(sensorValue);
  delay(300);
}`;

export default function UsingGreaterThanOrEqualOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingGreaterThanOrEqualOperatorLesson.title}
          subtitle={usingGreaterThanOrEqualOperatorLesson.subtitle}
          lessonNumber={usingGreaterThanOrEqualOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the greater-than-or-equal operator (>=) does.",
            "Use >= for inclusive threshold checks.",
            "Compare >= with > and choose correctly.",
            "Use >= safely in if/else conditions.",
            "Understand inclusive threshold behavior in real sensor systems.",
            "Avoid common mistakes in inclusive comparisons."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Greater Than or Equal To Operator (&gt;=)
              </h3>
              <p className="mt-2">
                The <code>&gt;=</code> operator checks whether the left value is greater than or equal to
                the right value.
              </p>
              <p className="mt-2">
                Condition is true for both cases: larger value or exact equal value.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Greater Than or Equal To Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (valueA >= valueB) {
  // runs when valueA is equal to or larger than valueB
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How &gt;= Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate left and right expressions.</li>
                <li>Check if left is larger than right.</li>
                <li>If not larger, check if both are equal.</li>
                <li>Return true if either condition is satisfied.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                This inclusive check is ideal when reaching the exact limit should also trigger the action.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Comparing Variables and Values</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>sensorValue &gt;= THRESHOLD</code> for inclusive threshold checks.</li>
                <li><code>batteryPercent &gt;= 20</code> to allow feature when minimum is reached.</li>
                <li><code>counter &gt;= limit</code> to trigger actions at or beyond target.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">&gt;= vs &gt; (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>&gt;</code> passes only when left is strictly larger.</li>
                <li><code>&gt;=</code> passes when left is equal or larger.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 pr-3 font-semibold">Value = 2000</th>
                      <th className="py-2 font-semibold">Behavior</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>value &gt; 2000</code></td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">Only 2001 and above pass</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>value &gt;= 2000</code></td>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2">2000 and above pass</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`if (value > 2000)  { /* 2001+ */ }
if (value >= 2000) { /* 2000+ */ }`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using &gt;= in Conditions</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use <code>&gt;=</code> when hitting the exact threshold should also trigger behavior.
                This is common in safety limits and minimum requirements.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>if (batteryPercent &gt;= 20)</code> for minimum battery operation.</li>
                  <li><code>if (temperatureC &gt;= maxSafeTemp)</code> for overheat protection.</li>
                  <li><code>if (score &gt;= passMark)</code> for pass/fail logic.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use &gt;=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Minimum pass conditions (at least X).</li>
                <li>Inclusive threshold alerts.</li>
                <li>Counter checks for reaching or passing milestones.</li>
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
                This sketch turns LED ON when sensor value is at or above the threshold.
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
            <li>Read sensor value from analog input.</li>
            <li>
              Compare with <code>sensorValue &gt;= THRESHOLD</code>.
            </li>
            <li>LED turns ON when value equals threshold or goes above it.</li>
            <li>Else branch runs only when value is lower than threshold.</li>
            <li>Serial output prints current value for tuning and debugging.</li>
            <li><code>delay(300)</code> keeps output transitions easy to observe.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Entry is allowed when age is 18 or older. Here, 18 should pass, so the condition is
              <code> age &gt;= 18</code>, not <code>age &gt; 18</code>.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Operands are loaded into comparison logic.</li>
            <li>Hardware checks greater-than path and equality path.</li>
            <li>Boolean result is generated from combined checks.</li>
            <li>Program selects corresponding if/else branch.</li>
            <li>Loop repeats with updated sensor value and re-evaluates the inclusive check.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with &gt;=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>&gt;</code> when equal-value case should pass.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Setting wrong threshold value and misreading behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not logging values, making inclusive comparison bugs hard to detect.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing strict limits with inclusive limits in system requirements.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for &gt;=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use named constants for threshold values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document whether your check is strict (&gt;) or inclusive (&gt;=).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print compared values while tuning hardware thresholds.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document threshold intent in comments (strict vs inclusive).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Set <code>THRESHOLD</code> to a value you can reach easily and test equal-case behavior.</li>
            <li>Replace <code>&gt;=</code> with <code>&gt;</code> and compare results at exact threshold.</li>
            <li>Print both threshold and sensor value each loop for debugging.</li>
            <li>Add an additional condition like <code>systemEnabled == true</code> with <code>&amp;&amp;</code>.</li>
          </ol>
        </section>

        {usingGreaterThanOrEqualOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and test inclusive threshold behavior with <code>&gt;=</code>.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingGreaterThanOrEqualOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-greater-than-operator"
          nextHref="/lessons/operators/using-less-than-operator"
        />
      </div>
    </main>
  );
}
