import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingWhileLoopLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;
int blinkCount = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  blinkCount = 0;

  while (blinkCount < 5) {
    digitalWrite(ledPin, HIGH);
    Serial.print("while cycle: ");
    Serial.println(blinkCount);
    delay(300);

    digitalWrite(ledPin, LOW);
    delay(300);

    blinkCount = blinkCount + 1;
  }

  Serial.println("while loop finished");
  delay(1000);
}`;

export default function UsingWhileLoopLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={usingWhileLoopLesson.title}
          subtitle={usingWhileLoopLesson.subtitle}
          lessonNumber={usingWhileLoopLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what a while loop is and when it is useful.",
            "Write correct while loop syntax with a clear condition.",
            "Explain how loop condition behavior controls repetition.",
            "Identify infinite while loop risks and prevent them.",
            "Compare while loop and for loop in practical Arduino tasks.",
            "Read nested while loop flow without confusion."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is while Loop</h3>
              <p className="mt-2">
                A <code>while</code> loop repeats code as long as its condition remains true.
              </p>
              <p className="mt-2">
                Unlike <code>for</code>, it is often used when you do not know exactly how many
                repetitions you need before starting.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">while Loop Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`while (condition) {
  // repeated code
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How while Loop Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Check condition before running the loop body.</li>
                <li>If true, execute the body.</li>
                <li>Update values inside the loop so condition can eventually change.</li>
                <li>Check condition again and repeat.</li>
                <li>Exit when condition becomes false.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                A while loop is condition-first logic. If the condition is false at the start, the
                loop body will not run even once.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Loop Condition Behavior</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Condition is tested before each cycle. If it starts false, loop body runs zero times.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In our example, <code>blinkCount &lt; 5</code> controls when blinking stops.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Check</th>
                      <th className="py-2 pr-3 font-semibold">blinkCount</th>
                      <th className="py-2 font-semibold">Condition blinkCount &lt; 5</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">Start</td>
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2">true (run)</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">After 1st update</td>
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2">true (run)</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">After 4th update</td>
                      <td className="py-2 pr-3">4</td>
                      <td className="py-2">true (run)</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">After 5th update</td>
                      <td className="py-2 pr-3">5</td>
                      <td className="py-2">false (exit)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">Infinite while Loop Risk</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If you forget to update loop variables, condition may stay true forever and the loop
                may never exit.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-error/20 bg-bg p-3 text-xs text-text">
                <code>{`while (blinkCount < 5) {
  // blinkCount is never changed -> infinite loop risk
}`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/80">
                On real hardware, an infinite loop can make your board appear frozen because code
                never reaches later logic.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">while vs for Loop (Comparison)</h3>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/75">
                  <li>
                    Use <code>for</code> when count/steps are known in advance.
                  </li>
                  <li>
                    Use <code>while</code> when repetition depends on runtime condition.
                  </li>
                  <li>
                    Both can do similar tasks, but readability depends on context.
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Nested while Loops</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  A while loop inside another while loop can model repeated grouped tasks.
                </p>
                <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                  <code>{`int row = 0;
while (row < 2) {
  int col = 0;
  while (col < 3) {
    col++;
  }
  row++;
}`}</code>
                </pre>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use while Loop</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Wait for a condition to become true</li>
                <li>Read input until a stop condition is met</li>
                <li>Repeat actions until sensor/state reaches a target</li>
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
                This example uses while loop to blink LED 5 times based on a condition.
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
              <code>blinkCount</code> starts at 0 each time <code>loop()</code> begins.
            </li>
            <li>
              <code>while (blinkCount &lt; 5)</code> keeps repeating until count reaches 5.
            </li>
            <li>Inside each cycle, LED turns ON then OFF with delay timing.</li>
            <li>
              <code>blinkCount = blinkCount + 1</code> is critical to move toward exit condition.
            </li>
            <li>After 5 cycles, while loop stops, prints completion message, then loop() restarts.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              You can use a while loop to retry WiFi connection attempts until success or until
              a timeout counter reaches a limit.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with while Loop
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to update condition variables inside loop body.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using a condition that can never become false.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Changing the wrong variable, causing logical bugs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Placing heavy blocking code inside loop without clear exit reasoning.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for while Loop
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep condition simple and readable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always ensure something in the loop moves condition toward false.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Add Serial logs while learning to debug loop state.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use safety limits when testing unknown conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer clear helper flags instead of overly complex while conditions.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change the condition to <code>blinkCount &lt; 3</code> and verify shorter cycle count.</li>
            <li>Print both before and after updating <code>blinkCount</code> to observe flow.</li>
            <li>Add a safety counter variable and stop the loop when either condition fails.</li>
            <li>Write one nested while example that prints row and column values.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and test condition-based repetition with while loop style logic.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingWhileLoopLesson.simulatorExampleId}`}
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





