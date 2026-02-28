import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingAbsMathFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int setPoint = 500;
int sensorValue = 460;
int tolerance = 30;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int error = sensorValue - setPoint;
  int distanceFromTarget = abs(error);

  Serial.print("sensorValue: ");
  Serial.print(sensorValue);
  Serial.print(" | setPoint: ");
  Serial.print(setPoint);
  Serial.print(" | abs(error): ");
  Serial.println(distanceFromTarget);

  if (distanceFromTarget > tolerance) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Outside tolerance -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Within tolerance -> LED OFF");
  }

  sensorValue = sensorValue + 15;
  if (sensorValue > 560) {
    sensorValue = 440;
  }

  delay(700);
}`;

export default function UsingAbsMathFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingAbsMathFunctionLesson.title}
          subtitle={usingAbsMathFunctionLesson.subtitle}
          lessonNumber={usingAbsMathFunctionLesson.lessonNumber}
          totalLessons={78}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what abs() does mathematically and why sign is removed in magnitude comparisons.",
            "Apply the absolute value concept to sensor error, tolerance windows, and control decisions.",
            "Use abs() inside embedded logic that compares distance from target rather than direction.",
            "Understand type behavior for int/long and when float logic should use fabs()-style handling.",
            "Avoid common mistakes such as sign-loss bugs, type confusion, and extreme-value edge cases."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is abs()</h3>
              <p className="mt-2">
                <code>abs()</code> returns the absolute value of a number. It removes the sign and gives
                only the size (magnitude) of the value.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In Arduino projects, abs() is often used when you only care how far a value is from
                a target, not whether it is above or below the target.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">abs() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>abs(x)</code>, where <code>x</code> is usually an integer expression.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>abs(-25)</code> returns <code>25</code>.</li>
                <li><code>abs(25)</code> returns <code>25</code>.</li>
                <li><code>abs(0)</code> returns <code>0</code>.</li>
                <li><code>abs(sensorValue - setPoint)</code> returns non-negative error distance.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How abs() Works</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If the input is negative, abs() flips sign to positive. If input is zero or positive,
                abs() returns it unchanged.
              </p>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate expression inside <code>abs(...)</code>.</li>
                <li>Check whether result is less than zero.</li>
                <li>If negative, return <code>-value</code>; otherwise return value directly.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Absolute Value Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Absolute value means “distance from zero.” In control systems, this is useful for
                measuring how far a sensor is from a target regardless of being above or below it.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real example: if setPoint is 500, sensor values 470 and 530 both have error magnitude 30.
                abs() makes both values comparable with one threshold rule.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">abs() with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Commonly used with <code>int</code> and <code>long</code> values.</li>
                <li>For floating-point numbers, C/C++ style often uses <code>fabs()</code>.</li>
                <li>When using mixed types, be aware of implicit conversion rules.</li>
                <li>For very large negative integer edge values, overflow edge cases can exist.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Beginner rule: if your value is decimal, verify float-safe function behavior in your
                platform/library and keep types explicit.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use abs()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Error/tolerance checks in sensor control logic.</li>
                <li>Difference comparison where sign does not matter.</li>
                <li>Simple distance-like calculations in embedded loops.</li>
                <li>Detecting vibration/noise amplitude around a baseline value.</li>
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
                This example uses abs() to detect if sensor value is outside tolerance range.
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
            <li><code>setPoint</code> defines target sensor value and <code>tolerance</code> defines allowed range.</li>
            <li><code>error = sensorValue - setPoint</code> computes signed error (positive or negative).</li>
            <li><code>distanceFromTarget = abs(error)</code> converts signed error to pure magnitude.</li>
            <li>Serial prints all key values so learners can inspect each calculation step.</li>
            <li>
              Condition <code>distanceFromTarget &gt; tolerance</code> checks if system is outside acceptable range.
            </li>
            <li>Outside tolerance: LED ON plus warning message.</li>
            <li>Inside tolerance: LED OFF plus stable status message.</li>
            <li><code>sensorValue</code> is updated to simulate live changing input.</li>
            <li>Wrap-around reset keeps simulation loop repeating with varied error signs.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU computes subtraction result in integer arithmetic (signed error).</li>
            <li>abs() performs sign normalization to produce a non-negative magnitude.</li>
            <li>Magnitude value is compared with tolerance threshold.</li>
            <li>Branch logic toggles LED state based on threshold result.</li>
            <li>Serial output reports intermediate values for runtime observability.</li>
            <li>Loop repeats, continuously re-evaluating magnitude-based control behavior.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with abs()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using abs() when sign actually matters for logic direction.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming abs() is always safe for every integer edge value.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using abs() on floats without checking preferred function/library behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing raw signed error to tolerance instead of comparing absolute error.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using abs() repeatedly on the same value instead of computing once and reusing it.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for abs()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use abs() for tolerance windows and magnitude-only comparisons.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep variable types explicit and consistent in math expressions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print intermediate values during debugging to verify abs() behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Store absolute error in a named variable (like <code>distanceFromTarget</code>) for readability.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document threshold meaning (units and tolerance rule) near your comparison logic.</span>
            </li>
          </ul>
        </section>

        {usingAbsMathFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and watch how abs(error) drives tolerance-based LED logic.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingAbsMathFunctionLesson.simulatorExampleId}`}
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
