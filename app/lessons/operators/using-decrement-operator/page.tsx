import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingDecrementOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int countdown = 8;
int postValue = 0;
int preValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  postValue = countdown--;
  preValue = --countdown;

  digitalWrite(LED_PIN, HIGH);
  delay(180);
  digitalWrite(LED_PIN, LOW);
  delay(180);

  if (countdown <= 0) {
    countdown = 8;
  }

  Serial.print("postValue=");
  Serial.print(postValue);
  Serial.print(", preValue=");
  Serial.print(preValue);
  Serial.print(", countdown=");
  Serial.println(countdown);
}`;

export default function UsingDecrementOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingDecrementOperatorLesson.title}
          subtitle={usingDecrementOperatorLesson.subtitle}
          lessonNumber={usingDecrementOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the decrement operator (--) does.",
            "Use -- to reduce values by one in loops and countdowns.",
            "Compare pre-decrement and post-decrement behavior.",
            "Compare -- with -= 1 and choose readable style.",
            "Avoid common decrement mistakes in expressions.",
            "Predict countdown values step-by-step during loop execution."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is the Decrement Operator (--)</h3>
              <p className="mt-2">
                The <code>--</code> operator subtracts 1 from a variable.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Decrement Operator Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`count--;
--count;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How -- Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read the current value.</li>
                <li>Subtract 1 from that value.</li>
                <li>Store result back to the same variable.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Example: if <code>countdown</code> is 8, then <code>countdown--</code> updates it to 7.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Pre-Decrement vs Post-Decrement</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>--x</code> decrements first, then returns updated value.</li>
                <li><code>x--</code> returns old value first, then decrements.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`int x = 5;
int a = x--; // a=5, x=4
int b = --x; // x=3, b=3`}</code>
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
                      <td className="py-2 pr-3"><code>x--</code></td>
                      <td className="py-2 pr-3">Old value</td>
                      <td className="py-2">Decremented</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>--x</code></td>
                      <td className="py-2 pr-3">New value</td>
                      <td className="py-2">Decremented</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using -- in Loops</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>--</code> is useful for countdown loops and reverse indexing.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`for (int i = 5; i > 0; i--) {
  // i decreases by 1 each iteration
}`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">-- vs -= 1 (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x--</code> and <code>x -= 1</code> both reduce by one.</li>
                <li><code>--</code> is shorter for simple counters.</li>
                <li><code>-= 1</code> may be clearer in teaching code.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Data Type Notes</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>--</code> is used with numeric types (int, long, etc.).</li>
                <li>Decrementing unsigned values can underflow and wrap unexpectedly.</li>
                <li>Use lower bounds and reset logic in embedded countdowns.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use --</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Countdown timers.</li>
                <li>Retry counters.</li>
                <li>Reverse loops and index movement.</li>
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
                This sketch shows both post-decrement and pre-decrement values in Serial output.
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
            <li><code>postValue = countdown--</code> stores old value, then decrements.</li>
            <li><code>preValue = --countdown</code> decrements first, then stores new value.</li>
            <li>LED blink marks each loop cycle visually.</li>
            <li>When countdown reaches 0, reset logic starts next cycle from 8.</li>
            <li>Serial logs show the difference between post and pre forms.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU reads variable from memory.</li>
            <li>Arithmetic unit subtracts 1.</li>
            <li>Result is written back to memory.</li>
            <li>Expression returns old/new value based on post/pre form.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[560px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Step</th>
                  <th className="py-2 pr-3 font-semibold">Statement</th>
                  <th className="py-2 pr-3 font-semibold">Value used</th>
                  <th className="py-2 font-semibold">countdown after</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3"><code>postValue = countdown--</code></td>
                  <td className="py-2 pr-3">Old value</td>
                  <td className="py-2">-1</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3"><code>preValue = --countdown</code></td>
                  <td className="py-2 pr-3">New value</td>
                  <td className="py-2">-1 again</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with --
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>x--</code> and <code>--x</code> in assignments.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Decrementing wrong counter in loop conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting lower bounds and going below intended range.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for --
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>countdown</code> and <code>retriesLeft</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep decrement logic simple and readable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Add reset/limit checks for stable long-running loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print values while learning to verify post vs pre decrement behavior.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change initial <code>countdown</code> and observe post/pre values in Serial.</li>
            <li>Reset at a different threshold (for example 2) and compare loop behavior.</li>
            <li>Replace one decrement with <code>-= 1</code> and compare output.</li>
            <li>Create a reverse <code>for</code> loop from 10 down to 1 using <code>i--</code>.</li>
          </ol>
        </section>

        {usingDecrementOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe variables while stepping through
                  decrement examples.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingDecrementOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-increment-operator"
          nextHref="/lessons/operators/using-bitshift-left-operator"
        />
      </div>
    </main>
  );
}
