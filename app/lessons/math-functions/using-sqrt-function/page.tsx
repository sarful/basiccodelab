import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingSqrtFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
float axisX = 0.0;
float axisY = 0.0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulated 2D input movement.
  axisX = axisX + 0.8;
  axisY = axisY + 0.5;
  if (axisX > 8.0) axisX = 0.0;
  if (axisY > 8.0) axisY = 0.0;

  float magnitude = sqrt(axisX * axisX + axisY * axisY);
  int pwmValue = (int)(magnitude * 30.0);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("x: ");
  Serial.print(axisX, 2);
  Serial.print(" | y: ");
  Serial.print(axisY, 2);
  Serial.print(" | sqrt(x^2+y^2): ");
  Serial.print(magnitude, 3);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`;

export default function UsingSqrtFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingSqrtFunctionLesson.title}
          subtitle={usingSqrtFunctionLesson.subtitle}
          lessonNumber={usingSqrtFunctionLesson.lessonNumber}
          totalLessons={85}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what sqrt() does mathematically and why square-root transformation is useful.",
            "Learn sqrt() syntax and where root-based formulas appear in embedded logic.",
            "Use sqrt() for distance/magnitude calculations from multiple components.",
            "Understand sqrt() domain rules, numeric types, and conversion behavior.",
            "Avoid common mistakes such as negative-domain inputs and precision assumptions."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is sqrt()</h3>
              <p className="mt-2">
                <code>sqrt()</code> returns the square root of a value. Square root means the number
                that, when multiplied by itself, gives the original value.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example: because 4 x 4 = 16, <code>sqrt(16)</code> returns 4. This helps convert squared
                formulas back into linear units.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">sqrt() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>sqrt(x)</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>sqrt(9)</code> returns <code>3</code>.</li>
                <li><code>sqrt(2)</code> returns approximately <code>1.414</code>.</li>
                <li><code>sqrt(0)</code> returns <code>0</code>.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                sqrt() is commonly used after <code>sq()</code> or squared-sum formulas.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How sqrt() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Accept a numeric input value.</li>
                <li>Compute principal (non-negative) square root.</li>
                <li>Return floating-point result.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                The returned root is always the principal non-negative root in standard usage.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Square Root Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Square root is commonly used to convert squared sums back into a linear magnitude,
                such as distance from two-axis sensor data.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A classic pattern is <code>sqrt(x*x + y*y)</code> for 2D magnitude. This appears in
                motion, joystick, and orientation logic.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">sqrt() with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Input may be int or float, but result is floating-point.</li>
                <li>Integer inputs are converted internally during calculation.</li>
                <li>Cast carefully if you need integer-only final values.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                For tight control loops, keep intermediate calculations in float and convert only near
                final hardware output stage.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use sqrt()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Distance or magnitude formulas (for example x/y components).</li>
                <li>Signal/physics style equations that involve squared values.</li>
                <li>Converting squared error terms into human-readable scale.</li>
                <li>Normalizing multi-axis inputs before threshold decisions.</li>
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
                This example computes 2D magnitude with sqrt() and maps it to LED brightness.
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
            <li>axisX and axisY are incremented each loop to simulate 2D movement.</li>
            <li>Reset conditions keep values in a repeating range for consistent observation.</li>
            <li><code>axisX*axisX + axisY*axisY</code> computes squared magnitude components.</li>
            <li><code>sqrt(...)</code> converts squared sum into linear magnitude value.</li>
            <li>Magnitude is scaled into PWM range and clamped for output safety.</li>
            <li>analogWrite() drives LED brightness according to calculated magnitude.</li>
            <li>Serial logs show full formula stages for verification.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Squared terms are calculated first from each axis component.</li>
            <li>Sum of squares is passed to sqrt() math routine.</li>
            <li>Floating-point root result is computed and returned.</li>
            <li>Result is transformed into control output and written to hardware.</li>
            <li>Serial output exposes intermediate values to debug math pipeline behavior.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with sqrt()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Passing negative values to sqrt() without validating input domain.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming integer precision for results that are floating-point.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not scaling/constraining root result before hardware output.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing units in x/y components before applying sqrt() distance formula.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring computational cost in very high-frequency loops.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for sqrt()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Validate or clamp input before sqrt() if negatives are possible.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use float variables for intermediate root calculations.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log intermediate math values while tuning formulas.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep formula terms in consistent units before applying sqrt().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use update intervals/delays to balance math cost and responsiveness.</span>
            </li>
          </ul>
        </section>

        {usingSqrtFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe sqrt() magnitude mapping from x/y components.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingSqrtFunctionLesson.simulatorExampleId}`}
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
