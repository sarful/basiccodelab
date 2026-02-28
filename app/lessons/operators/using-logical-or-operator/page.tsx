import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { usingLogicalOrOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
const int BUTTON_PIN = 0;
const int TEMP_THRESHOLD = 30;

bool manualOverride = false;
int buttonState = HIGH;
int temperatureC = 28;
bool buttonPressed = false;
bool isHot = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(BUTTON_PIN);
  buttonPressed = (buttonState == LOW);
  isHot = (temperatureC >= TEMP_THRESHOLD);

  if (manualOverride || buttonPressed || isHot) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("LED ON: at least one condition is true");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("LED OFF: all conditions are false");
  }

  delay(300);
}`;

export default function UsingLogicalOrOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingLogicalOrOperatorLesson.title}
          subtitle={usingLogicalOrOperatorLesson.subtitle}
          lessonNumber={usingLogicalOrOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what logical OR (||) does.",
            "Use || to combine multiple conditions in if statements.",
            "Read the truth table for || and apply it in Arduino logic.",
            "Understand || vs | and when each is correct.",
            "Avoid common mistakes with OR-based decisions."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Logical OR Operator (||)
              </h3>
              <p className="mt-2">
                The <code>||</code> operator combines conditions and returns <code>true</code> if at
                least one condition is true.
              </p>
              <p className="mt-2">
                It returns <code>false</code> only when every condition is false.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Logical OR Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (conditionA || conditionB) {
  // runs if any one condition is true
}

if (a || b || c) {
  // runs if at least one condition is true
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How || Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate first condition.</li>
                <li>If first is true, result is already true.</li>
                <li>If first is false, evaluate the next condition.</li>
                <li>Continue until one condition is true or all are checked.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                This also uses short-circuit behavior. Once result is true, later checks may be skipped.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Truth Table for ||</h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">A</th>
                      <th className="py-2 pr-3 font-semibold">B</th>
                      <th className="py-2 font-semibold">A || B</th>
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
                      <td className="py-2">true</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">true</td>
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
              <h3 className="text-lg font-semibold text-text">Using || with Conditions</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                OR is useful when any one condition is enough to trigger an action. For example, alarm ON
                when smoke detected OR manual emergency switch pressed.
              </p>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">|| vs | (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>||</code> is logical OR for boolean conditions.</li>
                <li><code>|</code> is bitwise OR for bit-level operations.</li>
                <li>Use <code>||</code> in decision making with <code>if</code>.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`if (isHot || buttonPressed) { ... }  // logical
int flags = value | 0x04;              // bitwise`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use ||</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>When any one event should trigger output.</li>
                <li>For backup/fallback conditions.</li>
                <li>For manual override OR automatic trigger designs.</li>
                <li>For safety alerts from multiple sources.</li>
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
                LED turns ON when manual override OR button press OR high temperature is detected.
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
            <li>Read button and convert it to boolean <code>buttonPressed</code>.</li>
            <li>Check temperature threshold and store result in <code>isHot</code>.</li>
            <li>
              Use <code>manualOverride || buttonPressed || isHot</code> to combine three possible ON
              triggers.
            </li>
            <li>If any trigger is true, LED turns ON and Serial prints ON reason.</li>
            <li>If all are false, else branch turns LED OFF.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU evaluates first boolean condition.</li>
            <li>If first is true, full OR expression becomes true immediately.</li>
            <li>Otherwise CPU checks next condition(s).</li>
            <li>Branch is selected from final OR result.</li>
            <li>Output and logs are updated based on selected branch.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with ||
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>|</code> instead of <code>||</code> in conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming all conditions must be true (that is AND behavior, not OR).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting parentheses in mixed && and || expressions.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for ||
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear boolean names like <code>isHot</code>, <code>buttonPressed</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Put most likely true checks first for short-circuit efficiency.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use parentheses for mixed logic to avoid ambiguity.</span>
            </li>
          </ul>
        </section>

        <LessonNavFooter
          prevHref="/lessons/operators/using-logical-not-operator"
          nextHref="/lessons/operators/using-equal-to-operator"
        />
      </div>
    </main>
  );
}
