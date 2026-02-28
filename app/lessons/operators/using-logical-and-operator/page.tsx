import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingLogicalAndOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
const int BUTTON_PIN = 0;
const int TEMP_THRESHOLD = 30;

bool systemEnabled = true;
int buttonState = HIGH;
int temperatureC = 32;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(BUTTON_PIN);
  bool buttonPressed = (buttonState == LOW);
  bool isHot = (temperatureC >= TEMP_THRESHOLD);

  if (systemEnabled && buttonPressed && isHot) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("LED ON: all conditions are true");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("LED OFF: at least one condition is false");
  }

  delay(300);
}`;

export default function UsingLogicalAndOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingLogicalAndOperatorLesson.title}
          subtitle={usingLogicalAndOperatorLesson.subtitle}
          lessonNumber={usingLogicalAndOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the logical AND operator (&&) does.",
            "Read the truth table for && and apply it in decisions.",
            "Use && to combine multiple conditions in if statements.",
            "Understand the difference between && and &.",
            "Understand short-circuit behavior and write safer condition checks.",
            "Avoid common mistakes when writing multi-condition logic."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Logical AND Operator (&&)
              </h3>
              <p className="mt-2">
                The <code>&&</code> operator joins multiple true/false conditions into one result.
              </p>
              <p className="mt-2">
                The final result is <code>true</code> only if every condition is true.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Logical AND Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (conditionA && conditionB) {
  // runs only when both are true
}

if (a && b && c) {
  // runs only when all are true
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How && Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate the first condition.</li>
                <li>If the first one is false, result is already false.</li>
                <li>If the first one is true, evaluate the next condition.</li>
                <li>Continue until all conditions are checked.</li>
                <li>Return true only if all conditions are true.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                This behavior is called <strong>short-circuit evaluation</strong>. It helps performance
                and prevents some errors because unnecessary checks are skipped.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Truth Table for &&</h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">A</th>
                      <th className="py-2 pr-3 font-semibold">B</th>
                      <th className="py-2 font-semibold">A && B</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">false</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2">false</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">false</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2">true</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using && with Conditions</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In embedded systems, you often need multiple safety checks before taking an action.
                For example, turn on a motor only when power is enabled and the safety switch is active.
              </p>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">&& vs & (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  <code>&&</code> is logical AND for boolean conditions.
                </li>
                <li>
                  <code>&</code> is bitwise AND for binary bit operations.
                </li>
                <li>
                  Use <code>&&</code> in <code>if</code> conditions.
                </li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[520px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Operator</th>
                      <th className="py-2 pr-3 font-semibold">Use Case</th>
                      <th className="py-2 font-semibold">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>&amp;&amp;</code></td>
                      <td className="py-2 pr-3">Logical condition check</td>
                      <td className="py-2"><code>if (isReady &amp;&amp; isSafe)</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>&amp;</code></td>
                      <td className="py-2 pr-3">Bit-level operation</td>
                      <td className="py-2"><code>mask = value &amp; 0x0F</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`if (isEnabled && isSafe) { ... }   // logical check
int mask = value & 0x0F;              // bit mask operation`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Short-Circuit Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If the first condition is false, Arduino does not evaluate the next condition.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`if (sensorReady && sensorValue > 1000) {
  // second check runs only when sensorReady is true
}`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/75">
                This is useful when second checks depend on first checks being valid.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use &&</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>When all required checks must pass before action.</li>
                <li>For button + sensor combined conditions.</li>
                <li>For safety checks before turning outputs ON.</li>
                <li>For validating multiple input ranges together.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real ESP32 Scenarios</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Turn fan ON only if temperature is high AND manual enable switch is ON.</li>
                <li>Open relay only if authentication is valid AND door sensor is closed.</li>
                <li>Start pump only if tank level is low AND dry-run protection is safe.</li>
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
                This sketch turns LED ON only when system is enabled, button is pressed, and
                temperature is above threshold.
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
              <code>buttonState = digitalRead(BUTTON_PIN)</code> reads push-button signal from GPIO.
            </li>
            <li>
              <code>buttonPressed = (buttonState == LOW)</code> converts active-low input into easier
              boolean meaning.
            </li>
            <li>
              <code>isHot = (temperatureC &gt;= TEMP_THRESHOLD)</code> checks if temperature is above
              required level.
            </li>
            <li>
              The <code>if</code> condition combines <code>systemEnabled</code>,{" "}
              <code>buttonPressed</code>, and <code>isHot</code> with <code>&&</code>.
            </li>
            <li>
              If all checks are true, LED turns ON and Serial prints:{" "}
              <code>all conditions are true</code>.
            </li>
            <li>
              If any one check is false, <code>else</code> block runs and LED turns OFF.
            </li>
            <li>
              <code>delay(300)</code> slows the loop so state changes are easier to observe in Serial
              Monitor.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of entering a lab room: door opens only when card is valid AND PIN is correct AND
              safety mode is enabled. If one condition fails, access is denied.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Each condition is evaluated as true or false.</li>
            <li>
              CPU combines condition results with logical AND rules.
            </li>
            <li>
              If any condition is false, final expression becomes false.
            </li>
            <li>
              Because of short-circuit behavior, later checks may be skipped once result is already
              false.
            </li>
            <li>
              Program jumps to <code>if</code> body or <code>else</code> body based on final result.
            </li>
            <li>Digital output and Serial feedback run from the chosen branch.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with &&
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using single <code>&</code> instead of logical <code>&&</code> in conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting parentheses in complex boolean expressions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing active-low button logic with HIGH/LOW assumptions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming one true condition is enough for && (it is not).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>
                Writing unclear long lines instead of splitting into named booleans like{" "}
                <code>isHot</code> and <code>buttonPressed</code>.
              </span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for &&
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear boolean variable names like <code>isHot</code> and <code>buttonPressed</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Break long conditions into smaller boolean variables for readability.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>INPUT_PULLUP</code> carefully and remember LOW can mean pressed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print condition values in Serial while debugging multi-condition logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>
                Put cheaper/simple checks first and expensive checks later to benefit from short-circuit
                behavior.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use comments for important safety conditions in critical hardware control blocks.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Add a new variable <code>bool withinWorkHours</code> and require it in the same{" "}
              <code>if</code> condition.
            </li>
            <li>
              Print each boolean value (<code>systemEnabled</code>, <code>buttonPressed</code>,{" "}
              <code>isHot</code>) before the main <code>if</code>.
            </li>
            <li>
              Temporarily set one condition to false and confirm LED remains OFF.
            </li>
            <li>
              Replace one <code>&&</code> with <code>||</code> and observe how logic behavior changes.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and test how each boolean condition changes LED behavior.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingLogicalAndOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-remainder-operator"
          nextHref="/lessons/operators/using-logical-not-operator"
        />
      </div>
    </main>
  );
}
