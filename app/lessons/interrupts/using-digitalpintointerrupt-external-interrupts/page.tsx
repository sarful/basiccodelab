import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingDigitalPinToInterruptExternalInterruptsLesson } from "@/content/lessons";

const codeExample = `const int BUTTON_PIN = 0;
const int LED_PIN = 2;
volatile unsigned long pulseCount = 0;

void IRAM_ATTR onPulse() {
  pulseCount = pulseCount + 1;
}

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  int interruptNumber = digitalPinToInterrupt(BUTTON_PIN);
  if (interruptNumber == NOT_AN_INTERRUPT) {
    Serial.println("Pin does not support external interrupt.");
    while (true) { delay(1000); }
  }

  attachInterrupt(interruptNumber, onPulse, FALLING);
}

void loop() {
  unsigned long snapshot;
  noInterrupts();
  snapshot = pulseCount;
  interrupts();

  digitalWrite(LED_PIN, (snapshot % 2 == 0) ? LOW : HIGH);
  Serial.print("Interrupt pin: ");
  Serial.print(BUTTON_PIN);
  Serial.print(" | count: ");
  Serial.println(snapshot);
  delay(200);
}`;

export default function UsingDigitalPinToInterruptExternalInterruptsLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Interrupts"
          title={usingDigitalPinToInterruptExternalInterruptsLesson.title}
          subtitle={usingDigitalPinToInterruptExternalInterruptsLesson.subtitle}
          lessonNumber={usingDigitalPinToInterruptExternalInterruptsLesson.lessonNumber}
          totalLessons={95}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what digitalPinToInterrupt() does and why pin mapping is needed.",
            "Use digitalPinToInterrupt() syntax correctly with attachInterrupt().",
            "Learn pin-mapping concept and supported-pin checks for interrupt-safe design.",
            "Avoid hardcoded interrupt numbers and improve board portability.",
            "Handle unsupported interrupt pins safely in beginner projects.",
            "Build a practical interrupt setup checklist for robust attachInterrupt() initialization."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is digitalPinToInterrupt()</h3>
              <p className="mt-2">
                <code>digitalPinToInterrupt(pin)</code> converts a board pin number into the interrupt
                number/value required by <code>attachInterrupt()</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It helps you write safer and more portable code across boards.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Without this helper, code may work on one board and fail on another because interrupt numbers
                are not always the same as pin numbers.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">digitalPinToInterrupt() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>int irq = digitalPinToInterrupt(pin);</code>
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Then pass the mapped value into attachInterrupt():
                <code> attachInterrupt(irq, isr, mode);</code>
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This two-step approach makes it easier to validate mapping before attaching ISR.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How digitalPinToInterrupt() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read selected digital pin number.</li>
                <li>Lookup internal board mapping table.</li>
                <li>Return matching interrupt ID or NOT_AN_INTERRUPT if unsupported.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                The returned value is board-specific mapping output, not just a copy of your pin number.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Pin Mapping Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Different boards can map pins to interrupts differently. Mapping helper keeps your code aligned
                with board definitions.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This avoids fragile hardcoded interrupt numbers.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of it as a translator between "physical pin label" and "interrupt controller channel".
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using with attachInterrupt()</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Always call digitalPinToInterrupt(pin) first and use its return value in attachInterrupt().
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If result is NOT_AN_INTERRUPT, do not attach; handle gracefully with fallback logic.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Good fallback examples: print clear error, blink warning LED, or switch to polling mode.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Supported Pins Note</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Not every pin supports external interrupts on every board/configuration.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Always check board docs and runtime mapping result before attach.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Some pins may be restricted by boot mode, special functions, or board routing.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use digitalPinToInterrupt()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Whenever attachInterrupt() is used in production-friendly code.</li>
                <li>When writing code intended for board portability.</li>
                <li>When validating interrupt-capable pin selection at runtime.</li>
                <li>When you want beginner-safe interrupt setup with explicit checks.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life use: classroom examples that run on different ESP32 variants without manual remap edits.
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
                This example maps button pin to interrupt ID, validates support, then attaches ISR safely.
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
            <li>Map BUTTON_PIN to interrupt ID using digitalPinToInterrupt().</li>
            <li>Check for NOT_AN_INTERRUPT and stop safely if unsupported.</li>
            <li>Attach ISR callback only when mapping is valid.</li>
            <li>ISR increments pulse counter on FALLING edge events.</li>
            <li>loop() snapshots shared counter and updates LED/Serial output.</li>
            <li>
              Validation step prevents silent failure where attachInterrupt() appears configured but never fires.
            </li>
            <li>
              Snapshot logic keeps output consistent even when ISR updates happen asynchronously.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Pin number is translated to board interrupt mapping.</li>
            <li>Interrupt attach happens only if mapping is valid.</li>
            <li>Hardware edge event triggers ISR and updates shared counter.</li>
            <li>Main loop copies counter safely and drives output logic.</li>
            <li>Serial output confirms mapped pin behavior and count updates.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal flow: pin chosen -&gt; mapping lookup -&gt; validation -&gt; ISR attachment -&gt; edge event callback
            -&gt; safe loop-side snapshot and processing.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with digitalPinToInterrupt()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Skipping mapping helper and hardcoding interrupt IDs directly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring NOT_AN_INTERRUPT return and attaching anyway.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming all pins support external interrupts equally.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Choosing wrong trigger mode for selected wiring setup.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not using volatile/safe snapshot for ISR-shared variables.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for digitalPinToInterrupt()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always map pin using digitalPinToInterrupt() before attachInterrupt().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Check for NOT_AN_INTERRUPT and handle unsupported pins clearly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep ISR minimal and move heavy work into loop().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use volatile variables and critical-section snapshots.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document chosen interrupt pin and trigger mode for maintainability.</span>
            </li>
          </ul>
        </section>

        {usingDigitalPinToInterruptExternalInterruptsLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and step through pin mapping, validation checks, and
                  interrupt-driven pulse counting.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingDigitalPinToInterruptExternalInterruptsLesson.simulatorExampleId}`}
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

