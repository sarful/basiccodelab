import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCosFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
float angleRad = 0.0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Increase angle in radians.
  angleRad = angleRad + 0.25;
  if (angleRad > 6.283185) { // 2 * PI
    angleRad = 0.0;
  }

  float wave = cos(angleRad); // range: -1.0 to 1.0
  float normalized = (wave + 1.0) * 0.5; // range: 0.0 to 1.0
  int pwmValue = (int)(normalized * 255.0);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("angle(rad): ");
  Serial.print(angleRad, 2);
  Serial.print(" | cos: ");
  Serial.print(wave, 3);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(120);
}`;

export default function UsingCosFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingCosFunctionLesson.title}
          subtitle={usingCosFunctionLesson.subtitle}
          lessonNumber={usingCosFunctionLesson.lessonNumber}
          totalLessons={86}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what cos() calculates and why it naturally creates smooth periodic signals.",
            "Learn cos() syntax and correct angle input usage in radians.",
            "Understand radians vs degrees and apply correct conversion formulas.",
            "Use cos() output safely for PWM/animation by normalizing and scaling ranges.",
            "Avoid common mistakes like wrong units, missing normalization, and unstable timing steps.",
            "Read cosine-based LED behavior as a predictable waveform instead of random brightness changes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is cos()</h3>
              <p className="mt-2">
                <code>cos()</code> computes cosine of an angle. Cosine is a trigonometric function that
                produces smooth repeating values in the range -1 to 1.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This periodic behavior makes cos() useful for wave-based motion, brightness breathing effects,
                and cyclic control logic.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of cosine like a virtual wave generator inside your code. As your angle moves forward,
                cosine gives a value that rises and falls smoothly. That smooth rise/fall is exactly what we
                want for natural LED fades and repeated motion curves.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">cos() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>cos(angleInRadians)</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>cos(0)</code> returns 1
                </li>
                <li>
                  <code>cos(PI / 2)</code> returns near 0
                </li>
                <li>
                  <code>cos(PI)</code> returns -1
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Full cosine cycle completes when angle moves from 0 to <code>2 * PI</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How cos() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Take angle input (in radians).</li>
                <li>Compute cosine from trigonometric math routine.</li>
                <li>Return a floating-point value between -1 and 1.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                As angle changes gradually, output also changes smoothly. That is why cosine is ideal
                for natural-looking transitions.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Important idea: cosine does not increase forever. It repeats in cycles. One full cycle is
                from <code>0</code> to <code>2 * PI</code>, then the pattern repeats.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Radians vs Degrees</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>cos()</code> expects radians, not degrees. Convert degrees with:
                <code> radians = degrees * PI / 180.0</code>.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>0 degrees = 0 rad</li>
                <li>90 degrees = PI/2 rad</li>
                <li>180 degrees = PI rad</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If you pass degree numbers directly, your output shape and timing will look wrong. Most
                beginner cosine bugs come from unit mismatch.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">cos() Return Value</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Return range is from -1.0 to 1.0. For hardware outputs like PWM (0..255), normalize
                the value first.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example normalization: <code>(cosValue + 1.0) * 0.5</code> gives 0.0..1.0.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Then scale to output domain: <code>normalized * 255.0</code> for PWM.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Without normalization, negative values can produce invalid LED output. Converting ranges
                correctly is the key bridge from math to hardware control.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use cos()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Wave-style LED brightness animation.</li>
                <li>Periodic control movement and timing patterns.</li>
                <li>Angle-based geometry or motion formulas.</li>
                <li>Smooth cyclic modulation instead of abrupt step-based changes.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life ESP32 example: use <code>cos()</code> to create a breathing status LED that fades
                in and out smoothly, instead of blinking ON/OFF sharply.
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
                This example uses cos() to generate a smooth PWM wave for LED fading.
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
            <li>angleRad is increased in fixed radian step for consistent waveform progression.</li>
            <li>
              After crossing <code>2*PI</code>, angle resets to keep the cycle repeating.
            </li>
            <li>
              <code>cos(angleRad)</code> generates smooth periodic value in -1..1 domain.
            </li>
            <li>
              Output is normalized into 0..1 so negative cosine values become usable for PWM.
            </li>
            <li>Normalized value is scaled to 0..255 and constrained for hardware safety.</li>
            <li>analogWrite() sets LED brightness from the cosine-derived pwmValue.</li>
            <li>Serial logs show angle, trig output, and pwm for debugging and tuning.</li>
            <li>
              The LED appears brightest when cosine is near <code>1</code>, medium around <code>0</code>,
              and dimmest near <code>-1</code> after normalization and scaling.
            </li>
            <li>
              <code>delay(120)</code> controls update speed; smaller delay gives smoother motion but uses
              more update cycles.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU reads current <code>angleRad</code> from memory.</li>
            <li>CPU performs floating-point addition to increment the angle.</li>
            <li>
              Range guard checks if angle crossed <code>2 * PI</code>; if yes, angle resets to 0.
            </li>
            <li>Math library computes cosine for that angle and returns a float in -1..1.</li>
            <li>Program remaps that float into 0..1 using normalization math.</li>
            <li>Program scales to 0..255 and converts to integer PWM value.</li>
            <li>Safety clamp via <code>constrain()</code> prevents out-of-range output.</li>
            <li>PWM register is updated through <code>analogWrite()</code>, changing LED duty cycle.</li>
            <li>Serial monitor prints live values so you can debug waveform behavior.</li>
            <li>Loop repeats forever, creating a continuous breathing LED pattern.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Real-life analogy: imagine turning a dimmer knob in tiny smooth steps again and again.
            Cosine provides those smooth steps mathematically, and PWM converts them into visible brightness.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with cos()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Passing degree values directly without converting to radians.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using cos() output directly for PWM without normalization.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to wrap/reset angle, causing floating drift over very long runs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using too large angle step, producing jerky output instead of smooth waves.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring update interval, causing flicker or unstable visual behavior.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for cos()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep angle in radians and document conversion when needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Normalize trig output before mapping to hardware ranges.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use consistent step size and delay for stable wave animations.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Tune step and delay together to match desired smoothness and speed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print debug values during setup/tuning, then reduce logs for runtime performance.</span>
            </li>
          </ul>
        </section>

        {usingCosFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how cosine values map into smooth LED
                  brightness changes.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCosFunctionLesson.simulatorExampleId}`}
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
