import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingDetachInterruptExternalInterruptsLesson } from "@/content/lessons";

const codeExample = `const int BUTTON_PIN = 0;
const int LED_PIN = 2;
volatile unsigned long interruptCount = 0;
bool interruptEnabled = true;

void IRAM_ATTR onButtonEdge() {
  interruptCount = interruptCount + 1;
}

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  attachInterrupt(
    digitalPinToInterrupt(BUTTON_PIN),
    onButtonEdge,
    FALLING
  );
}

void loop() {
  unsigned long countSnapshot;
  noInterrupts();
  countSnapshot = interruptCount;
  interrupts();

  if (countSnapshot >= 5 && interruptEnabled) {
    detachInterrupt(digitalPinToInterrupt(BUTTON_PIN));
    interruptEnabled = false;
    Serial.println("Interrupt detached after 5 events.");
  }

  digitalWrite(LED_PIN, interruptEnabled ? HIGH : LOW);

  Serial.print("Count: ");
  Serial.print(countSnapshot);
  Serial.print(" | Enabled: ");
  Serial.println(interruptEnabled ? "YES" : "NO");

  delay(200);
}`;

export default function UsingDetachInterruptExternalInterruptsLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Interrupts"
          title={usingDetachInterruptExternalInterruptsLesson.title}
          subtitle={usingDetachInterruptExternalInterruptsLesson.subtitle}
          lessonNumber={usingDetachInterruptExternalInterruptsLesson.lessonNumber}
          totalLessons={94}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what detachInterrupt() does and how it stops external interrupt callbacks.",
            "Learn detachInterrupt() syntax and correct interrupt mapping usage.",
            "Understand how to temporarily disable interrupt-based input flow safely.",
            "Compare attachInterrupt() and detachInterrupt() as enable/disable pair operations.",
            "Avoid common mistakes when detaching or re-attaching interrupts.",
            "Build a practical state-machine mindset for controlling interrupt lifecycle safely."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is detachInterrupt()</h3>
              <p className="mt-2">
                <code>detachInterrupt()</code> disables a previously attached external interrupt callback.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                After detach, trigger events on that interrupt source no longer run the ISR.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It does not remove your variables or reset counters. It only stops future ISR callback
                execution for that interrupt mapping.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">detachInterrupt() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>detachInterrupt(digitalPinToInterrupt(pin));</code>
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use the same interrupt mapping path you used when calling attachInterrupt().
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Using mismatched mapping is a common bug and may leave the expected interrupt still active.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How detachInterrupt() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Interrupt callback is unregistered from interrupt source.</li>
                <li>Future trigger events no longer invoke the ISR.</li>
                <li>Main program continues running without that interrupt callback path.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Any ISR execution already in progress will finish; detach affects new events after the call.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Disabling External Interrupts</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                detachInterrupt() is useful when you want to stop further ISR updates after a condition is met.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example: stop counting button edges after reaching a threshold.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This can reduce noise-triggered updates and keep system behavior bounded after target is met.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                attachInterrupt() vs detachInterrupt() (Comparison)
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  <code>attachInterrupt()</code>: enable/link callback to interrupt source.
                </li>
                <li>
                  <code>detachInterrupt()</code>: disable/unlink callback from interrupt source.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use them as a controlled enable/disable pair around event-driven logic windows.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Treat them like start/stop controls for one interrupt path, not as a replacement for global
                interrupt control functions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use detachInterrupt()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Stop event counting after a limit is reached.</li>
                <li>Temporarily pause interrupt-driven input while running a mode/state.</li>
                <li>Prevent repeated ISR firing during sensitive phases.</li>
                <li>Disable unused interrupt paths to simplify runtime behavior.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life example: after counting a fixed number of pulses, detach to freeze the result and
                prevent extra noise from changing final values.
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
                This example detaches button interrupt after 5 events and shows interrupt state in Serial.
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
            <li>ISR increments interruptCount on each configured button edge event.</li>
            <li>loop() snapshots volatile count safely in a short critical section.</li>
            <li>When count reaches 5, detachInterrupt() is called for button source.</li>
            <li>interruptEnabled flag tracks whether callback path is active.</li>
            <li>LED/Serial output show current count and enabled/disabled state.</li>
            <li>
              Once detached, extra button edges do not increase interruptCount anymore.
            </li>
            <li>
              Flag-driven UI output makes state transitions clear during debugging.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Hardware trigger fires and ISR updates counter while attached.</li>
            <li>Main loop checks count and threshold condition.</li>
            <li>detachInterrupt() removes callback mapping for that source.</li>
            <li>Future button events no longer run ISR callback.</li>
            <li>Main loop continues using last captured values and normal logic flow.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal flow: event path attached -&gt; ISR updates data -&gt; condition reached -&gt; detach called -&gt;
            event path disabled -&gt; system continues with stable final state.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with detachInterrupt()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Detaching wrong interrupt source due to mapping mismatch.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to track whether interrupt is currently attached.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting ISR to keep firing after detachInterrupt() call.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Reading shared ISR values without safe snapshot logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Detaching too early and missing required event data.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for detachInterrupt()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Detach only when a clear condition/threshold is reached.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Track interrupt state with explicit flags.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use digitalPinToInterrupt() consistently for attach/detach calls.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use short critical sections for copying shared data.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Add serial logs when debugging interrupt attach/detach transitions.</span>
            </li>
          </ul>
        </section>

        {usingDetachInterruptExternalInterruptsLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and step through attach/detach interrupt transitions,
                  threshold logic, and post-detach stable behavior.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingDetachInterruptExternalInterruptsLesson.simulatorExampleId}`}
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

