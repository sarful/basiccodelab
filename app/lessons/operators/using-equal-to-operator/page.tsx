import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingEqualToOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
const int BUTTON_PIN = 0;

int buttonState = HIGH;
int previousState = HIGH;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(BUTTON_PIN);

  if (buttonState == LOW) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Button pressed -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Button released -> LED OFF");
  }

  if (buttonState == previousState) {
    Serial.println("State unchanged");
  } else {
    Serial.println("State changed");
  }

  previousState = buttonState;
  delay(250);
}`;

export default function UsingEqualToOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingEqualToOperatorLesson.title}
          subtitle={usingEqualToOperatorLesson.subtitle}
          lessonNumber={usingEqualToOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the equal-to operator (==) does.",
            "Use == to compare variables and fixed values.",
            "Understand == vs = and why they are different.",
            "Use == safely inside if/else conditions.",
            "Understand comparison result flow inside CPU decisions.",
            "Avoid common beginner mistakes when comparing values."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is the Equal To Operator (==)</h3>
              <p className="mt-2">
                The <code>==</code> operator compares two values and checks if they are equal.
              </p>
              <p className="mt-2">
                If values are equal, result is <code>true</code>. If not equal, result is <code>false</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Equal To Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (valueA == valueB) {
  // equal
}

bool same = (sensor == 1023);`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How == Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate left-side expression value.</li>
                <li>Evaluate right-side expression value.</li>
                <li>Compare both values.</li>
                <li>Return boolean result (true/false).</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                That boolean result is then used by <code>if</code>/<code>else</code> to choose which
                code block runs.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Comparing Variables and Values</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>buttonState == LOW</code> checks pressed state for INPUT_PULLUP.</li>
                <li><code>temperature == 30</code> checks exact numeric match.</li>
                <li><code>current == previous</code> checks if two variables are equal.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">== vs = (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>==</code> compares values.</li>
                <li><code>=</code> assigns value to a variable.</li>
                <li>Using <code>=</code> instead of <code>==</code> inside conditions is a common bug.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`if (a == 10) { ... } // compare
a = 10;              // assign`}</code>
              </pre>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-error/20 bg-bg p-3 text-xs text-text">
                <code>{`if (a = 10) { ... } // wrong in comparisons
// assigns 10 first, then condition often becomes true`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using == in Conditions</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In Arduino, <code>==</code> is frequently used in <code>if</code> statements to decide
                output behavior based on button input, sensor values, or state variables.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>if (buttonState == LOW)</code> for INPUT_PULLUP button press checks.</li>
                  <li><code>if (mode == 2)</code> for menu/state-machine mode selection.</li>
                  <li><code>if (current == previous)</code> for no-change detection.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use ==</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Checking button states (HIGH/LOW).</li>
                <li>Checking mode values and state variables.</li>
                <li>Comparing counters with threshold values.</li>
                <li>Detecting state changes against previous values.</li>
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
                This example uses == to check button state and detect whether state changed.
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
            <li>Read the current button input into <code>buttonState</code>.</li>
            <li><code>buttonState == LOW</code> checks if button is pressed (active-low input).</li>
            <li>LED turns ON when equal condition is true; otherwise LED turns OFF.</li>
            <li><code>buttonState == previousState</code> checks whether state changed since last loop.</li>
            <li>Store current value into <code>previousState</code> for next comparison.</li>
            <li><code>delay(250)</code> slows the loop so state transitions are easier to observe.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of a password check: only when entered value == stored value does access continue.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU evaluates left and right operands.</li>
            <li>Comparator logic checks numeric equality.</li>
            <li>Boolean result is produced.</li>
            <li>Program flow follows if/else branch based on result.</li>
            <li>The loop repeats and re-runs comparison with updated input values.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with ==
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>=</code> instead of <code>==</code> in conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing wrong type/variable by mistake.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting active-low button logic with INPUT_PULLUP.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing floating values for exact equality where tolerance is needed.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for ==
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep condition expressions simple and readable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear variable names like <code>currentState</code> and <code>previousState</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial output to verify compare results while learning.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep one comparison per line when debugging complex conditions.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Print <code>buttonState</code> and confirm LOW/HIGH behavior with your button.</li>
            <li>Add an <code>int mode</code> variable and create <code>if (mode == 1)</code> logic.</li>
            <li>Detect and print only when state changed using == and != together.</li>
            <li>Intentionally write <code>if (mode = 1)</code> and observe why it is wrong, then fix it.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and observe == comparison results step by step.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingEqualToOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-logical-or-operator"
          nextHref="/lessons/operators/using-greater-than-operator"
        />
      </div>
    </main>
  );
}
