import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingPulseInAdvancedIoLesson } from "@/content/lessons";

const codeExample = `const int TRIG_PIN = 5;
const int ECHO_PIN = 18;

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);

  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  unsigned long pulseWidth = pulseIn(ECHO_PIN, HIGH, 30000);
  float distanceCm = pulseWidth * 0.0343 / 2.0;

  Serial.print("Pulse width (us): ");
  Serial.println(pulseWidth);
  Serial.print("Distance (cm): ");
  Serial.println(distanceCm);

  delay(250);
}`;

export default function UsingPulseInAdvancedIoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Advanced I/O"
          title={usingPulseInAdvancedIoLesson.title}
          subtitle={usingPulseInAdvancedIoLesson.subtitle}
          lessonNumber={usingPulseInAdvancedIoLesson.lessonNumber}
          totalLessons={98}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what pulseIn() measures and why pulse width matters in embedded systems.",
            "Learn pulseIn() syntax with pin, state, and optional timeout.",
            "Understand timeout behavior and how it prevents blocking too long.",
            "Read pulseIn() return values correctly for real timing calculations.",
            "Build beginner-friendly measurement flow for echo-style digital signals.",
            "Avoid common pulse timing mistakes with unit conversion and invalid readings."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is pulseIn()</h3>
              <p className="mt-2">
                <code>pulseIn()</code> measures how long a digital pin stays in a specific state
                (<code>HIGH</code> or <code>LOW</code>).
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                The result is returned in microseconds, so it is useful for timing-based sensors and
                signal width analysis.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">pulseIn() Syntax</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>pulseIn(pin, value);</code>
                </li>
                <li>
                  <code>pulseIn(pin, value, timeout);</code>
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>pin</code> is the input pin, <code>value</code> is <code>HIGH</code> or
                <code> LOW</code>, and <code>timeout</code> is the maximum wait in microseconds.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If you omit timeout, the function may block for too long in real hardware noise/no-signal
                conditions, so beginner projects should prefer explicit timeout.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How pulseIn() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Waits for the signal to enter the target state.</li>
                <li>Starts a timer when the target state begins.</li>
                <li>Stops the timer when the state ends.</li>
                <li>Returns measured pulse width in microseconds.</li>
              </ol>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Measuring Pulse Width</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Pulse width means how long the signal is HIGH (or LOW). Example: if HIGH lasts 1500 us,
                <code> pulseIn()</code> returns about 1500.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is common in ultrasonic distance sensing where echo pulse duration maps to distance.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Practical thinking: smaller pulse width usually means shorter travel time and shorter measured
                distance; larger pulse width means longer travel time and larger distance.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Timeout Parameter Explained</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Timeout protects your loop from waiting forever if no valid pulse arrives.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example: <code>pulseIn(ECHO_PIN, HIGH, 30000)</code> waits up to 30,000 us (30 ms). If no
                pulse is completed, result is <code>0</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Choose timeout based on expected signal range. Too short can miss valid pulses; too long can
                reduce responsiveness.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">pulseIn() Return Value</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Returns pulse width in microseconds as an unsigned long value.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>Non-zero value: pulse measured successfully.</li>
                <li>Zero value: timeout/no valid pulse detected.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Many beginners forget to check zero before math. Always validate pulse width first, then
                calculate final value.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use pulseIn()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Ultrasonic echo timing (distance measurement).</li>
                <li>Measuring pulse-based sensor output width.</li>
                <li>Basic digital signal timing analysis in beginner projects.</li>
                <li>Quick prototyping where simple blocking timing is acceptable.</li>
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
                This example sends a short trigger pulse and measures echo pulse width using pulseIn().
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
            <li>
              <code>TRIG_PIN</code> sends a short trigger pulse to start the ultrasonic measurement cycle.
            </li>
            <li>
              <code>ECHO_PIN</code> receives the return pulse whose width encodes distance timing.
            </li>
            <li>
              In <code>setup()</code>, pin modes are configured and Serial logging is started.
            </li>
            <li>
              In <code>loop()</code>, trigger pin sends a short HIGH pulse (10 us).
            </li>
            <li>
              <code>pulseIn(ECHO_PIN, HIGH, 30000)</code> measures HIGH pulse width with 30 ms timeout.
            </li>
            <li>
              <code>pulseWidth</code> is stored as <code>unsigned long</code> to keep microsecond timing
              safe and non-negative.
            </li>
            <li>
              Measured pulse width is converted into distance using speed-of-sound factor
              (<code>0.0343 cm/us</code>).
            </li>
            <li>
              Division by <code>2.0</code> is required because sound travels to object and back.
            </li>
            <li>
              Serial monitor prints pulse width and distance so students can verify results.
            </li>
            <li>
              A small delay keeps the output readable and avoids overly fast repeated measurements.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Board sends trigger pulse to start sensor measurement cycle.</li>
            <li>Program waits for echo pin to go HIGH.</li>
            <li>Internal timer starts while echo pin is HIGH.</li>
            <li>Timer stops when echo pin returns LOW.</li>
            <li>Measured microseconds are returned by pulseIn().</li>
            <li>Code checks and converts timing value into distance estimate.</li>
            <li>Serial output logs raw and converted values for debugging.</li>
            <li>Loop repeats to provide continuous live measurements.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Real-life analogy: Start a stopwatch when a signal appears, stop it when signal ends, then use
            elapsed time as measurement data.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with pulseIn()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not setting a timeout, causing long blocking waits when no pulse arrives.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Reading wrong pin mode (forgetting INPUT on echo pin).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing milliseconds and microseconds in calculations.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring <code>0</code> return values and treating them as valid pulse measurements.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using an unstable trigger sequence, which causes inconsistent echo timing.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Applying distance formulas without considering two-way signal travel.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for pulseIn()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always use timeout for stable and responsive loop behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>unsigned long</code> for pulse width storage.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Handle zero returns explicitly as timeout/no-signal cases.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log pulse values in Serial while calibrating thresholds and formulas.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep trigger pulse generation clean and consistent for reliable measurements.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Test with known fixed distances first before trusting dynamic real-time data.</span>
            </li>
          </ul>
        </section>

        {usingPulseInAdvancedIoLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and test pulse width changes to observe timing and
                  distance-style output behavior.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingPulseInAdvancedIoLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/advanced-io" />
      </div>
    </main>
  );
}
