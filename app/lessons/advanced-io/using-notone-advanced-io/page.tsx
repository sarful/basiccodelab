import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingNoToneAdvancedIoLesson } from "@/content/lessons";

const codeExample = `const int BUZZER_PIN = 15;
const int BUTTON_PIN = 0;
bool alarmEnabled = false;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  int buttonState = digitalRead(BUTTON_PIN);

  if (buttonState == LOW) {
    alarmEnabled = !alarmEnabled;
    delay(200); // simple debounce
  }

  if (alarmEnabled) {
    tone(BUZZER_PIN, 1200);
  } else {
    noTone(BUZZER_PIN);
  }

  Serial.print("alarmEnabled: ");
  Serial.println(alarmEnabled ? "true" : "false");
  delay(60);
}`;

export default function UsingNoToneAdvancedIoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Advanced I/O"
          title={usingNoToneAdvancedIoLesson.title}
          subtitle={usingNoToneAdvancedIoLesson.subtitle}
          lessonNumber={usingNoToneAdvancedIoLesson.lessonNumber}
          totalLessons={96}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what noTone() does and how it stops active tone output.",
            "Learn noTone() syntax and how it pairs with tone().",
            "Control buzzer state cleanly with boolean logic and button input.",
            "Understand when to stop sound explicitly instead of leaving output running.",
            "Avoid common noTone() mistakes in advanced I/O workflows.",
            "Build reliable sound ON/OFF state-machine logic for responsive user feedback."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is noTone()</h3>
              <p className="mt-2">
                <code>noTone()</code> stops tone generation on a pin that was previously started using
                <code> tone()</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It is the explicit OFF command for software tone output.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of <code>tone()</code> as buzzer ON and <code>noTone()</code> as buzzer OFF in logic
                terms. You should always design both paths together.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">noTone() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>noTone(pin);</code>
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use the same pin you used for <code>tone(pin, frequency)</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If pin mismatch happens, sound may continue unexpectedly because you stopped the wrong output.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How noTone() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Program checks the target tone output pin state.</li>
                <li>Internal tone generator/timer output is stopped for that pin.</li>
                <li>Pin no longer produces periodic square-wave audio signal.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                noTone() affects future output immediately in normal control flow, so it is useful for fast
                alarm cancel and user-driven mute behavior.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">tone() vs noTone() (Comparison)</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>tone()</code>: starts sound output at a given frequency.
                </li>
                <li>
                  <code>noTone()</code>: stops sound output on that pin.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                They are typically used as ON/OFF pair for buzzer control.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use clear boolean state like <code>alarmEnabled</code> to avoid conflicting tone calls.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Stopping Sound Output</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If you start tone output but never call noTone(), buzzer can continue sounding unexpectedly.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Explicit stop control is important in alarms, notifications, and user-feedback systems.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-world UX rule: audio should always have a predictable stop condition.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use noTone()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Stopping alarm buzzer after condition clears.</li>
                <li>Ending button-triggered tone feedback.</li>
                <li>Switching between silent and audible system states.</li>
                <li>Preventing continuous unwanted sound in loop-based logic.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Common use case: user presses button to acknowledge alarm, and system immediately calls noTone().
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
                This example toggles alarm state from a button and uses noTone() to stop buzzer output.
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
            <li>Button press toggles <code>alarmEnabled</code> boolean state.</li>
            <li>When true, <code>tone(BUZZER_PIN, 1200)</code> starts buzzer sound.</li>
            <li>When false, <code>noTone(BUZZER_PIN)</code> stops the buzzer.</li>
            <li>Serial monitor prints current alarm state each cycle.</li>
            <li>Small loop delay keeps behavior stable and readable.</li>
            <li>
              Debounce delay avoids rapid multi-toggle from one press, reducing accidental sound glitches.
            </li>
            <li>
              State-driven ON/OFF control keeps code simple, testable, and beginner-friendly.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Button input updates the alarm state toggle.</li>
            <li>Program branches into tone ON or OFF path.</li>
            <li>noTone() disables active tone-generation on target pin.</li>
            <li>Buzzer output transitions to silence immediately.</li>
            <li>Loop repeats and continues responding to user input.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal flow: input changes state -&gt; state selects tone/noTone branch -&gt; hardware output updates -&gt;
            serial confirms runtime state.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with noTone()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Calling noTone() on the wrong pin while tone is running on another pin.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to call noTone(), causing buzzer to continue sounding.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>No debounce handling on button input, causing rapid false toggles.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing tone control logic with blocking delays that reduce responsiveness.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming tone stops automatically without explicit OFF logic.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for noTone()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear state variables for sound ON/OFF control.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always pair tone() start paths with explicit noTone() stop paths.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use same buzzer pin consistently for tone/noTone calls.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Debounce user inputs when toggling sound behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial debug logs while tuning alarm and buzzer logic.</span>
            </li>
          </ul>
        </section>

        {usingNoToneAdvancedIoLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe tone()/noTone() transitions with button-toggled
                  alarm state behavior.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingNoToneAdvancedIoLesson.simulatorExampleId}`}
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

