import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingContinueStatementLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  for (int i = 0; i < 8; i++) {
    if (i == 3 || i == 6) {
      Serial.print("Skipping cycle: ");
      Serial.println(i);
      continue;
    }

    digitalWrite(ledPin, HIGH);
    delay(200);
    digitalWrite(ledPin, LOW);
    delay(200);

    Serial.print("Ran cycle: ");
    Serial.println(i);
  }

  delay(1000);
}`;

export default function UsingContinueStatementLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={usingContinueStatementLesson.title}
          subtitle={usingContinueStatementLesson.subtitle}
          lessonNumber={usingContinueStatementLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what continue does inside loops.",
            "Write correct continue syntax.",
            "Explain how continue skips only the current iteration.",
            "Use continue in for and while loops safely.",
            "Compare continue and break clearly.",
            "Trace internal flow for skipped and non-skipped iterations."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is continue</h3>
              <p className="mt-2">
                <code>continue</code> skips the rest of the current loop iteration and jumps to the
                next iteration.
              </p>
              <p className="mt-2">
                It does not exit the loop completely; it only skips one cycle.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">continue Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`continue;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How continue Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Loop enters a cycle.</li>
                <li>Condition for skip is checked.</li>
                <li>If true, <code>continue;</code> runs.</li>
                <li>Remaining statements in that cycle are skipped.</li>
                <li>Loop proceeds to next iteration.</li>
              </ol>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[460px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">i Value</th>
                      <th className="py-2 pr-3 font-semibold">Condition</th>
                      <th className="py-2 font-semibold">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">0,1,2,4,5,7</td>
                      <td className="py-2 pr-3">false</td>
                      <td className="py-2">Run LED blink code</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">3,6</td>
                      <td className="py-2 pr-3">true</td>
                      <td className="py-2">continue runs, blink skipped</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">continue in for Loop</h3>
                <pre className="mt-2 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                  <code>{`for (int i = 0; i < 5; i++) {
  if (i == 2) {
    continue;
  }
  Serial.println(i);
}`}</code>
                </pre>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">continue in while Loop</h3>
                <pre className="mt-2 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                  <code>{`int i = 0;
while (i < 5) {
  i++;
  if (i == 3) {
    continue;
  }
  Serial.println(i);
}`}</code>
                </pre>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">continue vs break (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  <code>continue</code>: skip only current iteration.
                </li>
                <li>
                  <code>break</code>: exit loop completely.
                </li>
                <li>Use continue when you want loop to keep running after skipping one case.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use break when the whole loop should stop; use continue when only one cycle should be ignored.
              </p>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use continue</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Skip invalid sensor samples but continue reading others</li>
                <li>Ignore a specific counter value in demo loops</li>
                <li>Skip special cases while processing arrays</li>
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
                This example skips blink cycles 3 and 6 using continue.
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
            <li>Loop is set to iterate from <code>i = 0</code> to <code>i &lt; 8</code>.</li>
            <li>When <code>i</code> is 3 or 6, continue runs and skips LED blinking lines.</li>
            <li>For other values, LED ON/OFF sequence runs normally.</li>
            <li>Serial output shows which cycles were skipped and which were executed.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              In a sensor list, continue can skip faulty readings and keep processing the remaining samples.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li>Condition check happens first in each iteration.</li>
            <li>At skip values, continue jumps directly to loop update/next iteration.</li>
            <li>No LED operations run in skipped iterations.</li>
            <li>Non-skipped iterations execute full blink logic.</li>
            <li>Loop completes all iterations unless break/condition exit happens.</li>
          </ul>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm font-semibold text-text">Internal flow rule</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              <code>check skip condition -&gt; continue or run body -&gt; next iteration</code>
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with continue
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting continue to exit the whole loop (it does not).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using continue before required state updates in while loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Placing important logic below continue and accidentally skipping it.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Overusing continue and making control flow hard to follow.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for continue
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear skip conditions and comment why skip happens.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>In while loops, update loop variables before continue if needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep loop body readable even with skip paths.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer simple conditions rather than deeply nested continue logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>In while loops, never skip increment/update paths accidentally.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change skip values from 3 and 6 to 2 and 5.</li>
            <li>Add one more skip rule for even values only.</li>
            <li>Build a while-loop version and ensure loop variable still updates.</li>
            <li>Print total executed cycles vs skipped cycles at loop end.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and observe how continue skips selected loop cycles.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingContinueStatementLesson.simulatorExampleId}`}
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



