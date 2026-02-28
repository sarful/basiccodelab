import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingLessThanOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
const int LIMIT = 1200;

int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = analogRead(A0);

  if (sensorValue < LIMIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Value is below limit -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Value reached or exceeded limit -> LED OFF");
  }

  Serial.print("sensorValue = ");
  Serial.println(sensorValue);
  delay(300);
}`;

export default function UsingLessThanOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingLessThanOperatorLesson.title}
          subtitle={usingLessThanOperatorLesson.subtitle}
          lessonNumber={usingLessThanOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the less-than operator (<) checks.",
            "Use < for strict upper-limit comparisons.",
            "Compare < with <= and choose the correct one.",
            "Apply < in if/else conditions with sensor values.",
            "Predict branch behavior at edge values (below, equal, above).",
            "Avoid common comparison mistakes in Arduino code."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Less Than Operator (&lt;)
              </h3>
              <p className="mt-2">
                The <code>&lt;</code> operator checks if the left value is strictly smaller than the
                right value.
              </p>
              <p className="mt-2">
                If both values are equal, the result is false because <code>&lt;</code> does not include
                equality.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Less Than Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (valueA < valueB) {
  // runs only when valueA is smaller than valueB
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How &lt; Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate the left and right expressions.</li>
                <li>Compare their numeric values.</li>
                <li>Return true only if left is smaller than right.</li>
                <li>Return false when left is equal to or greater than right.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Comparing Variables and Values</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>temperatureC &lt; minTemp</code> for cold alerts.</li>
                <li><code>batteryPercent &lt; 20</code> for low-battery warnings.</li>
                <li><code>sensorValue &lt; LIMIT</code> for under-threshold actions.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">&lt; vs &lt;= (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>&lt;</code> means strictly smaller.</li>
                <li><code>&lt;=</code> means smaller or equal.</li>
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
              <h3 className="text-lg font-semibold text-text">Using &lt; in Conditions</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use <code>&lt;</code> when your logic should run only before a limit is reached.
                This is useful in warning logic and pre-limit control behavior.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real embedded examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>if (tankLevel &lt; 10)</code>: show low-water warning.</li>
                  <li><code>if (batteryPercent &lt; 15)</code>: reduce power usage mode.</li>
                  <li><code>if (lightValue &lt; darkLimit)</code>: turn hallway LED ON.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use &lt;</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Low threshold checks (below minimum).</li>
                <li>Pre-limit warnings before reaching a boundary.</li>
                <li>Strict comparisons where equal should not pass.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Edge-Value Behavior (Important)</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Most logic bugs happen at boundary values. Always test three cases:
                just below limit, exactly at limit, and just above limit.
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
                      <td className="py-2 pr-3"><code>1199 &lt; 1200</code></td>
                      <td className="py-2">true (if-branch)</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">1200</td>
                      <td className="py-2 pr-3"><code>1200 &lt; 1200</code></td>
                      <td className="py-2">false (else-branch)</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">1201</td>
                      <td className="py-2 pr-3"><code>1201 &lt; 1200</code></td>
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
                This sketch turns LED ON only when the sensor value is below the limit.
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
            <li>
              <code>const int LIMIT = 1200;</code> defines the strict boundary for low-value behavior.
            </li>
            <li>
              <code>sensorValue = analogRead(A0);</code> gets the latest analog reading each loop.
            </li>
            <li>
              <code>if (sensorValue &lt; LIMIT)</code> checks only values lower than 1200.
            </li>
            <li>
              If true, LED turns ON and Serial prints a below-limit message.
            </li>
            <li>
              If false (equal or greater), LED turns OFF and Serial prints the else message.
            </li>
            <li>
              <code>Serial.print</code> + <code>Serial.println</code> output live values so you can verify
              branch decisions.
            </li>
            <li>
              <code>delay(300)</code> slows updates to keep transitions readable in simulator/monitor.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of a speed warning set at 60. Rule: warn only when speed is less than 60 for
              slow-speed guidance. At exactly 60, condition <code>speed &lt; 60</code> is false.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Both comparison operands are evaluated.</li>
            <li>The MCU comparison unit checks whether left is strictly lower than right.</li>
            <li>A boolean result is produced (true/false).</li>
            <li>The compiler-generated branch instruction chooses if or else block.</li>
            <li>GPIO write updates LED state to reflect the selected branch.</li>
            <li>Serial output confirms runtime decision for debugging.</li>
            <li>The loop repeats and checks again with new input values.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with &lt;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>&lt;</code> when equality should also be allowed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing <code>&lt;</code> and <code>&gt;</code> accidentally in threshold checks.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Skipping Serial prints and guessing comparison behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing values with different scales (for example raw ADC vs mapped percentage).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for &lt;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear constant names like <code>MIN_TEMP</code> or <code>LIMIT</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document whether the boundary should include equality.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Test around edge values: just below, exactly equal, and just above.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep threshold constants in one place so changes are safe and predictable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear Serial logs that include both current value and limit.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Set <code>LIMIT</code> to 1000 and test values 999, 1000, and 1001.</li>
            <li>Change <code>&lt;</code> to <code>&lt;=</code> and note behavior change at exactly 1000.</li>
            <li>Print both <code>sensorValue</code> and <code>LIMIT</code> each loop.</li>
            <li>Add a second condition with <code>&amp;&amp;</code> to require system enable flag.</li>
          </ol>
        </section>

        {usingLessThanOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and test below-limit and exact-limit behavior using <code>&lt;</code>.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingLessThanOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-greater-than-or-equal-operator"
          nextHref="/lessons/operators/using-less-than-or-equal-operator"
        />
      </div>
    </main>
  );
}
