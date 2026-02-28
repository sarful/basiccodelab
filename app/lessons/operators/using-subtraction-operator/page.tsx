import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingSubtractionOperatorLesson } from "@/content/lessons";

const codeExample = `int ledPin = 2;
int baseDelay = 700;
int reduction = 200;
int blinkDelay = 0;
long totalBudgetMs = 5000;
float targetVoltage = 3.3;
float dropVoltage = 0.4;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  blinkDelay = baseDelay - reduction;
  float remainingVoltage = targetVoltage - dropVoltage;

  digitalWrite(ledPin, HIGH);
  delay(blinkDelay);
  digitalWrite(ledPin, LOW);
  delay(blinkDelay);

  totalBudgetMs -= blinkDelay;

  Serial.print("blinkDelay = ");
  Serial.println(blinkDelay);
  Serial.print("remainingVoltage = ");
  Serial.println(remainingVoltage);
  Serial.print("totalBudgetMs = ");
  Serial.println(totalBudgetMs);
}`;

export default function UsingSubtractionOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingSubtractionOperatorLesson.title}
          subtitle={usingSubtractionOperatorLesson.subtitle}
          lessonNumber={usingSubtractionOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the subtraction operator (-) does.",
            "Use - with variables, constants, and expressions.",
            "Apply subtraction with int, long, and float values.",
            "Understand - vs -= and when to use each.",
            "Avoid underflow, overflow, and common subtraction mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Subtraction Operator (-)
              </h3>
              <p className="mt-2">
                The <code>-</code> operator subtracts the right value from the left value.
              </p>
              <p className="mt-2">
                Arduino code uses subtraction for countdowns, offsets, thresholds, and remaining time.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Subtraction Operator Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = valueA - valueB;
remaining = total - used;
delta = current - previous;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How - Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read left operand value.</li>
                <li>Read right operand value.</li>
                <li>Compute left minus right.</li>
                <li>Store or use the result in the current statement.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Result type depends on operands. For example, <code>float - int</code> gives a float
                result.
              </p>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">Subtracting Variables and Constants</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                You can subtract variable - variable, variable - constant, or constant - variable.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`int total = 1000;
int used = 250;
int remaining = total - used;`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">- with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>int - int</code> returns int.</li>
                <li><code>long - int</code> usually returns long.</li>
                <li><code>float - int</code> returns float.</li>
                <li>Large negative or positive results can overflow if type is too small.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 pr-3 font-semibold">Output Type</th>
                      <th className="py-2 font-semibold">Example Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>int - int</code></td>
                      <td className="py-2 pr-3">int</td>
                      <td className="py-2"><code>700 - 200 = 500</code></td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>long - int</code></td>
                      <td className="py-2 pr-3">long</td>
                      <td className="py-2"><code>5000L - 500 = 4500</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>float - float</code></td>
                      <td className="py-2 pr-3">float</td>
                      <td className="py-2"><code>3.3 - 0.4 = 2.9</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">- vs -= (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>a = a - b;</code> and <code>a -= b;</code> do the same update.</li>
                <li><code>-=</code> is shorter for repeated subtraction in loops.</li>
                <li>Use <code>-</code> for new expressions, <code>-=</code> for in-place updates.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use -</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Countdown timers and remaining budget calculations</li>
                <li>Threshold checks (<code>current - baseline</code>)</li>
                <li>Offset correction for sensor values</li>
                <li>Delta calculations between two readings</li>
              </ul>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">Underflow and Wrap-Around</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                With unsigned values, subtracting a larger number from a smaller one can wrap to a very
                large positive value.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-error/20 bg-bg p-3 text-xs text-text">
                <code>{`unsigned int count = 10;
count = count - 20; // wraps on many boards`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Use signed types when negatives are valid, or add safety checks before subtracting.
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
                This example computes a reduced blink delay and decreases a running time budget with{" "}
                <code>-=</code>.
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
            <li><code>baseDelay</code> and <code>reduction</code> define original delay and subtract amount.</li>
            <li><code>blinkDelay = baseDelay - reduction</code> computes the new delay each cycle.</li>
            <li><code>targetVoltage - dropVoltage</code> gives remaining voltage as a float.</li>
            <li>LED blinks ON then OFF using the computed shorter delay value.</li>
            <li><code>totalBudgetMs -= blinkDelay</code> reduces remaining time budget every loop.</li>
            <li><code>Serial.print</code> lines confirm each subtraction output during runtime.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of a mobile data pack: you start with a total balance, and each activity subtracts
              from that balance. The remaining value is tracked after every use.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Compiler prepares subtraction instructions.</li>
            <li>CPU reads operands into internal registers.</li>
            <li>ALU performs binary subtraction.</li>
            <li>Result and status flags (borrow/overflow related) are updated.</li>
            <li>Destination variable receives the computed value.</li>
            <li>Next program line runs with the new updated value.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with -
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Subtracting larger from smaller in unsigned types and getting wrap-around values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using a type too small for negative results.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Writing <code>x =- 5</code> instead of <code>x -= 5</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using subtraction result directly in <code>delay()</code> without ensuring it is positive.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for -
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Pick signed types when negative results are possible.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>-=</code> for repeated subtraction updates in loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print intermediate subtraction results during debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Clamp values when needed to avoid invalid negative delays or ranges.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use guard conditions before subtracting from unsigned counters.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>reduction</code> from 200 to 300 and observe new <code>blinkDelay</code>.</li>
            <li>Add a safety check so <code>blinkDelay</code> never goes below 100 ms.</li>
            <li>Create a new variable <code>int remainingCycles = 20 - 3;</code> and print it.</li>
            <li>Replace one <code>totalBudgetMs -= blinkDelay;</code> with <code>totalBudgetMs = totalBudgetMs - blinkDelay;</code> and compare.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and observe subtraction results step by step.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingSubtractionOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-addition-operator"
          nextHref="/lessons/operators/using-multiplication-operator"
        />
      </div>
    </main>
  );
}
