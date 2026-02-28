import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingMicrosMicrosecondTimingLesson } from "@/content/lessons";

const codeExample = `const int pulsePin = 2;
unsigned long previousMicros = 0;
const unsigned long intervalUs = 100;
bool pulseState = false;

void setup() {
  pinMode(pulsePin, OUTPUT);
}

void loop() {
  unsigned long currentMicros = micros();

  if (currentMicros - previousMicros >= intervalUs) {
    previousMicros = currentMicros;
    pulseState = !pulseState;
    digitalWrite(pulsePin, pulseState ? HIGH : LOW);
  }
}`;

export default function UsingMicrosMicrosecondTimingLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Time Functions"
          title={usingMicrosMicrosecondTimingLesson.title}
          subtitle={usingMicrosMicrosecondTimingLesson.subtitle}
          lessonNumber={usingMicrosMicrosecondTimingLesson.lessonNumber}
          totalLessons={18}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what micros() returns in Arduino/ESP32 programs.",
            "Use micros() syntax with unsigned long timing variables.",
            "Build a basic non-blocking micros() interval check pattern.",
            "Compare millis() and micros() use cases clearly.",
            "Handle micros() overflow safely with subtraction logic.",
            "Design cleaner timing code by naming units clearly (Us vs Ms)."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is micros()</h3>
              <p className="mt-2">
                <code>micros()</code> returns the number of microseconds since the board started running.
              </p>
              <p className="mt-2">
                It is useful when your timing intervals are too short for <code>millis()</code>.
              </p>
              <p className="mt-2">
                This makes micros() helpful for pulse-level timing and short-interval experiments.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">micros() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`unsigned long nowUs = micros();`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Use <code>unsigned long</code> to store micros values safely.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How micros() Works</h3>
              <p className="mt-2">
                The microsecond counter increases continuously in the background. Your code checks elapsed
                time by subtracting a previous timestamp from current micros.
              </p>
              <p className="mt-2">
                If elapsed time reaches your interval, run the timed action and update the previous timestamp.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Microseconds Counter Concept</h3>
              <p className="mt-2">
                Think of micros() as a faster stopwatch than millis(). It measures much smaller time steps.
              </p>
              <p className="mt-2">
                You do not reset this counter manually. You only compare current and previous values.
              </p>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">millis() vs micros() (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/75">
                <li><code>millis()</code>: better for millisecond-level tasks (LED blink, UI refresh).</li>
                <li><code>micros()</code>: better for short intervals and pulse-level timing.</li>
                <li>Use micros() only when you need that extra timing granularity.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Overusing micros() in simple projects can make code harder to read without practical benefit.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Basic micros() Timing Pattern</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`unsigned long currentUs = micros();
if (currentUs - previousUs >= intervalUs) {
  previousUs = currentUs;
  // timed action
}`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use micros()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Pulse generation and pulse measurement</li>
                <li>Short protocol timing experiments</li>
                <li>Tasks where millisecond timing is too coarse</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Handling micros() Overflow</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                micros() eventually wraps around. The subtraction pattern{" "}
                <code>currentUs - previousUs &gt;= intervalUs</code> remains safe with unsigned values.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Avoid direct comparisons like <code>currentUs &gt; previousUs + intervalUs</code> near overflow.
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
                This example toggles a pin using non-blocking micros() timing.
              </p>
            </div>
            <CopyCodeButton code={codeExample} />
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <pre className="text-sm leading-7 text-text">
              <code>{codeExample}</code>
            </pre>
          </div>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">What this example teaches</p>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-text/75">
              <li>How to toggle outputs with microsecond interval checks</li>
              <li>Why subtraction-based elapsed checks are the standard timing pattern</li>
              <li>How to keep loop non-blocking while still running timed actions</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li><code>previousMicros</code> stores the last trigger time.</li>
            <li><code>intervalUs</code> stores target interval in microseconds.</li>
            <li>Read current time with <code>currentMicros = micros()</code>.</li>
            <li>If elapsed time reaches interval, update timestamp and toggle output state.</li>
            <li>This pattern avoids blocking waits and keeps loop responsive.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Focus on these three variables first: <code>currentMicros</code>,{" "}
              <code>previousMicros</code>, and <code>intervalUs</code>. They define the full timing rule.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with micros()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>int</code> instead of <code>unsigned long</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing millisecond and microsecond units in the same variable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using direct absolute comparisons instead of elapsed subtraction.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Updating <code>previousMicros</code> every loop even when interval is not reached.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for micros()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep timing variables as <code>unsigned long</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always document units in variable names, like <code>intervalUs</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use micros() only when you actually need microsecond-level timing.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep interval constants explicit, for example <code>const unsigned long intervalUs = 100;</code>.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>intervalUs</code> from 100 to 200 and describe output behavior.</li>
            <li>Add a second task that uses <code>millis()</code> in the same loop for a slower action.</li>
            <li>Explain why both timing systems can coexist without blocking each other.</li>
            <li>Write one short note on why subtraction logic is overflow-safe.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and practice microsecond-level timing patterns.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingMicrosMicrosecondTimingLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter nextHref="/lessons/time-functions" />
      </div>
    </main>
  );
}
