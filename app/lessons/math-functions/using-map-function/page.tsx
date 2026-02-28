import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingMapFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Simulated sensor value sweep from 0 to 4095.
  sensorValue = sensorValue + 350;
  if (sensorValue > 4095) {
    sensorValue = 0;
  }

  int pwmValue = map(sensorValue, 0, 4095, 0, 255);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("sensorValue: ");
  Serial.print(sensorValue);
  Serial.print(" | mapped pwm: ");
  Serial.println(pwmValue);

  delay(600);
}`;

export default function UsingMapFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingMapFunctionLesson.title}
          subtitle={usingMapFunctionLesson.subtitle}
          lessonNumber={usingMapFunctionLesson.lessonNumber}
          totalLessons={80}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what map() does mathematically and why range scaling is common in embedded systems.",
            "Learn map() syntax and how input/output boundaries control scaled results.",
            "Scale sensor values into output domains like PWM, speed, and thresholds.",
            "Understand map() vs constrain() and when to combine both for safe control behavior.",
            "Avoid common mistakes like wrong calibration ranges, no clamping, and integer rounding confusion."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is map()</h3>
              <p className="mt-2">
                <code>map()</code> converts a value from one numeric range into another numeric range.
                It is commonly used when sensor range and output range are different.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of map() as a proportional translator. If input is at 50% of its range, output
                will be near 50% of the target range.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">map() Syntax</h3>
              <p className="mt-2">
                Syntax: <code>map(value, inMin, inMax, outMin, outMax)</code>
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example: <code>map(sensorValue, 0, 4095, 0, 255)</code> converts ADC-style input to PWM.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>value</code>: current input reading.</li>
                <li><code>inMin</code>, <code>inMax</code>: source range.</li>
                <li><code>outMin</code>, <code>outMax</code>: destination range.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How map() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Compute relative position of input inside input range.</li>
                <li>Apply that same relative position to output range.</li>
                <li>Return scaled result as integer math in classic Arduino behavior.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Conceptually: subtract input minimum, scale by output/input range ratio, then add output minimum.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Input Range vs Output Range</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Input range is where your source value comes from (for example sensor 0..4095).
                Output range is where you need to send value (for example PWM 0..255).
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If either range is inaccurate, mapped output will feel wrong even if your code is syntactically correct.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Scaling Sensor Values</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Sensor data often uses one resolution, while actuators use another. map() lets you keep
                behavior proportional across these different numeric scales.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>ADC input to LED brightness (PWM).</li>
                <li>Potentiometer input to motor speed.</li>
                <li>Joystick axis to servo angle-like value range.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">map() vs constrain() (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>map()</code> scales value from one range to another.</li>
                <li><code>constrain()</code> clamps value into min/max limits.</li>
                <li>Common pattern: map first, then constrain if needed for safety.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                map() can produce out-of-range results when input goes outside expected bounds, so constrain() is often used as a safety gate.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use map()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Converting ADC readings to PWM brightness.</li>
                <li>Converting joystick/sensor values to movement or speed values.</li>
                <li>Any proportional scaling between two known ranges.</li>
                <li>Converting protocol or UI numeric ranges into hardware-friendly ranges.</li>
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
                This example maps simulated sensor values to PWM and drives LED brightness.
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
            <li><code>sensorValue</code> is incremented each loop to simulate an analog sweep.</li>
            <li>Wrap logic resets value after max to keep a repeating demo cycle.</li>
            <li><code>map(...)</code> converts 0..4095 input into 0..255 output proportionally.</li>
            <li><code>constrain(...)</code> ensures mapped result never exceeds valid PWM range.</li>
            <li><code>analogWrite()</code> applies resulting PWM to LED brightness control.</li>
            <li>Serial prints raw sensor and mapped PWM so scaling is visible step-by-step.</li>
            <li>Delay slows updates so learners can observe mapping progression clearly.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU takes input value and computes relative position in source range.</li>
            <li>Relative position is projected into destination range.</li>
            <li>Scaled result is returned (typically as integer in classic Arduino map behavior).</li>
            <li>Optional constrain stage ensures safe boundary protection.</li>
            <li>Output is written to hardware control layer (PWM in this example).</li>
            <li>Serial monitor logs provide validation for calibration and tuning.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with map()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using wrong input range values that do not match real sensor limits.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming map() clamps automatically (it scales, does not clamp).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring integer rounding effects when high precision is required.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using unstable calibration points, causing mapped output drift.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to update ranges when hardware resolution changes.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for map()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use accurate input/output ranges from datasheet or measured calibration.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Combine map() with constrain() when inputs can exceed expected range.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print raw and mapped values during tuning to verify scaling behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep calibration constants centralized to avoid mismatched scaling across files.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Re-check mapping after changing sensors, board resolution, or voltage reference.</span>
            </li>
          </ul>
        </section>

        {usingMapFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe map() scaling from sensor range to PWM output.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingMapFunctionLesson.simulatorExampleId}`}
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
