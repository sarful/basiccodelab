import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingToneAdvancedIoLesson } from "@/content/lessons";

const codeExample = `const int BUZZER_PIN = 15;
const int BUTTON_PIN = 0;
bool playTone = false;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  int buttonState = digitalRead(BUTTON_PIN);

  if (buttonState == LOW) {
    playTone = true;
    tone(BUZZER_PIN, 1200, 300);
    Serial.println("Tone started: 1200 Hz for 300 ms");
    delay(220); // simple debounce
  }

  if (playTone) {
    playTone = false;
  }

  delay(40);
}`;

export default function UsingToneAdvancedIoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Advanced I/O"
          title={usingToneAdvancedIoLesson.title}
          subtitle={usingToneAdvancedIoLesson.subtitle}
          lessonNumber={usingToneAdvancedIoLesson.lessonNumber}
          totalLessons={97}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand exactly what tone() generates on a hardware pin and why a buzzer can play it.",
            "Learn both tone() syntaxes and when to use frequency-only vs frequency+duration.",
            "Understand the frequency (Hz) concept using simple real examples.",
            "Compare tone() and analogWrite() so you choose the correct function in projects.",
            "Read button-triggered tone code confidently, including debounce and serial debug lines.",
            "Avoid common tone() mistakes and apply safe best practices for stable sound behavior."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is tone()</h3>
              <p className="mt-2">
                <code>tone()</code> is used to generate a square-wave signal on a digital pin. A passive
                buzzer converts this fast ON/OFF signal into audible sound.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In beginner terms: tone() is your "make sound" command for buzzer-style output.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It does not generate music logic by itself. You choose one frequency (or many over time) to
                create beeps or simple notes.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">tone() Syntax</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>tone(pin, frequency);</code> starts tone and continues until stopped.
                </li>
                <li>
                  <code>tone(pin, frequency, duration);</code> starts tone and auto-stops after duration.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>pin</code> is buzzer output pin, <code>frequency</code> is in Hz, and
                <code> duration</code> is in milliseconds.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example: <code>tone(15, 1200, 300)</code> means pin 15 plays 1200 Hz for 0.3 second.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How tone() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Your code calls <code>tone()</code> with pin and frequency settings.</li>
                <li>The board starts toggling that pin HIGH/LOW at a fixed speed.</li>
                <li>This periodic toggle is a square wave.</li>
                <li>The buzzer converts that square wave into audible vibration/sound.</li>
                <li>If duration is provided, the board schedules an automatic stop.</li>
                <li>If duration is not provided, sound continues until you stop it or change it.</li>
              </ol>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Frequency Concept (Hz)</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Frequency means cycles per second. 1000 Hz means 1000 complete ON/OFF cycles every second.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>Lower frequency -&gt; lower pitch sound.</li>
                <li>Higher frequency -&gt; higher pitch sound.</li>
                <li>Typical beginner testing zone: 500 Hz to 3000 Hz.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life example: confirmation beep can use around 1000-1500 Hz; warning tone can be higher
                and shorter.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">tone() with Duration</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Duration lets you create short beeps without writing extra stop logic each time.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is useful for notification sounds where you want a controlled short pulse.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If you need continuous alarm behavior, you usually use frequency-only tone and stop it with
                <code> noTone()</code> when needed.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">tone() vs analogWrite() (Comparison)</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>tone()</code>: audio-focused square-wave output, usually for passive buzzer sound.
                </li>
                <li>
                  <code>analogWrite()</code>: PWM duty-cycle control, usually for LED brightness and motor
                  style control.
                </li>
                <li>
                  <code>tone()</code> expresses pitch with frequency; <code>analogWrite()</code> expresses
                  power ratio with duty cycle.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Quick rule: if goal is beep sound -&gt; use tone(). If goal is brightness/speed level -&gt; use
                analogWrite().
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use tone()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Button press feedback beep in user interface projects.</li>
                <li>Alarm or warning notification in safety/status flows.</li>
                <li>Simple melody experiments for beginner embedded learning.</li>
                <li>State change alert when LED-only feedback is not enough.</li>
              </ul>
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
                This example reads a push button and plays a short 1200 Hz tone when pressed.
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
            <li>
              <code>const int BUZZER_PIN = 15;</code> sets the buzzer output pin in one place for easy
              maintenance.
            </li>
            <li>
              <code>const int BUTTON_PIN = 0;</code> defines the button input pin and keeps pin numbers
              readable.
            </li>
            <li>
              <code>bool playTone = false;</code> is a state flag used for beginner-friendly flow clarity.
            </li>
            <li>
              In <code>setup()</code>, <code>pinMode(BUTTON_PIN, INPUT_PULLUP)</code> enables internal pull-up,
              so the pin reads HIGH normally and LOW when pressed.
            </li>
            <li>
              <code>Serial.begin(115200)</code> starts serial logging so you can verify runtime behavior.
            </li>
            <li>
              In <code>loop()</code>, <code>digitalRead()</code> samples the button state every cycle.
            </li>
            <li>
              If button state is LOW (pressed), code sets <code>playTone = true</code> and triggers tone at
              1200 Hz for 300 ms.
            </li>
            <li>
              Serial message prints each trigger event, useful for debugging repeated presses.
            </li>
            <li>
              <code>delay(220)</code> acts as simple debounce, reducing multi-trigger noise from one press.
            </li>
            <li>
              The next <code>if (playTone)</code> block resets the state to false so logic stays clean for the
              next cycle.
            </li>
            <li>
              Final <code>delay(40)</code> keeps loop timing stable and avoids overly aggressive pin polling.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU enters <code>loop()</code> repeatedly (infinite Arduino runtime cycle).</li>
            <li>Digital input circuitry reads button pin level.</li>
            <li>Condition check compares value against LOW press state.</li>
            <li>If true, tone engine receives command with pin/frequency/duration.</li>
            <li>Timer-based pin toggling starts at requested frequency.</li>
            <li>Buzzer receives square wave and produces audible tone.</li>
            <li>Duration timer expires and output stops automatically.</li>
            <li>Serial subsystem prints debug line so student can verify event order.</li>
            <li>Loop waits short debounce/poll delay and repeats for new input.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Real-life flow example: user presses confirmation button -&gt; board emits short beep -&gt; user hears
            feedback -&gt; loop immediately returns to waiting state.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with tone()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using active buzzer assumptions with passive buzzer wiring (or vice versa).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing frequency values with PWM brightness values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>No debounce logic, causing multiple accidental tone triggers from one press.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Choosing extreme frequency values that are inaudible or unclear on small buzzers.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring board-specific behavior and not testing with Serial debug output.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for tone()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Start with safe test frequencies such as 800, 1000, or 1200 Hz.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use duration for short beep UX so sound stops predictably.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Apply debounce when using button-triggered tone logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial prints while tuning timing and trigger behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep tone logic modular so you can later extend to melody patterns safely.</span>
            </li>
          </ul>
        </section>

        {usingToneAdvancedIoLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and test how changing frequency and duration affects buzzer
                  behavior.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingToneAdvancedIoLesson.simulatorExampleId}`}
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

