import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingNotEqualToOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int buttonState = HIGH;
int lastButtonState = HIGH;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(0, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(0);

  if (buttonState != lastButtonState) {
    digitalWrite(LED_PIN, !digitalRead(LED_PIN));
    Serial.println("Button state changed");
    lastButtonState = buttonState;
  }

  delay(50);
}`;

export default function UsingNotEqualToOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingNotEqualToOperatorLesson.title}
          subtitle={usingNotEqualToOperatorLesson.subtitle}
          lessonNumber={usingNotEqualToOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the not-equal operator (!=) checks.",
            "Use != to detect value or state changes.",
            "Compare != with == and select the right condition.",
            "Use != safely in if conditions for input handling.",
            "Understand change-detection flow using current and previous state.",
            "Avoid common mistakes when comparing values."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Not Equal To Operator (!=)
              </h3>
              <p className="mt-2">
                The <code>!=</code> operator checks whether two values are different.
              </p>
              <p className="mt-2">
                It returns true only when the left value and right value are not the same.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Not Equal To Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (valueA != valueB) {
  // runs when values are different
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How != Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read both values to compare.</li>
                <li>Check if they are exactly the same.</li>
                <li>If same, result is false.</li>
                <li>If different, result is true.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Comparing Variables and Values</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>buttonState != lastButtonState</code> to detect input change.</li>
                <li><code>sensorValue != previousValue</code> to log updates only when needed.</li>
                <li><code>mode != expectedMode</code> to run correction logic.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">!= vs == (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>==</code> is true when two values are equal.</li>
                <li><code>!=</code> is true when two values are different.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 pr-3 font-semibold">Value A=1, B=1</th>
                      <th className="py-2 font-semibold">Value A=1, B=0</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>A == B</code></td>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2">false</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>A != B</code></td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">true</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using != in Conditions</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use <code>!=</code> when you want code to run on change or mismatch instead of exact
                match.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real embedded examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>if (buttonState != lastButtonState)</code>: detect press/release events.</li>
                  <li><code>if (sensorMode != expectedMode)</code>: reconfigure subsystem.</li>
                  <li><code>if (newValue != oldValue)</code>: send Serial log only on change.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use !=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Input state change detection.</li>
                <li>Mismatch checks in validation logic.</li>
                <li>Avoiding repeated actions when value has not changed.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Change Detection Table</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is the core idea behind many button and event-driven programs.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">buttonState</th>
                      <th className="py-2 pr-3 font-semibold">lastButtonState</th>
                      <th className="py-2 pr-3 font-semibold">buttonState != lastButtonState</th>
                      <th className="py-2 font-semibold">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">HIGH</td>
                      <td className="py-2 pr-3">HIGH</td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">No change action</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">LOW</td>
                      <td className="py-2 pr-3">HIGH</td>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2">Change detected</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">LOW</td>
                      <td className="py-2 pr-3">LOW</td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">No change action</td>
                    </tr>
                  </tbody>
                </table>
              </div>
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
                This sketch toggles LED only when button state changes.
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
              <code>buttonState</code> stores the current reading from <code>digitalRead(0)</code>.
            </li>
            <li>
              <code>lastButtonState</code> stores the previous loop reading for comparison.
            </li>
            <li>
              <code>if (buttonState != lastButtonState)</code> checks whether state changed.
            </li>
            <li>
              On change, LED toggles and Serial prints a change message.
            </li>
            <li>
              <code>lastButtonState = buttonState</code> updates memory so next loop compares correctly.
            </li>
            <li>
              <code>delay(50)</code> helps reduce repeated rapid triggers from button bounce.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A security system sends an alert only when door state changes. If door stays closed,
              no alert is sent. That is exactly a <code>currentState != previousState</code> pattern.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU evaluates both operands in the comparison.</li>
            <li>Comparator checks value mismatch.</li>
            <li>Boolean result selects if-branch or skip path.</li>
            <li>If branch executes side effects: LED toggle and Serial output.</li>
            <li>State memory is updated after handling change.</li>
            <li>Loop repeats and waits for next mismatch event.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with !=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>=</code> assignment instead of <code>!=</code> comparison.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to update previous state variable after change.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring switch bounce and reading noisy rapid transitions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing values with incompatible meaning (for example raw ADC vs mapped percent).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for !=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>currentState</code> and <code>lastState</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Update previous state right after processing change logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use short debounce delay or proper debounce logic for buttons.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log both current and previous values when debugging change detection.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep update order correct: compare first, then copy current into previous.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Print both <code>buttonState</code> and <code>lastButtonState</code> every loop.</li>
            <li>Toggle LED only when release is detected (LOW to HIGH transition).</li>
            <li>Increase <code>delay(50)</code> to 100 and compare behavior.</li>
            <li>Add a counter that increments only when state changes.</li>
          </ol>
        </section>

        {usingNotEqualToOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and test state-change detection behavior using <code>!=</code>.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingNotEqualToOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-less-than-or-equal-operator"
          nextHref="/lessons/operators/using-compound-addition-operator"
        />
      </div>
    </main>
  );
}
