import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingIncrementOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int blinkCount = 0;
int postValue = 0;
int preValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  postValue = blinkCount++;
  preValue = ++blinkCount;

  digitalWrite(LED_PIN, HIGH);
  delay(200);
  digitalWrite(LED_PIN, LOW);
  delay(200);

  Serial.print("postValue=");
  Serial.print(postValue);
  Serial.print(", preValue=");
  Serial.print(preValue);
  Serial.print(", blinkCount=");
  Serial.println(blinkCount);
}`;

export default function UsingIncrementOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingIncrementOperatorLesson.title}
          subtitle={usingIncrementOperatorLesson.subtitle}
          lessonNumber={usingIncrementOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the increment operator (++) does.",
            "Use ++ to increase values by one in loops and counters.",
            "Compare pre-increment and post-increment behavior.",
            "Compare ++ with += 1 and choose readable style.",
            "Avoid common increment mistakes in expressions.",
            "Predict counter values step-by-step in loop execution."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Increment Operator (++)
              </h3>
              <p className="mt-2">
                The <code>++</code> operator adds 1 to a variable.
              </p>
              <p className="mt-2">
                It is commonly used with counters, indexes, and loop control variables.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Increment Operator Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`count++;
++count;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How ++ Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read the current variable value.</li>
                <li>Add 1 to that value.</li>
                <li>Store the result back into the same variable.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Example: if <code>count</code> is 7, then <code>count++</code> updates it to 8.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Pre-Increment vs Post-Increment</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>++x</code> increments first, then returns updated value.</li>
                <li><code>x++</code> returns old value first, then increments.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`int x = 5;
int a = x++; // a=5, x=6
int b = ++x; // x=7, b=7`}</code>
              </pre>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[520px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 pr-3 font-semibold">Returned value</th>
                      <th className="py-2 font-semibold">Final variable</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>x++</code></td>
                      <td className="py-2 pr-3">Old value</td>
                      <td className="py-2">Incremented</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>++x</code></td>
                      <td className="py-2 pr-3">New value</td>
                      <td className="py-2">Incremented</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using ++ in Loops</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In loops, <code>++</code> is a compact way to move from one iteration to the next.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`for (int i = 0; i < 5; i++) {
  // i increases by 1 each iteration
}`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">++ vs += 1 (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x++</code> and <code>x += 1</code> both increase by one.</li>
                <li><code>++</code> is shorter for simple counters.</li>
                <li><code>+= 1</code> can be clearer in some teaching contexts.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Data Type Notes</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>++</code> is used with numeric variables (int, long, etc.).</li>
                <li>Large counters can overflow if incremented too long without reset.</li>
                <li>Use clear limits and reset logic for long-running embedded loops.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use ++</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Counting loop cycles.</li>
                <li>Advancing array indexes.</li>
                <li>Tracking events like button presses or blink counts.</li>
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
                This sketch demonstrates post-increment and pre-increment values in Serial output.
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
            <li><code>postValue = blinkCount++</code> stores old value, then increments.</li>
            <li><code>preValue = ++blinkCount</code> increments first, then stores new value.</li>
            <li>LED blinks so each loop cycle is visible during serial logging.</li>
            <li>Serial prints help compare <code>postValue</code>, <code>preValue</code>, and final count.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Variable is loaded from memory.</li>
            <li>Arithmetic unit adds one.</li>
            <li>Updated result is stored back to memory.</li>
            <li>Expression returns either old or new value depending on pre/post form.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[560px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Step</th>
                  <th className="py-2 pr-3 font-semibold">Statement</th>
                  <th className="py-2 pr-3 font-semibold">Value used</th>
                  <th className="py-2 font-semibold">blinkCount after</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3"><code>postValue = blinkCount++</code></td>
                  <td className="py-2 pr-3">Old value</td>
                  <td className="py-2">+1</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3"><code>preValue = ++blinkCount</code></td>
                  <td className="py-2 pr-3">New value</td>
                  <td className="py-2">+1 again</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with ++
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>x++</code> and <code>++x</code> in assignments.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Incrementing wrong variable inside loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using complex expressions where increment order is unclear.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for ++
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear counter names like <code>blinkCount</code> or <code>index</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer simple increment statements over dense expressions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial output while learning pre vs post increment behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Reset or clamp counters to avoid overflow in long-running sketches.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change initial <code>blinkCount</code> and observe post/pre values in Serial.</li>
            <li>Add a reset condition when <code>blinkCount &gt; 20</code>.</li>
            <li>Replace one increment with <code>+= 1</code> and compare output.</li>
            <li>Create a <code>for</code> loop example that increments an index from 0 to 9.</li>
          </ol>
        </section>

        {usingIncrementOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe pre/post increment values in each loop.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingIncrementOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-compound-bitwise-xor-operator"
          nextHref="/lessons/operators/using-decrement-operator"
        />
      </div>
    </main>
  );
}
