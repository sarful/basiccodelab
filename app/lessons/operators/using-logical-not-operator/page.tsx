import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingLogicalNotOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
const int BUTTON_PIN = 0;

bool systemEnabled = true;
int buttonState = HIGH;
bool buttonPressed = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(BUTTON_PIN);
  buttonPressed = (buttonState == LOW);

  if (!systemEnabled) {
    digitalWrite(LED_PIN, LOW);
    Serial.println("System disabled -> LED OFF");
  } else if (!buttonPressed) {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Button not pressed -> LED OFF");
  } else {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("System enabled and button pressed -> LED ON");
  }

  delay(300);
}`;

export default function UsingLogicalNotOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingLogicalNotOperatorLesson.title}
          subtitle={usingLogicalNotOperatorLesson.subtitle}
          lessonNumber={usingLogicalNotOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what logical NOT (!) does.",
            "Read truth table behavior for ! on true/false values.",
            "Use ! in if conditions for cleaner boolean checks.",
            "Understand ! vs != and when to use each.",
            "Understand active-low input logic with ! in Arduino buttons.",
            "Avoid common mistakes with negation in Arduino conditions."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Logical NOT Operator (!)
              </h3>
              <p className="mt-2">
                The <code>!</code> operator reverses a boolean value.
              </p>
              <p className="mt-2">
                If value is <code>true</code>, <code>!value</code> becomes <code>false</code>. If value
                is <code>false</code>, <code>!value</code> becomes <code>true</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Logical NOT Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`bool isRunning = true;
bool isStopped = !isRunning;

if (!buttonPressed) {
  // runs when buttonPressed is false
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How ! Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read the current boolean expression result.</li>
                <li>Flip that result to the opposite value.</li>
                <li>Use the flipped result in the surrounding condition.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Think of <code>!</code> as a logic inverter: ON becomes OFF, true becomes false.
                In embedded systems this is common with active-low signals.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Truth Table for !</h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[360px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">A</th>
                      <th className="py-2 font-semibold">!A</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">true</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2">false</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using ! with Conditions</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>!</code> is very useful when variable names are positive and readable. Example:
                <code> if (!systemEnabled)</code> is easier to understand than
                <code> if (systemEnabled == false)</code>.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[520px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Style</th>
                      <th className="py-2 font-semibold">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">Preferred</td>
                      <td className="py-2"><code>if (!isReady)</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Longer style</td>
                      <td className="py-2"><code>if (isReady == false)</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">! vs != (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>!</code> negates one boolean expression.</li>
                <li><code>!=</code> compares two values and checks if they are different.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Operator</th>
                      <th className="py-2 pr-3 font-semibold">Meaning</th>
                      <th className="py-2 font-semibold">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>!</code></td>
                      <td className="py-2 pr-3">Invert boolean result</td>
                      <td className="py-2"><code>!buttonPressed</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>!=</code></td>
                      <td className="py-2 pr-3">Not equal comparison</td>
                      <td className="py-2"><code>sensorValue != 0</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`if (!isReady) { ... }         // negation
if (sensorValue != 1023) { ... } // comparison`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Active-Low Button Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                With <code>INPUT_PULLUP</code>, button pin is usually HIGH when released and LOW when
                pressed. Many beginners create:
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`bool buttonPressed = (digitalRead(BUTTON_PIN) == LOW);
if (!buttonPressed) {
  // button is released
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use !</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>To express "not active", "not ready", or "not pressed" states.</li>
                <li>To simplify active-low input logic in Arduino.</li>
                <li>To make guard conditions in if/else blocks clearer.</li>
                <li>To reduce repeated comparisons with <code>== false</code>.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Real ESP32 Use Cases</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Stop motor when <code>!isSafe</code>.</li>
                <li>Do not send WiFi data when <code>!isConnected</code>.</li>
                <li>Turn alarm ON when <code>!doorClosed</code>.</li>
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
                This example uses <code>!</code> to handle disabled system and not-pressed button states.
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
              <code>buttonState = digitalRead(BUTTON_PIN)</code> reads raw input from the button pin.
            </li>
            <li>
              <code>buttonPressed = (buttonState == LOW)</code> converts active-low electrical signal
              into clear boolean meaning.
            </li>
            <li>
              <code>if (!systemEnabled)</code> runs first and blocks output if system is disabled.
            </li>
            <li>
              <code>else if (!buttonPressed)</code> checks the inverse of pressed state, meaning button is
              released.
            </li>
            <li>
              Final <code>else</code> runs only when system is enabled and button is pressed, then LED
              turns ON.
            </li>
            <li>
              Serial lines provide explicit reason messages to make condition debugging easier.
            </li>
            <li>
              <code>delay(300)</code> makes transitions readable in Serial Monitor and visible on LED.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of a machine guard: if guard is NOT locked (<code>!guardLocked</code>), machine must
              stay OFF. This mirrors safety-first logic in industrial control.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Expression result is evaluated to true/false.</li>
            <li>NOT operation flips that result in CPU boolean logic.</li>
            <li>Flipped value is fed into branch decision logic.</li>
            <li>Program enters matching if/else branch.</li>
            <li>Output state and Serial messages are updated from that branch.</li>
            <li>Loop repeats and the condition is evaluated again with fresh input.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with !
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>!</code> with <code>!=</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Applying <code>!</code> to wrong part of expression due to missing parentheses.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting that INPUT_PULLUP buttons are usually active-low.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Negating complex expressions without parentheses, causing unexpected logic.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for !
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer readable booleans like <code>isReady</code>, then negate with <code>!</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use parentheses when negating combined conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial logs to verify inverted logic during debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer descriptive variable names so negation reads naturally.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>For grouped conditions, write <code>!(A && B)</code> with clear parentheses.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Add <code>bool isSafe = true;</code> and stop LED when <code>!isSafe</code>.</li>
            <li>
              Replace one condition written as <code>== false</code> with a cleaner <code>!</code>{" "}
              version.
            </li>
            <li>Test button released/pressed and confirm Serial messages match logic.</li>
            <li>
              Try a grouped expression like <code>!(systemEnabled && buttonPressed)</code> and compare
              behavior.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and test how NOT logic changes LED behavior.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingLogicalNotOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-logical-and-operator"
          nextHref="/lessons/operators/using-logical-or-operator"
        />
      </div>
    </main>
  );
}
