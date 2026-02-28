import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingDelayMicrosecondsPreciseDelaysLesson } from "@/content/lessons";

const codeExample = `const int pulsePin = 2;

void setup() {
  pinMode(pulsePin, OUTPUT);
}

void loop() {
  digitalWrite(pulsePin, HIGH);
  delayMicroseconds(10);
  digitalWrite(pulsePin, LOW);

  delay(1); // small gap before next pulse
}`;

export default function UsingDelayMicrosecondsPreciseDelaysLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Time Functions"
          title={usingDelayMicrosecondsPreciseDelaysLesson.title}
          subtitle={usingDelayMicrosecondsPreciseDelaysLesson.subtitle}
          lessonNumber={usingDelayMicrosecondsPreciseDelaysLesson.lessonNumber}
          totalLessons={16}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what delayMicroseconds() does in Arduino timing.",
            "Use delayMicroseconds() syntax correctly.",
            "Compare microseconds and milliseconds clearly.",
            "Recognize blocking behavior at microsecond scale.",
            "Understand timing accuracy limits in real hardware.",
            "Know when to use delayMicroseconds() and when to choose other timing methods."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is delayMicroseconds()</h3>
              <p className="mt-2">
                <code>delayMicroseconds()</code> pauses code execution for a very short duration
                measured in microseconds (<code>us</code>).
              </p>
              <p className="mt-2">
                It is used when millisecond-level delays are too large and you need short pulse timing.
              </p>
              <p className="mt-2">
                This is common in low-level signal tasks where timing windows are very small.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">delayMicroseconds() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`delayMicroseconds(microseconds);`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Example: <code>delayMicroseconds(10);</code> means wait about 10 us.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Use integer values and keep units clear in comments.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How Microsecond Delay Works</h3>
              <p className="mt-2">
                The processor waits for the specified microsecond interval before the next line executes.
              </p>
              <p className="mt-2">
                In pulse generation, this determines how long a pin stays HIGH or LOW.
              </p>
              <p className="mt-2">
                Because it is blocking, your program is effectively paused during this delay.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Microseconds vs Milliseconds</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>1000 us = 1 ms</code>
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>1,000,000 us = 1 second</code>
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Microseconds are 1000 times smaller than milliseconds.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Blocking Behavior of delayMicroseconds()</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Like <code>delay()</code>, it blocks execution. While waiting, no other line in
                  your loop can run.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  This matters when your sketch also reads buttons, sensors, or communication data.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use delayMicroseconds()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Creating short digital pulses</li>
                <li>Basic timing experiments with protocols</li>
                <li>Signal testing where sub-millisecond control is needed</li>
                <li>Beginner lab exercises focused on pulse width</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Timing Accuracy Considerations</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real timing is close but not always exact. It can vary with CPU speed, compiler optimization,
                interrupts, and other code activity.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                For most beginner exercises, this is acceptable. For strict timing requirements,
                hardware timers or dedicated peripherals are better.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Triggering an ultrasonic sensor often needs a short trigger pulse in microseconds.
                delayMicroseconds() is commonly used for this beginner-to-intermediate use case.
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
                This example creates a short HIGH pulse on a digital pin.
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
              <li>How to produce a pulse using HIGH + microsecond wait + LOW</li>
              <li>How microsecond and millisecond waits can be mixed in one loop</li>
              <li>How pulse width and pulse gap affect signal repetition</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>pulsePin</code> stores the output pin number.
            </li>
            <li>
              <code>pinMode(pulsePin, OUTPUT)</code> prepares the pin for output.
            </li>
            <li>
              <code>digitalWrite(pulsePin, HIGH)</code> starts the pulse.
            </li>
            <li>
              <code>delayMicroseconds(10)</code> keeps the pulse HIGH for about 10 us.
            </li>
            <li>
              <code>digitalWrite(pulsePin, LOW)</code> ends the pulse.
            </li>
            <li>
              <code>delay(1)</code> adds a small gap before the next pulse cycle.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Think in two parts: pulse width (<code>delayMicroseconds</code>) and pulse gap
              (<code>delay</code>). Together they define repetition behavior.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="limitations">
          <h2 id="limitations" className="text-xl font-semibold text-text">
            Limitations of delayMicroseconds()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>It is blocking and can pause other logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not suitable for long waits.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Timing precision can vary by platform and runtime conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Complex multitasking designs usually need timer-based approaches.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with delayMicroseconds()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing up us and ms units.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using delayMicroseconds() for logic that should use timers.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming perfect pulse timing without measuring the signal.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using very large microsecond values instead of clear millisecond delays.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for delayMicroseconds()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use it only where short delays are truly needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document timing units clearly in comments.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep pulse-generation logic simple and test incrementally.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use hardware timers when precise non-blocking timing is required.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change pulse width from <code>10 us</code> to <code>20 us</code> and describe the difference.</li>
            <li>Change pulse gap from <code>1 ms</code> to <code>2 ms</code> and explain total cycle timing.</li>
            <li>Write the total loop cycle time in both microseconds and milliseconds.</li>
            <li>Explain one case where <code>millis()</code> or a timer is better than microsecond blocking delay.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator to practice pulse timing concepts.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingDelayMicrosecondsPreciseDelaysLesson.simulatorExampleId}`}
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
