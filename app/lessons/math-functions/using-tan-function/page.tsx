import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingTanFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
float angleRad = 0.0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Keep angle in a safe range to avoid tan() singularity near PI/2.
  angleRad = angleRad + 0.08;
  if (angleRad > 1.30) {
    angleRad = -1.30;
  }

  float slopeLike = tan(angleRad);

  // Clamp tan output before mapping to PWM.
  float clamped = constrain(slopeLike, -2.0, 2.0);
  float normalized = (clamped + 2.0) / 4.0; // 0.0..1.0
  int pwmValue = (int)(normalized * 255.0);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("angle(rad): ");
  Serial.print(angleRad, 2);
  Serial.print(" | tan: ");
  Serial.print(slopeLike, 3);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(120);
}`;

export default function UsingTanFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingTanFunctionLesson.title}
          subtitle={usingTanFunctionLesson.subtitle}
          lessonNumber={usingTanFunctionLesson.lessonNumber}
          totalLessons={88}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what tan() means as a ratio of sin(angle) and cos(angle).",
            "Use tan() syntax correctly with radians in Arduino sketches.",
            "Recognize where tan() can become very large and why range limiting is important.",
            "Map tan() output safely into PWM-friendly hardware ranges.",
            "Avoid common tan() mistakes near PI/2 and other unstable angles.",
            "Build a practical mental model for handling unstable math safely in embedded code."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is tan()</h3>
              <p className="mt-2">
                <code>tan()</code> computes the tangent of an angle. In math terms:
                <code> tan(angle) = sin(angle) / cos(angle)</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Tangent often behaves like a slope-like value. It changes slowly near 0, but grows very
                quickly as angle approaches points where cosine becomes near zero.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Compared with sin() and cos(), tan() needs extra care because its output can spike.
                In embedded systems, this means you usually combine tan() with angle limits and value clamps.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">tan() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>tan(angleInRadians)</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>tan(0)</code> returns 0
                </li>
                <li>
                  <code>tan(PI / 4)</code> returns near 1
                </li>
                <li>
                  <code>tan(-PI / 4)</code> returns near -1
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Near <code>PI/2</code> and <code>-PI/2</code>, tan values can become extremely large, so
                safe examples typically avoid these points directly.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How tan() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Take an angle input in radians.</li>
                <li>Compute sine and cosine behavior internally.</li>
                <li>Return their ratio as a floating-point value.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Because tangent is a ratio, output can become very large when the denominator (cosine) is
                near zero.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Practical rule: treat tan() as a potentially high-gain function. Keep input range controlled
                and always post-process output before using it to drive hardware.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Radians vs Degrees</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>tan()</code> expects radians. Convert degrees first:
                <code> radians = degrees * PI / 180.0</code>.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>0 degrees = 0 rad</li>
                <li>45 degrees = PI/4 rad</li>
                <li>90 degrees = PI/2 rad (tan is unstable here)</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If your output looks unexpectedly huge or noisy, check angle units first. Degree/radian
                mismatch is a top cause of tangent bugs.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">tan() Return Value</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Unlike sin() and cos(), tangent is not limited to -1..1. It can return very large positive
                or negative values near unstable angles.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                For hardware use, clamp the output into a safe sub-range before mapping to PWM or control
                values.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In this lesson example, we clamp to <code>-2.0..2.0</code>, then map to PWM.
                This keeps LED behavior smooth and predictable.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use tan()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Slope-style calculations and angle-to-ratio conversions.</li>
                <li>Geometry-based embedded logic where ratio behavior is required.</li>
                <li>Educational trigonometry experiments with controlled angle ranges.</li>
                <li>Cases where you explicitly handle out-of-range and near-singularity behavior.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life use case: converting angle to slope for line-following or orientation math, where
                a ratio is needed and input range is already controlled.
              </p>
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
                This example uses tan() in a safe angle window and maps the result to LED PWM.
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
            <li>Increment angle in small steps to observe smooth tangent progression.</li>
            <li>Limit angle between -1.30 and 1.30 rad to avoid tan() instability near PI/2.</li>
            <li>
              Compute <code>tan(angleRad)</code> and store it as a floating-point value.
            </li>
            <li>Clamp tangent output to -2.0..2.0 for predictable PWM mapping.</li>
            <li>Normalize clamped value to 0..1 and scale to 0..255.</li>
            <li>Write PWM to LED pin and print debug values to Serial monitor.</li>
            <li>
              When tan is near 0, PWM stays near mid-brightness; higher/lower tan values push LED brighter
              or dimmer within the safe clamp range.
            </li>
            <li>
              The selected angle window avoids unstable spikes, so the simulator and hardware remain readable.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU updates angle value in RAM each loop.</li>
            <li>Math library evaluates tangent for the current angle.</li>
            <li>Program clamps large values to avoid unstable output spikes.</li>
            <li>Clamped value is mapped into PWM range for hardware control.</li>
            <li>PWM register updates LED brightness accordingly.</li>
            <li>Serial output logs angle/tan/PWM values for visibility and debugging.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal model: input guard keeps angle safe, math layer computes tangent, safety layer clamps
            extremes, mapping layer converts to PWM, and output layer updates LED brightness.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with tan()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Passing degree values directly without converting to radians.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using angles too close to PI/2 where tan() can spike sharply.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mapping raw tan() output directly to PWM without clamping.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using large angle steps that skip important behavior and cause jumps.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming tan() has a fixed range like sin() or cos().</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for tan()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep angle in radians and document conversion in code comments.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Avoid singularity zones by limiting angle range before tan().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Clamp and normalize tangent output before hardware mapping.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use small angle increments for smooth and understandable output.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print debug values while tuning to catch spikes early.</span>
            </li>
          </ul>
        </section>

        {usingTanFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe safe tan() mapping behavior with angle limits.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingTanFunctionLesson.simulatorExampleId}`}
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
