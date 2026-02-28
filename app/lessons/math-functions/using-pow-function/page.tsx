import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingPowFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
float sensorNormalized = 0.0; // 0.0 to 1.0

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate normalized sensor increase.
  sensorNormalized = sensorNormalized + 0.12;
  if (sensorNormalized > 1.0) {
    sensorNormalized = 0.0;
  }

  // Apply non-linear response curve with exponent.
  float curved = pow(sensorNormalized, 2.0); // square curve
  int pwmValue = (int)(curved * 255.0);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensor: ");
  Serial.print(sensorNormalized, 2);
  Serial.print(" | pow(sensor,2): ");
  Serial.print(curved, 3);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`;

export default function UsingPowFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingPowFunctionLesson.title}
          subtitle={usingPowFunctionLesson.subtitle}
          lessonNumber={usingPowFunctionLesson.lessonNumber}
          totalLessons={83}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what pow() does mathematically and how exponent-based scaling changes response curves.",
            "Learn pow() syntax and how base and exponent influence final output values.",
            "Use pow() for non-linear sensor shaping and formula-driven control behavior.",
            "Understand pow() return type behavior and integer/float conversion implications.",
            "Avoid common issues like overflow assumptions, precision confusion, and unnecessary heavy-loop usage."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is pow()</h3>
              <p className="mt-2">
                <code>pow()</code> raises a base value to an exponent value.
                Example: <code>pow(2, 3)</code> means 2 x 2 x 2, which equals 8.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In embedded projects, pow() is often used when linear scaling is not enough and you need
                a response curve that grows slower or faster depending on the exponent.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">pow() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>pow(base, exponent)</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>pow(5, 2)</code> returns 25.</li>
                <li><code>pow(9, 0.5)</code> returns 3 (square root behavior).</li>
                <li><code>pow(x, 1)</code> returns x unchanged.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Keep in mind that pow() is general-purpose exponent math, so result is typically floating-point.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How pow() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Take base value as input magnitude.</li>
                <li>Apply exponent transformation to shape output curve.</li>
                <li>Return floating-point result.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Practical view: exponent &gt; 1 compresses low values and expands high values; exponent between
                0 and 1 does the opposite.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Exponent Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Exponent controls growth shape. Exponent 2 grows faster than 1, exponent 0.5 grows slower.
                This is useful for sensitivity curves in sensors, brightness, and control responses.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>pow(x, 2)</code>: steeper curve near high end.</li>
                <li><code>pow(x, 1)</code>: linear (no curve).</li>
                <li><code>pow(x, 0.5)</code>: softer rise at high end.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">pow() with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>pow() returns floating-point value (commonly <code>double</code> in C/C++ API).</li>
                <li>Integer inputs are converted internally for exponent calculation.</li>
                <li>Cast result when assigning to integer output variables.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If you write pow() output directly into int without thinking, you can lose decimals and
                get unexpected step-like behavior.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use pow()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Creating non-linear curves from linear sensor input.</li>
                <li>Formula-based calculations involving squared/cubed values.</li>
                <li>Control tuning where response needs to be softer or steeper.</li>
                <li>Brightness or speed shaping where user experience feels more natural with curves.</li>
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
                This example uses pow() to apply a curved response before mapping to LED PWM.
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
            <li>sensorNormalized moves from 0.0 to 1.0 in steps to simulate normalized sensor input.</li>
            <li>When value passes 1.0, it resets to 0.0 for repeating curve demonstration.</li>
            <li><code>pow(sensorNormalized, 2.0)</code> applies a square curve to input magnitude.</li>
            <li>Curved floating result is multiplied by 255 to create PWM scale value.</li>
            <li>Value is cast to int and constrained for safe output boundaries.</li>
            <li>analogWrite() updates LED brightness using non-linear transformed input.</li>
            <li>Serial logs raw input, curved result, and PWM so you can compare linear vs curved behavior.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>pow() receives base and exponent as floating-point math inputs.</li>
            <li>Math library computes exponent result using internal floating-point operations.</li>
            <li>Returned value is transformed into PWM scale.</li>
            <li>Final integer output drives hardware brightness level.</li>
            <li>Serial output helps validate shape and tuning of the chosen exponent.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with pow()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting integer-only behavior and ignoring floating-point rounding.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using pow() repeatedly in very tight loops without performance consideration.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to constrain/cast result before sending to hardware output.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Choosing exponent blindly without observing resulting control curve behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using pow() where simple multiplication is faster and clearer (e.g., x*x).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for pow()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use pow() when you need real curve shaping, not simple linear scaling.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Cast and clamp outputs before hardware writes.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log intermediate values while tuning exponent choices.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer simpler math (x*x) when exponent is fixed and performance matters.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document chosen exponent so future tuning is easier and consistent.</span>
            </li>
          </ul>
        </section>

        {usingPowFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how pow() changes linear input into curved response.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingPowFunctionLesson.simulatorExampleId}`}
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
