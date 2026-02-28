import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingForLoopLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  for (int i = 0; i < 5; i++) {
    digitalWrite(ledPin, HIGH);
    Serial.print("Blink cycle: ");
    Serial.println(i);
    delay(300);

    digitalWrite(ledPin, LOW);
    delay(300);
  }

  Serial.println("for loop finished");
  delay(1000);
}`;

export default function UsingForLoopLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={usingForLoopLesson.title}
          subtitle={usingForLoopLesson.subtitle}
          lessonNumber={usingForLoopLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what a for loop is and when to use it.",
            "Write correct for loop syntax with all three parts.",
            "Explain initialization, condition, and increment/decrement behavior.",
            "Read loop flow clearly from start to end.",
            "Understand how nested for loops behave.",
            "Avoid common beginner mistakes with loop bounds and counters."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is for Loop</h3>
              <p className="mt-2">
                A <code>for</code> loop repeats a block of code a known number of times.
              </p>
              <p className="mt-2">
                It is useful when you want controlled repetition, such as blinking an LED exactly
                5 times or processing array items one by one.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">for Loop Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`for (initialization; condition; update) {
  // code to repeat
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How for Loop Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Run initialization once at loop start.</li>
                <li>Check condition before each repetition.</li>
                <li>If condition is true, run loop body.</li>
                <li>Run update expression (increment/decrement).</li>
                <li>Repeat until condition becomes false.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Think of it as a small machine: start counter, test rule, do work, move counter,
                test again.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Loop Initialization</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Example: <code>int i = 0</code>. This creates and sets the loop counter.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Loop Condition</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Example: <code>i &lt; 5</code>. Loop runs only while this is true.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Increment / Decrement</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Example: <code>i++</code> increases by 1 each cycle. You can also use{" "}
                  <code>i--</code>.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">for Loop Flow</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Read it as: start counter, check rule, run code, update counter, check again.
                This gives predictable repetition.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Cycle</th>
                      <th className="py-2 pr-3 font-semibold">i Value</th>
                      <th className="py-2 font-semibold">Condition i &lt; 5</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2">true (run)</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">2</td>
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2">true (run)</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">3</td>
                      <td className="py-2 pr-3">2</td>
                      <td className="py-2">true (run)</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">4</td>
                      <td className="py-2 pr-3">3</td>
                      <td className="py-2">true (run)</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">5</td>
                      <td className="py-2 pr-3">4</td>
                      <td className="py-2">true (run)</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Stop</td>
                      <td className="py-2 pr-3">5</td>
                      <td className="py-2">false (exit)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Nested for Loops</h3>
              <p className="mt-2">
                A nested loop is a loop inside another loop. It is useful for grid-style tasks,
                matrix data, or repeated patterns.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Beginners should keep nesting shallow because deep nesting gets harder to debug.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`for (int row = 0; row < 2; row++) {
  for (int col = 0; col < 3; col++) {
    Serial.print("row=");
    Serial.print(row);
    Serial.print(", col=");
    Serial.println(col);
  }
}`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use for Loop</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Blink LED fixed number of times</li>
                <li>Iterate through arrays and buffers</li>
                <li>Run calibration/test steps in order</li>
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
                This example blinks the LED 5 times using a for loop and prints the cycle number.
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
            <li>Set LED pin as output and start Serial in <code>setup()</code>.</li>
            <li>
              <code>for (int i = 0; i &lt; 5; i++)</code> starts at 0 and repeats while{" "}
              <code>i</code> is less than 5.
            </li>
            <li>Inside each loop cycle, LED turns ON, waits, then turns OFF and waits again.</li>
            <li>Serial prints the current loop index so you can track each repetition.</li>
            <li>After 5 cycles, loop exits, prints finished message, then pauses before repeating.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Real-life connection</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Use this pattern when you need fixed retries, fixed blink alerts, or fixed sampling
              steps in a calibration process.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with for Loop
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using wrong condition and creating accidental infinite loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting increment/decrement expression so loop never reaches stop condition.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Off-by-one errors, like running 6 times instead of 5.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Reusing the same counter variable name in nested loops incorrectly.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for for Loop
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear counter names and readable bounds.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep loop body small and focused on one task per iteration.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Comment non-obvious limits or step sizes.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Test boundary cases (0, max-1, max) while learning.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>When possible, use constants for loop limits to avoid magic numbers.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change loop count from 5 to 3 and observe Serial output.</li>
            <li>Change <code>delay(300)</code> to <code>delay(100)</code> and compare blink speed.</li>
            <li>Modify loop to count down from 5 to 1 using <code>i--</code>.</li>
            <li>Write one small nested loop that prints row/column pairs to Serial.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and test fixed-count loop behavior with LED blinking.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingForLoopLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter nextHref="/lessons/control-structure" />
      </div>
    </main>
  );
}






