import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingDelayBasicTimingLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(1000); // wait 1 second

  digitalWrite(ledPin, LOW);
  delay(500);  // wait 0.5 second
}`;

export default function UsingDelayBasicTimingLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Time Functions"
          title={usingDelayBasicTimingLesson.title}
          subtitle={usingDelayBasicTimingLesson.subtitle}
          lessonNumber={usingDelayBasicTimingLesson.lessonNumber}
          totalLessons={15}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what delay() does in Arduino timing.",
            "Read and write delay() syntax correctly.",
            "Convert milliseconds into seconds for timing decisions.",
            "Use delay() for simple LED blink patterns.",
            "Recognize blocking behavior and basic limitations of delay().",
            "Know when to keep delay() and when to switch to millis()."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is delay()</h3>
              <p className="mt-2">
                <code>delay()</code> pauses your program for a specific amount of time.
                During this pause, the program waits before running the next line.
              </p>
              <p className="mt-2">
                It is one of the easiest ways for beginners to control timing in Arduino
                and ESP32 sketches.
              </p>
              <p className="mt-2">
                delay() is often your first timing tool because it is predictable and easy to
                read in code, especially in LED blink exercises.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">delay() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`delay(milliseconds);`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                The value inside <code>delay()</code> is in milliseconds (<code>ms</code>).
              </p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                You can also use variables: <code>int waitMs = 250;</code> then <code>delay(waitMs);</code>
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How delay() Works</h3>
              <p className="mt-2">
                When the program reaches <code>delay()</code>, it stops executing the next
                lines until that delay time is over.
              </p>
              <p className="mt-2">
                After waiting, execution continues from the next line.
              </p>
              <p className="mt-2">
                Internally, your code is paused during this wait. The loop does not move to
                the next statement until the delay ends.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Milliseconds vs Seconds</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>1000 ms = 1 second</code>
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>500 ms = 0.5 second</code>
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Convert seconds to milliseconds by multiplying by <code>1000</code>.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Example: 2.5 seconds = <code>2500 ms</code>.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Blocking Behavior of delay()</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  While waiting in <code>delay()</code>, your code cannot do other tasks.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  This is called blocking behavior and is important to understand early.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  If a button is pressed during a long delay, your code may react late because
                  the read logic has to wait.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Simple LED Blink Timing</h3>
              <p className="mt-2">
                The most common beginner timing pattern is: LED ON - wait - LED OFF - wait - repeat.
              </p>
              <p className="mt-2">
                Changing delay values changes blink speed immediately.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use delay()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>First LED blink experiments</li>
                <li>Very simple one-task sketches</li>
                <li>Basic timing demonstrations for beginners</li>
                <li>Quick hardware tests and proof-of-concept code</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A warning LED that blinks every second is a classic delay()-based pattern.
                It is simple and clear when no other time-critical tasks are needed.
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
                This example blinks an LED with two different delay values.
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
              <li>How to set up a basic output timing loop</li>
              <li>How different delays create different ON/OFF durations</li>
              <li>How loop() repeats timing forever</li>
              <li>How timing readability improves with comments</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>ledPin</code> stores the output pin used for the LED.
            </li>
            <li>
              <code>pinMode(ledPin, OUTPUT)</code> prepares that pin as an output.
            </li>
            <li>
              <code>digitalWrite(ledPin, HIGH)</code> turns the LED ON.
            </li>
            <li>
              <code>delay(1000)</code> keeps it ON for 1 second.
            </li>
            <li>
              <code>digitalWrite(ledPin, LOW)</code> turns the LED OFF.
            </li>
            <li>
              <code>delay(500)</code> keeps it OFF for 0.5 second before loop repeats.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Track one cycle only: ON phase + OFF phase. Then remember that <code>loop()</code>
              repeats that cycle forever.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="limitations">
          <h2 id="limitations" className="text-xl font-semibold text-text">
            Limitations of delay()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>It blocks the program, so other logic must wait.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Button reads and sensor updates can feel slow if delays are long.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Complex multi-task behavior is hard with heavy delay use.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Long delays can make UI behavior feel frozen to users.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with delay()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using seconds directly instead of milliseconds (for example writing <code>delay(1)</code> expecting 1 second).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Adding long delays and then wondering why input response is slow.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting that <code>loop()</code> repeats forever, so delays repeat too.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Stacking many delays and losing track of total cycle time.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for delay()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Start with clear values like <code>delay(1000)</code> and <code>delay(500)</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use comments to label delay durations in seconds.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep delays short when your program also reads buttons or sensors.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Move to <code>millis()</code> timing when your project needs multiple actions at once.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Calculate and document total loop duration (ON delay + OFF delay).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Change the ON delay to <code>200</code> and OFF delay to <code>800</code>.
              Describe how blink behavior changes.
            </li>
            <li>
              Make a symmetric blink using equal delays and explain total cycle time.
            </li>
            <li>
              Add one more LED phase and compute the full loop timing in milliseconds.
            </li>
            <li>
              Explain one reason why this delay()-based approach can be a limitation in
              larger projects.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator and test how changing delay values affects blink timing.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingDelayBasicTimingLesson.simulatorExampleId}`}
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
