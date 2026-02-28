import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingPulseInLongAdvancedIoLesson } from "@/content/lessons";

const codeExample = `const int SIGNAL_PIN = 18;

void setup() {
  pinMode(SIGNAL_PIN, INPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned long highPulse = pulseInLong(SIGNAL_PIN, HIGH, 2000000);

  if (highPulse == 0) {
    Serial.println("Timeout: no pulse detected");
  } else {
    Serial.print("Pulse width (us): ");
    Serial.println(highPulse);
    float pulseMs = highPulse / 1000.0;
    Serial.print("Pulse width (ms): ");
    Serial.println(pulseMs);
  }

  delay(300);
}`;

export default function UsingPulseInLongAdvancedIoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Advanced I/O"
          title={usingPulseInLongAdvancedIoLesson.title}
          subtitle={usingPulseInLongAdvancedIoLesson.subtitle}
          lessonNumber={usingPulseInLongAdvancedIoLesson.lessonNumber}
          totalLessons={99}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what pulseInLong() measures and how it differs from pulseIn().",
            "Learn pulseInLong() syntax with pin, state, and timeout parameters.",
            "Measure longer pulse widths safely using timeout-based logic.",
            "Interpret pulseInLong() return values and handle timeout cases correctly.",
            "Apply best practices for stable long-pulse timing workflows.",
            "Tune timeout and unit conversion logic for accurate real-world measurements."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is pulseInLong()</h3>
              <p className="mt-2">
                <code>pulseInLong()</code> measures how long a digital signal stays in a target state
                (<code>HIGH</code> or <code>LOW</code>) and returns the duration in microseconds.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It is designed for cases where pulse durations may be long and you want more reliable long
                timing behavior.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">pulseInLong() Syntax</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>pulseInLong(pin, value);</code>
                </li>
                <li>
                  <code>pulseInLong(pin, value, timeout);</code>
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>pin</code> is the input pin, <code>value</code> is <code>HIGH</code> or
                <code> LOW</code>, and <code>timeout</code> is the maximum wait time in microseconds.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example: <code>pulseInLong(18, HIGH, 2000000)</code> waits for a HIGH pulse on pin 18 and
                allows up to 2 seconds total wait.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How pulseInLong() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Waits until the signal enters the target state.</li>
                <li>Starts timing while the signal remains in that state.</li>
                <li>Stops timing when the signal changes state.</li>
                <li>Returns measured pulse width in microseconds.</li>
                <li>Returns <code>0</code> if timeout occurs before a complete pulse is captured.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Beginner view: it works like a stopwatch for a digital level, with a built-in maximum waiting
                limit.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">pulseInLong() vs pulseIn() (Comparison)</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>pulseIn()</code>: good for short-to-medium pulse timing in many beginner scenarios.
                </li>
                <li>
                  <code>pulseInLong()</code>: preferred when pulses may be long or you need stronger long
                  duration handling.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Practical rule: if your signal can stay HIGH/LOW for a long time, use
                <code> pulseInLong()</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If your signal is always short and fast, <code>pulseIn()</code> may still be enough. For mixed
                or uncertain timing windows, <code>pulseInLong()</code> gives safer margin.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Measuring Long Pulses</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Long pulses can happen in slow sensors, custom protocols, or event-based timing signals.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Using <code>pulseInLong()</code> with a suitable timeout helps avoid lockups and keeps loop
                behavior predictable.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>Remote control or low-frequency pulse protocols.</li>
                <li>Event duration signals from external modules.</li>
                <li>Timing windows that can extend into hundreds of milliseconds or seconds.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Timeout Parameter Explained</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Timeout sets the maximum wait window. Example:
                <code> pulseInLong(SIGNAL_PIN, HIGH, 2000000)</code> means wait up to 2,000,000 us
                (2 seconds).
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If no valid pulse is completed inside the timeout, return value becomes <code>0</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Timeout tuning strategy: start with a safe larger value while testing, then reduce gradually
                until system remains responsive and still captures valid pulses.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">pulseInLong() Return Value</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>&gt; 0</code>: measured pulse width (microseconds).
                </li>
                <li>
                  <code>0</code>: timeout/no full pulse measured.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Store result in <code>unsigned long</code> and check zero before converting or printing
                final derived values.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                For human-readable display, convert microseconds to milliseconds using
                <code> value / 1000.0</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use pulseInLong()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Long pulse measurement signals.</li>
                <li>Slow event timing with large microsecond windows.</li>
                <li>Situations where pulseIn() may be less suitable for long durations.</li>
                <li>Projects that must avoid false readings from missing/late pulses.</li>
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
                This example measures a long HIGH pulse and prints both microseconds and milliseconds.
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
              <code>SIGNAL_PIN</code> defines the input pin for pulse timing.
            </li>
            <li>
              <code>pinMode(SIGNAL_PIN, INPUT)</code> prepares the pin for digital signal reading.
            </li>
            <li>
              <code>pulseInLong(SIGNAL_PIN, HIGH, 2000000)</code> measures HIGH pulse with 2-second timeout.
            </li>
            <li>
              If return value is <code>0</code>, code reports timeout clearly in Serial Monitor and avoids
              invalid calculations.
            </li>
            <li>
              If pulse is valid, code prints raw pulse width in microseconds.
            </li>
            <li>
              Code converts microseconds to milliseconds for easier human reading.
            </li>
            <li>
              This conversion helps beginners compare pulse duration visually with delay() or time-based logic.
            </li>
            <li>
              Final delay keeps logs readable and prevents too-fast console flooding.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Loop starts and calls pulseInLong() on target signal pin.</li>
            <li>Runtime waits for signal transition into target state.</li>
            <li>Microsecond timer runs while state remains active.</li>
            <li>Timer stops on state change or timeout expiration.</li>
            <li>Measured value is returned to user code.</li>
            <li>Code branches: timeout path (0) or valid pulse path (&gt;0).</li>
            <li>Valid pulse path prints raw and converted values for interpretation.</li>
            <li>Loop delay creates stable sampling cadence for repeated measurements.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal flow: wait for edge -&gt; track pulse duration -&gt; return microseconds -&gt; branch on timeout
            vs valid measurement.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with pulseInLong()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting timeout and causing long blocking behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using wrong pin mode or wrong target state (HIGH vs LOW).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring 0 return value and treating timeout as valid data.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing units (us vs ms) in conversion and calculations.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Setting timeout too short, causing frequent false timeout results.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Setting timeout too long, making the loop feel stuck when signal is missing.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for pulseInLong()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always set explicit timeout based on expected pulse range.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use unsigned long for pulse storage and keep conversions clear.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Branch on timeout (0) before any derived math.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial logs during calibration to verify pulse stability.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Calibrate timeout against real sensor behavior, not only theoretical values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep signal wiring clean and stable to reduce random timing noise.</span>
            </li>
          </ul>
        </section>

        {usingPulseInLongAdvancedIoLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and test long pulse width values with timeout-safe behavior.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingPulseInLongAdvancedIoLesson.simulatorExampleId}`}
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

