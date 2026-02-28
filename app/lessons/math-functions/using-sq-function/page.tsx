import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingSqFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int setPoint = 500;
int sensorValue = 430;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate changing sensor value.
  sensorValue = sensorValue + 35;
  if (sensorValue > 620) {
    sensorValue = 380;
  }

  int error = sensorValue - setPoint;
  long errorSquared = sq(error);

  // Convert squared error into a PWM-like indicator.
  int pwmValue = (int)(errorSquared / 20);
  pwmValue = constrain(pwmValue, 0, 255);
  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensor: ");
  Serial.print(sensorValue);
  Serial.print(" | error: ");
  Serial.print(error);
  Serial.print(" | sq(error): ");
  Serial.print(errorSquared);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`;

export default function UsingSqFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingSqFunctionLesson.title}
          subtitle={usingSqFunctionLesson.subtitle}
          lessonNumber={usingSqFunctionLesson.lessonNumber}
          totalLessons={84}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what sq() does mathematically and how squaring amplifies larger values.",
            "Learn sq() syntax and where it fits naturally in Arduino control logic.",
            "Use sq() for error-strength calculations and non-linear emphasis of deviations.",
            "Compare sq() with pow(x, 2) in terms of purpose, readability, and performance expectations.",
            "Avoid common sq() mistakes such as overflow, wrong data types, and missing output scaling."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is sq()</h3>
              <p className="mt-2">
                <code>sq()</code> returns the square of a value. Squaring means multiplying a value by
                itself: <code>x * x</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Because negatives become positive after squaring, sq() is useful when you care about
                error magnitude rather than direction.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">sq() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>sq(x)</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>sq(3)</code> returns <code>9</code>.</li>
                <li><code>sq(-4)</code> returns <code>16</code>.</li>
                <li><code>sq(error)</code> emphasizes larger error magnitudes.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use a clear variable name (for example <code>errorSquared</code>) so intent is obvious.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How sq() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Take input value x.</li>
                <li>Multiply x by itself.</li>
                <li>Return the squared result.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Small values stay relatively small, but large values grow quickly. This makes sq() good
                for making big errors visually or numerically more important.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Square Calculation Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Squaring makes bigger values grow much faster. This is useful when you want large errors
                to stand out more strongly than small errors.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example: error 2 gives 4, but error 10 gives 100. The larger error now dominates control output.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">sq() vs pow(x, 2) (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>sq(x)</code> is specialized and simple for x squared.</li>
                <li><code>pow(x, 2)</code> is more general but heavier functionally.</li>
                <li>Use <code>sq()</code> when you only need square operation repeatedly.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use pow() when exponent must change dynamically. Use sq() when square is fixed and you
                want clearer intent.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use sq()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Error energy style calculations.</li>
                <li>Distance-like formulas (with multi-axis terms).</li>
                <li>When emphasizing larger differences in control logic.</li>
                <li>Penalty functions where large deviation should react more strongly.</li>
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
                This example squares sensor error and uses it to drive LED intensity.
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
            <li>sensorValue changes in a loop to simulate measurement drift around setPoint.</li>
            <li><code>error = sensorValue - setPoint</code> computes signed deviation.</li>
            <li><code>errorSquared = sq(error)</code> converts deviation into magnitude-emphasized value.</li>
            <li>Squared value is scaled down (<code>/20</code>) to fit PWM-friendly range.</li>
            <li><code>constrain()</code> ensures final pwmValue always stays between 0 and 255.</li>
            <li><code>analogWrite()</code> applies error-strength indicator to LED brightness.</li>
            <li>Serial logs expose each stage: input, error, squared error, and output.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Input error is computed from measurement minus setpoint.</li>
            <li>sq() performs multiply-by-self operation.</li>
            <li>Result is converted into output scale for control signal.</li>
            <li>Hardware PWM is updated based on squared magnitude.</li>
            <li>Runtime serial logs provide direct trace of how squaring affects output intensity.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with sq()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using variable type too small and causing overflow on squared result.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting that sq() amplifies large values quickly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not scaling/clamping squared result before writing to output hardware.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using sq() when plain absolute value (<code>abs()</code>) is actually the correct metric.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming sq() preserves sign information (it does not).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for sq()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use larger numeric type (<code>long</code> or wider) for squared intermediate values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Constrain outputs after scaling squared values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use sq() for fixed square logic; use pow() only when exponent must vary.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log intermediate values during tuning so curve strength is transparent.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document why squaring is chosen over linear error logic for future maintenance.</span>
            </li>
          </ul>
        </section>

        {usingSqFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how sq(error) amplifies deviations into output intensity.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingSqFunctionLesson.simulatorExampleId}`}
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
