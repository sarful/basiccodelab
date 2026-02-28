import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingInterruptsFunctionLesson } from "@/content/lessons";

const codeExample = `const int BUTTON_PIN = 0;
const int LED_PIN = 2;
volatile int pressCount = 0;

void IRAM_ATTR onButtonPress() {
  pressCount = pressCount + 1;
}

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
  attachInterrupt(digitalPinToInterrupt(BUTTON_PIN), onButtonPress, FALLING);
}

void loop() {
  noInterrupts();            // Enter critical section
  int snapshot = pressCount; // Copy shared value safely
  interrupts();              // Exit critical section

  if (snapshot % 2 == 0) {
    digitalWrite(LED_PIN, LOW);
  } else {
    digitalWrite(LED_PIN, HIGH);
  }

  Serial.print("Button presses: ");
  Serial.println(snapshot);
  delay(200);
}`;

export default function UsingInterruptsFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Interrupts"
          title={usingInterruptsFunctionLesson.title}
          subtitle={usingInterruptsFunctionLesson.subtitle}
          lessonNumber={usingInterruptsFunctionLesson.lessonNumber}
          totalLessons={91}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what interrupts() does and why it re-enables global interrupt handling.",
            "Learn interrupts() syntax and how it pairs with noInterrupts().",
            "Use critical sections to safely read shared interrupt-updated variables.",
            "Understand when to re-enable interrupts quickly for responsive systems.",
            "Avoid common interrupt mistakes that cause missed events or unstable behavior.",
            "Build a clear mental model of ISR-to-loop data flow using volatile and snapshots."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is interrupts()</h3>
              <p className="mt-2">
                <code>interrupts()</code> re-enables global interrupts after they were disabled by
                <code> noInterrupts()</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It tells the CPU that interrupt events can be handled again.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In practice, you use it to end a protected critical section. If you forget to call it,
                your system may appear slow, unresponsive, or miss external events.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">interrupts() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>interrupts();</code>
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It is usually placed right after a short critical section that used
                <code> noInterrupts()</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Typical pattern:
                <code> noInterrupts(); copy_shared_data(); interrupts();</code>
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How interrupts() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Program disables interrupts to protect a shared operation.</li>
                <li>Program performs quick critical read/write work.</li>
                <li>Program calls <code>interrupts()</code> to restore interrupt handling.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Keep the disabled window as short as possible. Long critical sections increase latency for
                interrupt-driven tasks like button capture, encoder reading, or time-critical signaling.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Global Interrupt Enable Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Global interrupt enable means the CPU is allowed to respond to registered interrupt events.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If global interrupts stay disabled too long, important events can be delayed or missed.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Beginner rule: disable only when necessary, do minimal work, then re-enable immediately.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                interrupts() vs noInterrupts() (Comparison)
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  <code>noInterrupts()</code>: disables global interrupts.
                </li>
                <li>
                  <code>interrupts()</code>: re-enables global interrupts.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Best practice is to keep the disabled window very short and re-enable as soon as possible.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                They are a pair. Using one without the other usually indicates a logic bug.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use interrupts()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>After copying shared variables updated in ISR.</li>
                <li>After tiny critical sections protecting shared state.</li>
                <li>When you temporarily paused interrupts and must restore responsiveness.</li>
                <li>When working with counters/flags modified by ISR callbacks.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life example: you copy a multi-byte counter updated by ISR, then re-enable interrupts so
                incoming button/encoder events are not blocked.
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
                This example counts button interrupts and safely reads the count in loop().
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
            <li>The ISR <code>onButtonPress()</code> increments a volatile counter.</li>
            <li>attachInterrupt() links button edge events to ISR callback.</li>
            <li>loop() uses <code>noInterrupts()</code> before reading shared counter.</li>
            <li>Shared counter is copied into local <code>snapshot</code>.</li>
            <li>
              <code>interrupts()</code> is called immediately to restore normal interrupt handling.
            </li>
            <li>LED and serial output use the safe snapshot copy, not direct volatile access logic.</li>
            <li>
              Using snapshot avoids race conditions where ISR changes value while loop logic is reading it.
            </li>
            <li>
              ISR stays minimal (counter increment only), which keeps interrupt latency low.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Button edge triggers hardware interrupt signal.</li>
            <li>CPU runs ISR and updates <code>pressCount</code>.</li>
            <li>Main loop enters critical section and pauses interrupts briefly.</li>
            <li>Main loop copies shared value to local snapshot.</li>
            <li>Main loop calls <code>interrupts()</code> to resume event handling.</li>
            <li>Application logic uses snapshot for stable output and debug printing.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal flow: event arrives -&gt; ISR updates volatile state -&gt; loop pauses interrupts briefly -&gt;
            loop takes consistent snapshot -&gt; loop resumes interrupts -&gt; loop processes snapshot safely.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with interrupts()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to call interrupts() after noInterrupts().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Keeping interrupts disabled too long, causing missed events.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Doing heavy work inside ISR instead of in loop().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not using volatile for ISR-shared variables.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Reading shared data without a short critical section.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for interrupts()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep critical sections very short.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Call interrupts() immediately after protected copy/update.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use volatile for variables shared between ISR and loop().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep ISR minimal: set flags/counters only.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use serial logs in loop() to validate interrupt flow safely.</span>
            </li>
          </ul>
        </section>

        {usingInterruptsFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and step through critical-section snapshots with
                  interrupt-style counter updates.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingInterruptsFunctionLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/interrupts" />
      </div>
    </main>
  );
}

