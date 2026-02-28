import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingSinFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
float angleRad = 0.0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  // Move angle forward in small radian steps.
  angleRad = angleRad + 0.20;
  if (angleRad > 6.283185) { // 2 * PI
    angleRad = 0.0;
  }

  float wave = sin(angleRad); // range: -1.0 to 1.0
  float normalized = (wave + 1.0) * 0.5; // range: 0.0 to 1.0
  int pwmValue = (int)(normalized * 255.0);
  pwmValue = constrain(pwmValue, 0, 255);

  analogWrite(LED_PIN, pwmValue);

  Serial.print("angle(rad): ");
  Serial.print(angleRad, 2);
  Serial.print(" | sin: ");
  Serial.print(wave, 3);
  Serial.print(" | pwm: ");
  Serial.println(pwmValue);

  delay(120);
}`;

export default function UsingSinFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingSinFunctionLesson.title}
          subtitle={usingSinFunctionLesson.subtitle}
          lessonNumber={usingSinFunctionLesson.lessonNumber}
          totalLessons={87}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what sin() calculates and why it produces smooth repeating values.",
            "Learn the correct sin() syntax and why angle input must be in radians.",
            "Understand sin() return range and how to map it safely to hardware output ranges.",
            "Apply sin() in PWM-based LED animation and cyclic embedded control patterns.",
            "Avoid common beginner mistakes like using degrees directly or skipping normalization.",
            "Read waveform behavior from Serial values and connect math output to visible LED changes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is sin()</h3>
              <p className="mt-2">
                <code>sin()</code> computes the sine of an angle. Sine is a trigonometric function that
                produces a smooth repeating waveform.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                The output continuously moves between -1 and 1. This natural wave behavior is useful for
                breathing LEDs, smooth motion patterns, and periodic control values.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of sine as a software waveform generator. As the angle increases little by little,
                the output rises gradually, peaks, falls, reaches a minimum, and rises again. This smooth
                cycle is exactly why sine is widely used in beginner animation and signal demos.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">sin() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>sin(angleInRadians)</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>sin(0)</code> returns 0
                </li>
                <li>
                  <code>sin(PI / 2)</code> returns near 1
                </li>
                <li>
                  <code>sin(PI)</code> returns near 0
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                One full sine cycle is completed between <code>0</code> and <code>2 * PI</code>.
                After that, the same pattern repeats forever.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How sin() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Take an angle value in radians.</li>
                <li>Compute sine through the math library.</li>
                <li>Return a floating-point result in the range -1 to 1.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                When angle increases in small steps, sine changes smoothly. One full cycle is from 0 to
                <code> 2 * PI</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If your step size is too large, the signal looks jumpy. If your step size is small and your
                delay is stable, the signal looks smooth and predictable.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Radians vs Degrees</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>sin()</code> expects radians, not degrees. Convert degrees first:
                <code> radians = degrees * PI / 180.0</code>.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>0 degrees = 0 rad</li>
                <li>90 degrees = PI/2 rad</li>
                <li>180 degrees = PI rad</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Passing degree numbers directly is one of the most common beginner mistakes. If your output
                looks wrong, check your angle unit first.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">sin() Return Value</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>sin()</code> returns from -1.0 to 1.0. Hardware PWM needs 0..255, so convert range
                before writing to output.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A common mapping is <code>(sinValue + 1.0) * 0.5</code> to get 0.0..1.0, then multiply by
                <code> 255.0</code> for PWM.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This mapping keeps all results valid for LED brightness. Without this step, negative values
                can produce invalid or confusing hardware behavior.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use sin()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Smooth LED breathing and fading animations.</li>
                <li>Periodic motion signals for cyclic control logic.</li>
                <li>Wave-based timing/shape generation in embedded experiments.</li>
                <li>Any case where gradual smooth change is better than hard ON/OFF jumps.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life example: status LEDs in devices often "breathe" while connecting to WiFi.
                That smooth effect can be built using the same sine-to-PWM pattern shown here.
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
                This example uses sin() output to create a smooth LED brightness wave.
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
            <li>Set pin 2 as output so LED brightness can be controlled.</li>
            <li>Increase angleRad each loop to move along the sine curve.</li>
            <li>Wrap angle back to 0 after <code>2*PI</code> to keep repeating cycles.</li>
            <li>
              Use <code>sin(angleRad)</code> to get a smooth value between -1 and 1.
            </li>
            <li>Normalize that value to 0..1 so it can be used for PWM output mapping.</li>
            <li>Scale normalized value to 0..255 and constrain to protect output range.</li>
            <li>Write PWM to LED pin so brightness follows the sine wave.</li>
            <li>Print angle, sine value, and PWM value to Serial for debugging.</li>
            <li>
              When sine is near <code>1</code>, PWM is near 255 (bright). When sine is near
              <code> -1</code>, PWM is near 0 (dim).
            </li>
            <li>
              <code>delay(120)</code> sets update pace; reducing it can make transitions look smoother.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU updates angle variable in RAM on every loop iteration.</li>
            <li>Math routine computes sine from current angle in radians.</li>
            <li>Result is remapped from -1..1 to 0..1.</li>
            <li>Program scales value into PWM byte range 0..255.</li>
            <li>PWM duty cycle register is updated with mapped value.</li>
            <li>LED brightness appears to rise/fall smoothly over time.</li>
            <li>Serial buffer receives debug messages for each cycle.</li>
            <li>Loop repeats forever, continuing the same waveform behavior.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal mental model: math layer creates a waveform value, mapping layer converts the waveform
            to hardware range, output layer applies PWM, and the LED makes the waveform visible.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with sin()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Passing degree values directly to sin() without converting to radians.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using raw -1..1 sine output directly in PWM writes.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Skipping angle wrap, causing long-run drift and harder debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using very large angle steps, making output jump instead of smooth.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not checking output bounds before writing hardware values.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for sin()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always use radians and document conversion clearly in code comments.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Normalize sine output before converting to PWM or other output ranges.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use small angle steps for smooth motion and predictable wave behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Clamp outputs using constrain() before sending values to hardware.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial prints during tuning to verify angle, wave, and mapped output values.</span>
            </li>
          </ul>
        </section>

        {usingSinFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how sine values map into smooth LED
                  brightness changes.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingSinFunctionLesson.simulatorExampleId}`}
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
