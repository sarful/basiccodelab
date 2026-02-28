import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingDoWhileLoopLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;
int blinkCount = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  blinkCount = 0;

  do {
    digitalWrite(ledPin, HIGH);
    Serial.print("do...while cycle: ");
    Serial.println(blinkCount);
    delay(300);

    digitalWrite(ledPin, LOW);
    delay(300);

    blinkCount = blinkCount + 1;
  } while (blinkCount < 5);

  Serial.println("do...while loop finished");
  delay(1000);
}`;

export default function UsingDoWhileLoopLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={usingDoWhileLoopLesson.title}
          subtitle={usingDoWhileLoopLesson.subtitle}
          lessonNumber={usingDoWhileLoopLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what do...while loop is and how it differs from while.",
            "Write correct do...while syntax with semicolon placement.",
            "Explain post-condition behavior (run first, check later).",
            "Identify infinite loop risks and prevent them safely.",
            "Read nested do...while flow in beginner-friendly steps.",
            "Trace what happens internally on every loop cycle."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is do...while Loop</h3>
              <p className="mt-2">
                A <code>do...while</code> loop repeats code like other loops, but it always runs
                the loop body once before checking the condition.
              </p>
              <p className="mt-2">
                This makes it useful when at least one execution is required.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">do...while Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`do {
  // code block
} while (condition);`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Important: the condition line ends with a semicolon.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How do...while Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Run loop body once immediately.</li>
                <li>Check condition after the body.</li>
                <li>If condition is true, run body again.</li>
                <li>Continue until condition becomes false.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Post-Condition Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                `Post-condition` means the check happens after execution. That is the main difference
                from <code>while</code>.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Step</th>
                      <th className="py-2 pr-3 font-semibold">blinkCount</th>
                      <th className="py-2 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2">Run body first</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">2</td>
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2">Check condition (true)</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">3</td>
                      <td className="py-2 pr-3">2..4</td>
                      <td className="py-2">Repeat body + check</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Stop</td>
                      <td className="py-2 pr-3">5</td>
                      <td className="py-2">Condition false, exit loop</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">do...while vs while (Comparison)</h3>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/75">
                  <li><code>while</code>: checks first, may run zero times.</li>
                  <li><code>do...while</code>: runs first, then checks.</li>
                  <li>Use do...while when at least one run is required.</li>
                </ul>
              </div>
              <div className="rounded-xl border border-error/20 bg-error/10 p-4">
                <h3 className="font-semibold text-text">Infinite Loop Risk</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  If condition never becomes false, loop can run forever. Always update control variables.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  On real ESP32 hardware, this can block later code and make the program look frozen.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Nested do...while Loops</h3>
              <p className="mt-2">
                You can place one do...while inside another, but keep it simple to avoid confusion.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`int row = 0;
do {
  int col = 0;
  do {
    col++;
  } while (col < 3);
  row++;
} while (row < 2);`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use do...while</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Menu/input logic that must run once before checking exit</li>
                <li>Retry operations where first attempt is mandatory</li>
                <li>One guaranteed sensor read before condition-based repetition</li>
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
                This example blinks LED using do...while so one cycle always runs first.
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
            <li><code>blinkCount</code> is reset to 0 at start of <code>loop()</code>.</li>
            <li>Inside <code>do</code> block, LED turns ON, logs, waits, then turns OFF.</li>
            <li><code>blinkCount</code> increments at end of each cycle.</li>
            <li>Condition <code>blinkCount &lt; 5</code> is checked after cycle execution.</li>
            <li>When condition is false, loop exits and completion message is printed.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Device setup menus often use do...while so the menu shows at least once before
              checking whether the user wants to continue.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Code Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>LED pin goes HIGH, so hardware LED turns ON.</li>
            <li>Serial outputs current loop cycle number for debugging visibility.</li>
            <li>A delay holds ON state so the learner can visually observe it.</li>
            <li>LED pin goes LOW, turning hardware LED OFF.</li>
            <li>Second delay holds OFF state before next step.</li>
            <li><code>blinkCount</code> is increased to move toward loop exit.</li>
            <li>Condition is evaluated after body execution.</li>
            <li>If condition true, control jumps back to the top of <code>do</code> block.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm font-semibold text-text">Internal flow rule</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              <code>execute body -&gt; update state -&gt; check condition -&gt; repeat or exit</code>
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with do...while
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting semicolon after <code>while (condition);</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not updating loop variables, causing infinite loop.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using complex conditions that are hard to debug.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Misunderstanding that do...while always executes at least once.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for do...while
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep loop conditions readable and explicit.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always include a clear exit path.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use counters/timeouts for safety when testing.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log variable values in Serial while debugging loop flow.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep one clear counter/flag responsible for loop exit.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change loop limit from 5 to 3 and observe cycle count differences.</li>
            <li>Print a message before and after increment to track internal state.</li>
            <li>Add a safety variable that force-stops after max attempts.</li>
            <li>Convert this do...while example into while and compare behavior when count starts at 5.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and compare do...while behavior with while loop.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingDoWhileLoopLesson.simulatorExampleId}`}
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




