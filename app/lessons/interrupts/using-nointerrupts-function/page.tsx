import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingNoInterruptsFunctionLesson } from "@/content/lessons";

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
  noInterrupts();            // Start critical section
  int snapshot = pressCount; // Safe copy from shared variable
  interrupts();              // End critical section

  if (snapshot > 0) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("Press count snapshot: ");
  Serial.println(snapshot);
  delay(200);
}`;

export default function UsingNoInterruptsFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Interrupts"
          title={usingNoInterruptsFunctionLesson.title}
          subtitle={usingNoInterruptsFunctionLesson.subtitle}
          lessonNumber={usingNoInterruptsFunctionLesson.lessonNumber}
          totalLessons={92}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what noInterrupts() does and why it pauses global interrupt handling.",
            "Learn noInterrupts() syntax and where to place it safely.",
            "Use short critical sections to copy shared ISR-updated values without race conditions.",
            "Compare noInterrupts() and interrupts() roles in safe interrupt control flow.",
            "Avoid common mistakes like long interrupt-disable windows and missing re-enable calls.",
            "Build a clear mental model for ISR updates, snapshot copies, and restored responsiveness."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is noInterrupts()</h3>
              <p className="mt-2">
                <code>noInterrupts()</code> disables global interrupts temporarily.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It prevents ISR callbacks from running while you execute a very short critical operation.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use it only when you truly need a protected region. It is a precision tool, not a default
                pattern for all loop logic.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">noInterrupts() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>noInterrupts();</code>
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Typical safe pattern: <code>noInterrupts(); copy_shared(); interrupts();</code>
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Keep the protected code between these two calls as short and simple as possible.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How noInterrupts() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Program calls noInterrupts() and pauses global interrupt handling.</li>
                <li>Program quickly performs critical read/write operation.</li>
                <li>Program calls interrupts() to resume normal interrupt processing.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                The critical section must stay very short to avoid event latency or missed interrupts.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If the section is too long, events can queue or be missed depending on hardware and timing.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Global Interrupt Disable Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Global disable means the CPU temporarily ignores registered interrupt events.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is useful for data consistency, but dangerous if kept active too long.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Beginner rule: disable briefly, copy safely, re-enable immediately.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                noInterrupts() vs interrupts() (Comparison)
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  <code>noInterrupts()</code>: pause global interrupt handling.
                </li>
                <li>
                  <code>interrupts()</code>: resume global interrupt handling.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                They should usually be used as a matched pair around small critical code blocks.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of them as open/close brackets for protected code.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use noInterrupts()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>When copying ISR-updated shared variables safely.</li>
                <li>When protecting tiny multi-step updates that must stay atomic.</li>
                <li>When race conditions appear between loop() and ISR logic.</li>
                <li>When critical data consistency matters more than brief latency.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life example: an ISR updates a pulse counter rapidly, and loop() needs a stable snapshot
                for calculations and display without mid-read changes.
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
                This example uses noInterrupts() to copy pressCount safely before using it in loop logic.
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
            <li>ISR increments volatile pressCount when button interrupt occurs.</li>
            <li>loop() calls noInterrupts() before reading shared pressCount.</li>
            <li>Value is copied into local snapshot while interrupts are paused.</li>
            <li>interrupts() is called immediately to restore responsiveness.</li>
            <li>Program uses snapshot to update LED and print stable debug output.</li>
            <li>
              Snapshot logic avoids inconsistent reads where ISR modifies pressCount during loop processing.
            </li>
            <li>
              ISR remains lightweight (just increment), which keeps interrupt service fast and predictable.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Button edge can trigger ISR and update pressCount.</li>
            <li>Main loop disables interrupts before shared-value copy.</li>
            <li>Shared variable is copied atomically into snapshot.</li>
            <li>Main loop re-enables interrupts.</li>
            <li>Loop logic operates on snapshot without race-condition risk.</li>
            <li>Serial output shows consistent copied value.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal flow: event source -&gt; ISR update -&gt; short global pause -&gt; safe copy -&gt; resume interrupts
            -&gt; process snapshot in loop safely.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with noInterrupts()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to call interrupts() after noInterrupts().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Running slow code inside critical section (delay, Serial, heavy loops).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using noInterrupts() when simpler logic would avoid shared-state races.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not declaring ISR-shared variables as volatile.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Disabling interrupts too frequently and hurting responsiveness.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for noInterrupts()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep critical sections minimal and fast.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always pair noInterrupts() with interrupts() promptly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use local snapshots for loop logic after critical copy.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep ISR simple: counters/flags only.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Validate behavior with serial logs in loop(), not inside ISR.</span>
            </li>
          </ul>
        </section>

        {usingNoInterruptsFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and step through noInterrupts()/interrupts() critical
                  section behavior with snapshot values.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingNoInterruptsFunctionLesson.simulatorExampleId}`}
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

