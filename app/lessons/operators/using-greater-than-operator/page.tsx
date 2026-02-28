import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingGreaterThanOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
const int LDR_PIN = A0;
const int THRESHOLD = 2000;

int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = analogRead(LDR_PIN);

  if (sensorValue > THRESHOLD) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Sensor is above threshold -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Sensor is not above threshold -> LED OFF");
  }

  Serial.print("sensorValue = ");
  Serial.println(sensorValue);
  delay(300);
}`;

export default function UsingGreaterThanOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingGreaterThanOperatorLesson.title}
          subtitle={usingGreaterThanOperatorLesson.subtitle}
          lessonNumber={usingGreaterThanOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the greater-than operator (>) does.",
            "Use > to compare variables and constant values.",
            "Understand > vs >= and choose the correct comparison.",
            "Use > in if/else conditions for threshold-based decisions.",
            "Understand strict-threshold behavior in real Arduino signals.",
            "Avoid common mistakes in greater-than comparisons."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Greater Than Operator (&gt;)
              </h3>
              <p className="mt-2">
                The <code>&gt;</code> operator checks whether the left value is larger than the right value.
              </p>
              <p className="mt-2">
                If left is bigger, result is <code>true</code>. Otherwise, result is <code>false</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Greater Than Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (valueA > valueB) {
  // runs when valueA is bigger
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How &gt; Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate left expression value.</li>
                <li>Evaluate right expression value.</li>
                <li>Compare both values numerically.</li>
                <li>Return true if left is strictly larger.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Strictly larger means equal values do not pass the condition. For equal values, use{" "}
                <code>&gt;=</code> when needed.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Comparing Variables and Values</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>sensorValue &gt; 2000</code> checks threshold crossing.</li>
                <li><code>currentTemp &gt; maxTemp</code> checks limit exceed condition.</li>
                <li><code>counter &gt; 10</code> checks progression beyond a point.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">&gt; vs &gt;= (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>&gt;</code> means strictly greater than.</li>
                <li><code>&gt;=</code> means greater than or equal to.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[520px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 pr-3 font-semibold">Value = 2000</th>
                      <th className="py-2 font-semibold">Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>value &gt; 2000</code></td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">Only values 2001+ pass</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>value &gt;= 2000</code></td>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2">Value 2000 and above pass</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`if (score > 80)   { /* only 81+ */ }
if (score >= 80)  { /* 80 and above */ }`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using &gt; in Conditions</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In Arduino projects, <code>&gt;</code> is often used for threshold decisions such as
                turning on outputs when sensor readings go above a limit.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>if (temperature &gt; maxAllowed)</code> for overheat warning.</li>
                  <li><code>if (distanceCm &gt; safeDistance)</code> for motion decisions.</li>
                  <li><code>if (batteryPercent &gt; 20)</code> to allow high-power actions.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use &gt;</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Temperature or light threshold alerts.</li>
                <li>Detecting value growth beyond safe range.</li>
                <li>Flow control after counters exceed target values.</li>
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
                This sketch turns LED ON only when the sensor value is greater than the threshold.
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
            <li><code>sensorValue &gt; THRESHOLD</code> compares current reading with limit.</li>
            <li>When true, LED turns ON and serial message confirms threshold exceeded.</li>
            <li>When false, LED turns OFF and message shows condition not met.</li>
            <li>Serial prints current value for real-time debugging.</li>
            <li><code>delay(300)</code> keeps readings easy to observe in Serial Monitor.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A speed alarm triggers only when speed is greater than the limit, not when it is exactly
              equal to the limit.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU loads both operands into comparison logic.</li>
            <li>Comparator checks if left operand is numerically larger.</li>
            <li>Comparator returns a boolean result.</li>
            <li>Program branches to matching if/else block using that result.</li>
            <li>Loop repeats with new sensor values, producing dynamic threshold behavior.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with &gt;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>&gt;</code> when <code>&gt;=</code> was required.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing wrong variable or wrong threshold value.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not printing values during debugging, making condition errors hard to detect.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Choosing <code>&gt;</code> when inclusive threshold behavior was required.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for &gt;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear constant names like <code>THRESHOLD</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print compared values while tuning thresholds.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Double-check whether strict or inclusive comparison is intended.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep thresholds in named constants so tuning is easy and safe.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>THRESHOLD</code> to a lower value and observe LED behavior.</li>
            <li>Replace one <code>&gt;</code> with <code>&gt;=</code> and compare outcome.</li>
            <li>Print both threshold and sensor value each cycle for debugging.</li>
            <li>Add a second condition with <code>&amp;&amp;</code> (for example, only if system is enabled).</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and test threshold comparisons with live values.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingGreaterThanOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-equal-to-operator"
          nextHref="/lessons/operators/using-greater-than-or-equal-operator"
        />
      </div>
    </main>
  );
}
