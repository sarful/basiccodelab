import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingConstrainFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int rawSensor = -120;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulate noisy/out-of-range sensor values.
  rawSensor = rawSensor + 180;
  if (rawSensor > 1200) {
    rawSensor = -150;
  }

  int safeSensor = constrain(rawSensor, 0, 1023);
  int pwmValue = map(safeSensor, 0, 1023, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("rawSensor: ");
  Serial.print(rawSensor);
  Serial.print(" | safeSensor: ");
  Serial.print(safeSensor);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(700);
}`;

export default function UsingConstrainFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingConstrainFunctionLesson.title}
          subtitle={usingConstrainFunctionLesson.subtitle}
          lessonNumber={usingConstrainFunctionLesson.lessonNumber}
          totalLessons={79}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what constrain() does mathematically and why clamping protects control systems.",
            "Learn constrain() syntax and how min/max boundaries are evaluated in order.",
            "Use constrain() before map() and output writes to prevent invalid hardware values.",
            "Apply constrain() to noisy/outlier sensor values for stable runtime behavior.",
            "Avoid common mistakes like reversed limits, wrong stage placement, and false assumptions."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is constrain()</h3>
              <p className="mt-2">
                <code>constrain()</code> limits a value so it stays within a minimum and maximum range.
                If value is below min, it returns min. If above max, it returns max.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It does not "fix" noise patterns. It only ensures final value is never outside the
                allowed window.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">constrain() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>constrain(x, minValue, maxValue)</code>.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>constrain(-5, 0, 100)</code> returns <code>0</code>.</li>
                <li><code>constrain(50, 0, 100)</code> returns <code>50</code>.</li>
                <li><code>constrain(130, 0, 100)</code> returns <code>100</code>.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Always keep <code>minValue</code> smaller than <code>maxValue</code>. Reversed limits
                create confusing behavior.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How constrain() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Compare input with minimum boundary.</li>
                <li>If input is smaller, output becomes minimum.</li>
                <li>Otherwise compare input with maximum boundary.</li>
                <li>If input is larger, output becomes maximum.</li>
                <li>If input is between both, keep original value.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of it like a gate: values below range snap to floor, values above range snap to
                ceiling, inside range passes through.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Minimum and Maximum Limits</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Limits define the safe operating window. For example, ADC-like sensor values are often
                clamped to <code>0..1023</code>, and PWM values to <code>0..255</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                These boundaries should come from hardware specs, protocol specs, or your system safety rules.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using constrain() with Sensor Values</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real sensor data can contain spikes, noise, or invalid readings. constrain() helps keep
                these values inside expected bounds before mapping or making control decisions.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>Prevents negative input from producing invalid mapped outputs.</li>
                <li>Prevents over-range input from saturating downstream logic unexpectedly.</li>
                <li>Improves predictability when tuning thresholds and control loops.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use constrain()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Before mapping ranges (for example, sensor to PWM).</li>
                <li>Before writing output values to hardware pins.</li>
                <li>Whenever incoming data may exceed expected boundaries.</li>
                <li>When parsing serial/network input that can contain out-of-range values.</li>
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
                This example clamps noisy sensor values and safely maps them to PWM output.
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
            <li><code>rawSensor</code> is intentionally moved through invalid and valid zones.</li>
            <li>Reset block wraps value back negative to keep repeated edge-case testing.</li>
            <li><code>safeSensor = constrain(rawSensor, 0, 1023)</code> clamps into ADC-safe range.</li>
            <li><code>map(safeSensor, 0, 1023, 0, 255)</code> builds output-ready PWM value.</li>
            <li><code>analogWrite()</code> uses mapped value, avoiding invalid PWM writes.</li>
            <li>Serial logs raw, clamped, and PWM values so learners see full transformation.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Program receives or computes raw value.</li>
            <li>constrain() performs boundary checks against min/max.</li>
            <li>Returned safe value is used in downstream calculations.</li>
            <li>Hardware output receives controlled value instead of unsafe spikes.</li>
            <li>Serial output provides runtime trace for debugging clamp behavior.</li>
            <li>Loop repeats continuously, enforcing range safety each cycle.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with constrain()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Swapping min and max arguments by mistake.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using constrain() after mapping instead of before mapping.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming constrain() smooths noisy values (it clamps, not smooths).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to clamp user-provided values before using them in control logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Hiding bugs by overusing constrain() instead of fixing bad upstream calculations.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for constrain()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Constrain sensor/input values before map() and output logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep limit constants clear and named for readability.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log raw and clamped values while tuning threshold boundaries.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Define limits once as constants to avoid inconsistent clamping rules.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document why each limit exists (hardware max, safety max, protocol max).</span>
            </li>
          </ul>
        </section>

        {usingConstrainFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how constrain() clamps raw values before PWM mapping.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingConstrainFunctionLesson.simulatorExampleId}`}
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
