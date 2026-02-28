import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingMinFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int sensorA = 620;
int sensorB = 480;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate changing sensor values.
  sensorA = sensorA - 35;
  sensorB = sensorB + 30;

  if (sensorA < 180) sensorA = 650;
  if (sensorB > 700) sensorB = 260;

  int selectedValue = min(sensorA, sensorB);
  int pwmValue = map(selectedValue, 0, 700, 0, 255);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensorA: ");
  Serial.print(sensorA);
  Serial.print(" | sensorB: ");
  Serial.print(sensorB);
  Serial.print(" | min: ");
  Serial.print(selectedValue);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`;

export default function UsingMinFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingMinFunctionLesson.title}
          subtitle={usingMinFunctionLesson.subtitle}
          lessonNumber={usingMinFunctionLesson.lessonNumber}
          totalLessons={82}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what min() does mathematically and how it selects the smaller value.",
            "Learn min() syntax and use it to simplify conservative decision logic.",
            "Apply min() with sensor values when lower-wins behavior is required.",
            "Understand data-type conversion behavior when comparing mixed numeric types.",
            "Avoid common mistakes such as side effects in arguments and wrong helper-function choice."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is min()</h3>
              <p className="mt-2">
                <code>min()</code> returns the smaller of two values. It is useful when your logic
                follows a lower-wins rule.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In embedded systems, min() helps keep behavior conservative by choosing the lower of
                two candidate values before output or safety checks.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">min() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>min(a, b)</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>min(10, 25)</code> returns <code>10</code>.</li>
                <li><code>min(sensorA, sensorB)</code> returns the lower reading.</li>
                <li>If both are equal, returned value is that same number.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Pattern example: <code>safeValue = min(requestedValue, maxAllowed)</code> for upper-limit protection.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How min() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate both input arguments.</li>
                <li>Compare first value with second value.</li>
                <li>Return whichever value is smaller.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Conceptually similar to: <code>(a &lt; b) ? a : b</code>.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Comparing Two Values</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                min() is perfect when you want conservative output, such as selecting the lower safe
                limit or weaker reading for protective behavior.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real use: when two sensors estimate the same quantity, you may choose min() if your
                system must avoid over-driving actuators.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">min() with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Common with <code>int</code>, <code>long</code>, and floating values.</li>
                <li>Mixed types trigger implicit conversions.</li>
                <li>Using same type on both arguments gives more predictable behavior.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Beginner rule: cast intentionally when types differ, so comparison behavior is explicit
                and repeatable.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use min()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Selecting the lower of two sensor/limit values.</li>
                <li>Applying conservative control decisions.</li>
                <li>Building compact minimum-bound logic in loops.</li>
                <li>Limiting command/request values against a maximum-safe threshold.</li>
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
                This example selects the smaller sensor value and maps it to LED PWM output.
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
            <li>sensorA decreases while sensorB increases, creating changing comparison outcomes.</li>
            <li>Reset conditions keep both signals in a repeating training range.</li>
            <li><code>min(sensorA, sensorB)</code> selects whichever value is currently smaller.</li>
            <li>Selected minimum is mapped from 0..700 to PWM 0..255 range.</li>
            <li>constrain() protects mapped output against out-of-bound results.</li>
            <li>analogWrite() applies safe PWM value to LED output.</li>
            <li>Serial output prints full state to verify selection and scaling behavior.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Both argument values are evaluated.</li>
            <li>CPU performs numeric comparison between values.</li>
            <li>Function returns smaller value (or either one if equal).</li>
            <li>Returned minimum feeds mapping and output update logic.</li>
            <li>Hardware output therefore tracks the conservative/lowest source input.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with min()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using min() where max() logic is actually required.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Passing arguments with side effects (like increment/decrement) into min().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing types carelessly and assuming no conversion occurs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using min() as a full clamp substitute instead of proper range limiting.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing values from different units without normalization.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for min()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use simple variables as min() arguments for readable logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep argument data types aligned for predictable comparisons.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log both compared values and chosen minimum during tuning/testing.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document why lower-wins behavior is correct for your control scenario.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Combine min() with map()/constrain() when values drive hardware outputs.</span>
            </li>
          </ul>
        </section>

        {usingMinFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how min() selects the conservative sensor value.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingMinFunctionLesson.simulatorExampleId}`}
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
