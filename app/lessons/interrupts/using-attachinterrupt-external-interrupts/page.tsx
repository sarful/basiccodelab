import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingAttachInterruptExternalInterruptsLesson } from "@/content/lessons";

const codeExample = `const int BUTTON_PIN = 0;
const int LED_PIN = 2;
volatile bool toggleLed = false;
volatile unsigned long interruptCount = 0;

void IRAM_ATTR onButtonFallingEdge() {
  toggleLed = !toggleLed;
  interruptCount = interruptCount + 1;
}

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  attachInterrupt(
    digitalPinToInterrupt(BUTTON_PIN),
    onButtonFallingEdge,
    FALLING
  );
}

void loop() {
  bool localToggle;
  unsigned long localCount;

  noInterrupts();
  localToggle = toggleLed;
  localCount = interruptCount;
  interrupts();

  digitalWrite(LED_PIN, localToggle ? HIGH : LOW);

  Serial.print("Interrupt count: ");
  Serial.print(localCount);
  Serial.print(" | LED state: ");
  Serial.println(localToggle ? "ON" : "OFF");

  delay(200);
}`;

export default function UsingAttachInterruptExternalInterruptsLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Interrupts"
          title={usingAttachInterruptExternalInterruptsLesson.title}
          subtitle={usingAttachInterruptExternalInterruptsLesson.subtitle}
          lessonNumber={usingAttachInterruptExternalInterruptsLesson.lessonNumber}
          totalLessons={93}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what attachInterrupt() does and why it is used for event-driven input handling.",
            "Learn attachInterrupt() syntax and required ISR function structure.",
            "Understand trigger modes like RISING, FALLING, CHANGE, and LOW.",
            "Use digitalPinToInterrupt() correctly for board-safe interrupt mapping.",
            "Avoid common ISR mistakes that cause unstable or missed interrupt behavior.",
            "Build a practical model for ISR-to-loop data flow using volatile variables and snapshots."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is attachInterrupt()</h3>
              <p className="mt-2">
                <code>attachInterrupt()</code> connects a hardware interrupt source (usually a pin event)
                to a function called an ISR (Interrupt Service Routine).
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                When the selected trigger event happens, the CPU pauses normal loop code briefly and runs
                the ISR quickly.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This gives faster response than polling in loop(), especially for short pulses or quick button
                events that might be missed by slow loop timing.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">attachInterrupt() Syntax</h3>
              <p className="mt-2">
                Basic syntax:
                <code> attachInterrupt(digitalPinToInterrupt(pin), isrFunction, mode);</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>digitalPinToInterrupt(pin)</code>: maps pin to interrupt number.
                </li>
                <li>
                  <code>isrFunction</code>: ISR callback to run on event.
                </li>
                <li>
                  <code>mode</code>: trigger type (RISING/FALLING/CHANGE/LOW).
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                The ISR function should be a fast function with no parameters and no return value.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How External Interrupts Work</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Hardware detects edge/level change on configured pin.</li>
                <li>Interrupt controller notifies CPU.</li>
                <li>CPU runs ISR immediately (or very quickly).</li>
                <li>After ISR, CPU returns to normal code execution.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of it as a high-priority callback path from hardware to your code.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Interrupt Trigger Modes</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>RISING</code>: LOW to HIGH edge.
                </li>
                <li>
                  <code>FALLING</code>: HIGH to LOW edge.
                </li>
                <li>
                  <code>CHANGE</code>: both edges.
                </li>
                <li>
                  <code>LOW</code>: low-level trigger (board-dependent behavior).
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                For button with INPUT_PULLUP, FALLING is common (pressed state often goes LOW).
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Wrong trigger mode can cause double counts, missed presses, or unstable behavior.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">ISR (Interrupt Service Routine) Basics</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                ISR should be very short and fast. Usually update a flag/counter only.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Avoid delay(), heavy Serial printing, dynamic allocation, or long loops inside ISR.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Do the heavy work in loop() after reading ISR-updated flags.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">digitalPinToInterrupt() Explained</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This helper converts a board pin number into the correct interrupt mapping value.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It keeps code portable and avoids hardcoded interrupt numbers.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is important when moving code between boards where interrupt mapping differs.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use attachInterrupt()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Fast button press capture without polling delay.</li>
                <li>Encoder pulse counting and speed measurements.</li>
                <li>Edge-triggered event logging and timing tasks.</li>
                <li>Responsive input where loop polling might miss events.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life examples include rotary encoders, pulse sensors, and event counters.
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
                This example toggles LED state and increments an interrupt counter on button edge events.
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
            <li>ISR toggles a volatile flag and increments a volatile counter.</li>
            <li>setup() configures input/output and attaches interrupt using FALLING mode.</li>
            <li>loop() copies volatile values in a short critical section.</li>
            <li>LED state is updated using the copied local value.</li>
            <li>Serial monitor prints counter and LED state for verification.</li>
            <li>
              Snapshot variables keep output consistent even if ISR fires during loop execution.
            </li>
            <li>
              ISR remains lightweight, so interrupt latency stays low.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Button edge triggers external interrupt hardware logic.</li>
            <li>CPU jumps into ISR and updates shared volatile data.</li>
            <li>CPU returns to loop() after ISR exits.</li>
            <li>loop() safely snapshots shared data under short interrupt pause.</li>
            <li>Application uses stable snapshot to update outputs and logging.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal flow: hardware edge -&gt; ISR updates volatile state -&gt; loop snapshots safely -&gt;
            loop processes snapshot -&gt; UI/output reflects latest stable event state.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with attachInterrupt()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using heavy logic, delay(), or blocking code inside ISR.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting volatile on ISR-shared variables.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Choosing wrong trigger mode for button wiring logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Skipping digitalPinToInterrupt() and using wrong interrupt mapping.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Reading shared data in loop() without safe copy protection.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for attachInterrupt()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep ISR minimal: set flags/counters only.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use volatile for all shared ISR variables.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use digitalPinToInterrupt() for safe board mapping.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Copy shared data in short critical sections before processing.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use debouncing strategy for noisy mechanical buttons.</span>
            </li>
          </ul>
        </section>

        {usingAttachInterruptExternalInterruptsLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and step through external interrupt edge events,
                  ISR updates, and safe snapshot logic.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingAttachInterruptExternalInterruptsLesson.simulatorExampleId}`}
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

