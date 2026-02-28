import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingMillisNonBlockingTimingLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;
unsigned long previousMillis = 0;
const unsigned long interval = 500;
bool ledState = false;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  unsigned long currentMillis = millis();

  if (currentMillis - previousMillis >= interval) {
    previousMillis = currentMillis;
    ledState = !ledState;
    digitalWrite(ledPin, ledState ? HIGH : LOW);
  }

  // other code can run here without waiting
}`;

export default function UsingMillisNonBlockingTimingLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Time Functions"
          title={usingMillisNonBlockingTimingLesson.title}
          subtitle={usingMillisNonBlockingTimingLesson.subtitle}
          lessonNumber={usingMillisNonBlockingTimingLesson.lessonNumber}
          totalLessons={17}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what millis() returns and how it is used for timing.",
            "Write the basic non-blocking timing pattern with current and previous time.",
            "Compare blocking delay() timing with non-blocking millis() timing.",
            "Build a blink-without-delay style loop.",
            "Handle millis() overflow safely using unsigned subtraction.",
            "Design responsive loops that run timed actions and input handling together."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is millis()</h3>
              <p className="mt-2">
                <code>millis()</code> returns the number of milliseconds since the board started running.
              </p>
              <p className="mt-2">
                It gives you a continuously increasing time counter you can compare against.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">millis() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`unsigned long now = millis();`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Use <code>unsigned long</code> for millis values.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How millis() Works</h3>
              <p className="mt-2">
                The value increases in the background while your loop runs. Your code checks elapsed time
                by subtracting a saved timestamp from the current time.
              </p>
              <p className="mt-2">
                If enough time has passed, run the timed action and store a new timestamp.
                This gives regular timing without pausing all other loop work.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Milliseconds Counter Concept</h3>
              <p className="mt-2">
                Think of <code>millis()</code> as a stopwatch that starts at power-on and keeps counting.
              </p>
              <p className="mt-2">
                You do not stop this counter. You only compare values from it.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Blocking vs Non-Blocking Timing</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>delay()</code> blocks code execution. <code>millis()</code> checks time without
                  pausing the entire loop.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  This is why millis()-based code usually feels more responsive when buttons and sensors
                  are read in the same loop.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Basic millis() Timing Pattern</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Read current time, compare elapsed time, run action, update previous time.
                </p>
                <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                  <code>{`current = millis();
if (current - previous >= interval) {
  previous = current;
  // timed action
}`}</code>
                </pre>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Blink Without delay() Concept</h3>
              <p className="mt-2">
                You can blink an LED at intervals while still reading buttons, sensors, or serial input
                in the same loop.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use millis()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Projects with multiple actions running at different intervals</li>
                <li>Responsive button/sensor reading while timed tasks run</li>
                <li>Any sketch where delay() makes behavior feel slow</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Handling millis() Overflow</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                millis() eventually wraps around. Use subtraction like{" "}
                <code>currentMillis - previousMillis &gt;= interval</code> with unsigned values.
                This pattern remains safe across overflow.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Avoid direct comparisons like <code>currentMillis &gt; previousMillis + interval</code>
                because those can fail near overflow.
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
                This example blinks an LED using millis() without blocking the loop.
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
              <li>Non-blocking LED blink pattern using elapsed time</li>
              <li>State toggling with <code>ledState = !ledState</code></li>
              <li>Why <code>previousMillis</code> must be updated only when action runs</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li><code>previousMillis</code> stores the last time the LED toggled.</li>
            <li><code>interval</code> sets how often the toggle should happen.</li>
            <li>Each loop reads <code>currentMillis = millis()</code>.</li>
            <li>If elapsed time reaches <code>interval</code>, the LED toggles and timestamp updates.</li>
            <li>Loop stays free for other tasks because there is no blocking delay.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Focus on four variables first: <code>currentMillis</code>, <code>previousMillis</code>,
              <code>interval</code>, and <code>ledState</code>. Together they control timing logic.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with millis()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>int</code> instead of <code>unsigned long</code> for millis values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Resetting previous time incorrectly every loop.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing absolute millis values without subtraction.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Updating <code>previousMillis</code> every loop (this prevents interval triggers).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for millis()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>unsigned long</code> for time variables.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use subtraction-based elapsed-time checks.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep loop responsive by avoiding unnecessary delays.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>lastBlinkMs</code>, <code>readIntervalMs</code>.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>interval</code> from 500 ms to 250 ms and describe LED behavior.</li>
            <li>Add a second timed task that prints to Serial every 1000 ms.</li>
            <li>Explain why both tasks can run together without <code>delay()</code>.</li>
            <li>Write one sentence on how subtraction-based checks handle overflow safely.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and compare non-blocking timing behavior with delay-based logic.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingMillisNonBlockingTimingLesson.simulatorExampleId}`}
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
