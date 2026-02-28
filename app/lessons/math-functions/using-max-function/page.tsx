import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingMaxFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int sensorA = 320;
int sensorB = 450;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate changing sensor values.
  sensorA = sensorA + 40;
  sensorB = sensorB - 25;

  if (sensorA > 700) sensorA = 250;
  if (sensorB < 180) sensorB = 520;

  int selectedValue = max(sensorA, sensorB);
  int pwmValue = map(selectedValue, 0, 700, 0, 255);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensorA: ");
  Serial.print(sensorA);
  Serial.print(" | sensorB: ");
  Serial.print(sensorB);
  Serial.print(" | max: ");
  Serial.print(selectedValue);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`;

export default function UsingMaxFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingMaxFunctionLesson.title}
          subtitle={usingMaxFunctionLesson.subtitle}
          lessonNumber={usingMaxFunctionLesson.lessonNumber}
          totalLessons={81}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what max() does mathematically and how it selects the larger of two values.",
            "Learn max() syntax and use it for cleaner, more readable comparison logic.",
            "Apply max() in sensor-driven control flows where higher values should dominate decisions.",
            "Understand type behavior and conversion risks when comparing mixed numeric types.",
            "Avoid common mistakes such as side effects in arguments and wrong helper-function choice."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is max()</h3>
              <p className="mt-2">
                <code>max()</code> returns the larger of two values. It is a quick way to select the
                higher number without writing a full <code>if-else</code> comparison every time.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In embedded projects, this is useful for selecting stronger readings, higher limits,
                or safer fallback values in one line.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">max() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>max(a, b)</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>max(10, 25)</code> returns <code>25</code>.</li>
                <li><code>max(sensorA, sensorB)</code> returns whichever sensor is higher.</li>
                <li>If both are equal, returned value is that same number.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                You can also use expressions: <code>max(currentValue, minSafeValue)</code> for lower-bound style guards.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How max() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate both input arguments.</li>
                <li>Compare first value with second value.</li>
                <li>Return whichever value is greater.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Conceptually it behaves like: <code>(a &gt; b) ? a : b</code>.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Comparing Two Values</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                max() is useful whenever you need a "higher wins" rule, like selecting the stronger
                sensor reading, larger threshold, or bigger delay among options.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real example: two light sensors on left/right side; using max() can drive output based
                on the strongest light detected.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">max() with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Works commonly with <code>int</code>, <code>long</code>, and floating values.</li>
                <li>When types differ, implicit conversion rules apply.</li>
                <li>Keeping both arguments same type improves clarity and avoids surprises.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Beginner rule: cast explicitly when needed, so you control conversion behavior instead
                of relying on implicit promotions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use max()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Selecting the larger of two sensor inputs.</li>
                <li>Applying minimum-safe floor values with comparison logic.</li>
                <li>Building compact decision math in embedded loops.</li>
                <li>Choosing stronger signal or dominant metric before mapping/output.</li>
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
                This example selects the larger sensor value and maps it to LED PWM output.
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
            <li>Two simulated sensors move in opposite directions so comparison changes over time.</li>
            <li>Reset conditions keep values inside a demo loop and prevent drift forever in one direction.</li>
            <li><code>max(sensorA, sensorB)</code> selects the stronger value each cycle.</li>
            <li>Selected maximum value is mapped to PWM range (0..255).</li>
            <li>constrain() protects mapped output from accidental out-of-range writes.</li>
            <li>analogWrite() applies final PWM to LED brightness.</li>
            <li>Serial log prints both source values and chosen max for transparent debugging.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Both arguments are evaluated before comparison result is produced.</li>
            <li>CPU performs numeric comparison between argument A and B.</li>
            <li>Function returns whichever value is greater (or either if equal).</li>
            <li>Returned maximum feeds mapping and output stages.</li>
            <li>Hardware output then reflects the strongest input source for that cycle.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with max()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Passing expressions with side effects (like <code>i++</code>) into max().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing incompatible types and assuming no conversion occurs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using max() when min() or constrain() logic is actually needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing values in different units without normalization first.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using max() as a clamp replacement where full boundary control is required.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for max()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep max() arguments simple variables when possible.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use same data type on both arguments for predictable behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log compared values during testing to confirm decision logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document why “higher wins” is correct for your specific control scenario.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Pair max() with map()/constrain() when selected values feed hardware outputs.</span>
            </li>
          </ul>
        </section>

        {usingMaxFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how max() chooses the dominant sensor value.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingMaxFunctionLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/math-functions" />
      </div>
    </main>
  );
}
