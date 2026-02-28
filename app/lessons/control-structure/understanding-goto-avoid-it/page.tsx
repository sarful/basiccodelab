import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { understandingGotoAvoidItLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;
int sensorValue = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = analogRead(34);

  if (sensorValue < 200) {
    goto lowSignal;
  }

  digitalWrite(ledPin, HIGH);
  Serial.println("Normal path: LED ON");
  delay(300);
  goto endLoop;

lowSignal:
  digitalWrite(ledPin, LOW);
  Serial.println("Low signal path");
  delay(300);

endLoop:
  Serial.println("Loop cycle complete");
  delay(700);
}`;

export default function UnderstandingGotoAvoidItLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={understandingGotoAvoidItLesson.title}
          subtitle={understandingGotoAvoidItLesson.subtitle}
          lessonNumber={understandingGotoAvoidItLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what goto does in Arduino C/C++ code.",
            "Read goto syntax and label-based jumps correctly.",
            "Trace exactly how execution jumps between labels.",
            "Explain why goto can make code risky and hard to maintain.",
            "Compare goto with structured control flow like if/else and loops.",
            "Use safer alternatives in beginner-friendly ESP32 programs."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is goto</h3>
              <p className="mt-2">
                <code>goto</code> is a statement that jumps directly to a label in the same
                function.
              </p>
              <p className="mt-2">
                Instead of following normal top-to-bottom order, execution moves to the labeled
                location.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">goto Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`goto labelName;
...
labelName:
  // code`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How goto Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Program reaches a <code>goto labelName;</code> statement.</li>
                <li>Current sequential flow stops immediately.</li>
                <li>Execution jumps to <code>labelName:</code>.</li>
                <li>Code continues from that label onward.</li>
              </ol>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[540px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Condition</th>
                      <th className="py-2 pr-3 font-semibold">Jump Target</th>
                      <th className="py-2 font-semibold">Effect</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>sensorValue &lt; 200</code></td>
                      <td className="py-2 pr-3"><code>lowSignal:</code></td>
                      <td className="py-2">Skips normal LED-ON branch and runs low-signal path.</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Normal path reached</td>
                      <td className="py-2 pr-3"><code>endLoop:</code></td>
                      <td className="py-2">Skips lowSignal block and runs shared final lines.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Label Concept in goto</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  A label is a marker name followed by <code>:</code>. It defines where goto can
                  jump.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Labels and goto must be inside the same function.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Control Flow Jump Explained</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  goto can skip variable setup, skip checks, or bypass logic blocks, which can make
                  behavior hard to trace.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">Why goto is Considered Dangerous</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Creates non-linear jumps that are hard to read.</li>
                <li>Makes debugging and maintenance harder over time.</li>
                <li>Can skip important initialization or cleanup steps.</li>
                <li>Can produce hidden bugs in larger codebases.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">goto vs Structured Control Flow</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  <code>goto</code>: jumps anywhere to a label.
                </li>
                <li>
                  <code>if/else</code>, loops, and functions: clear and predictable flow.
                </li>
                <li>Structured flow is easier for teams and beginner learning.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">
                When (Rarely) goto Might Be Used
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Very low-level legacy code with strict constraints.</li>
                <li>Error-exit path in C projects with manual cleanup blocks.</li>
                <li>Compatibility with old code where refactor is not yet possible.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In beginner Arduino/ESP32 lessons, prefer not using goto.
              </p>
            </div>

            <div className="rounded-xl border border-success/20 bg-success/10 p-4">
              <h3 className="text-lg font-semibold text-text">Safer Alternatives to goto</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Use <code>if/else</code> for branch decisions.</li>
                <li>Use <code>break</code>/<code>continue</code> in loops for controlled exits.</li>
                <li>Use helper functions with <code>return</code> for early exits.</li>
                <li>Use state variables for multi-step logic.</li>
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
                This example demonstrates goto jumps and why structured flow is usually better.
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
            <li><code>sensorValue</code> reads an analog input.</li>
            <li>If value is low, <code>goto lowSignal;</code> jumps directly to the label.</li>
            <li>Normal path turns LED ON and then jumps to <code>endLoop</code>.</li>
            <li>
              <code>lowSignal:</code> path turns LED OFF and prints a warning-style message.
            </li>
            <li>
              <code>endLoop:</code> runs shared final statements.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Real-life view</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Think of goto like taking an emergency side door inside a building. It can be fast,
              but if too many side doors are used, nobody knows the normal hallway path anymore.
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm font-semibold text-text">Same logic without goto (safer)</p>
            <pre className="mt-2 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
              <code>{`void loop() {
  sensorValue = analogRead(34);

  if (sensorValue < 200) {
    digitalWrite(ledPin, LOW);
    Serial.println("Low signal path");
    delay(300);
  } else {
    digitalWrite(ledPin, HIGH);
    Serial.println("Normal path: LED ON");
    delay(300);
  }

  Serial.println("Loop cycle complete");
  delay(700);
}`}</code>
            </pre>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li>Compiler keeps label positions as valid jump targets in the same function.</li>
            <li>When goto executes, the instruction pointer jumps to label location.</li>
            <li>Statements between goto and label are skipped.</li>
            <li>Program continues normally from label onward.</li>
            <li>Large jump-heavy code becomes hard to reason about and test.</li>
          </ul>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm font-semibold text-text">Internal flow rule</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              <code>run goto -&gt; jump to label -&gt; skip middle code -&gt; continue from label</code>
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Debugging impact</p>
            <ul className="mt-2 space-y-2 text-sm leading-6 text-text/80">
              <li>Breakpoints may seem to "jump around" unexpectedly.</li>
              <li>New learners can miss why certain lines never executed.</li>
              <li>Flowcharts become messy when many labels exist.</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with goto
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Jumping over required setup code and causing invalid state.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using too many labels, making code hard to follow.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Replacing proper loops/functions with goto jumps.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Maintaining legacy goto code without adding clear comments/tests.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for Avoiding goto
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use if/else and loops first for clear control flow.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Split complex logic into small functions with return.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use meaningful state variables instead of jump labels.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Refactor legacy goto blocks incrementally into structured flow.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep beginner projects goto-free unless teaching the concept itself.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Rewrite the goto example fully using only if/else.</li>
            <li>Add one more condition: if sensor is very high, blink LED quickly.</li>
            <li>Move repeated logging into a helper function and use return.</li>
            <li>Compare readability between goto and non-goto versions.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and compare goto jump flow with safer structured logic.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${understandingGotoAvoidItLesson.simulatorExampleId}`}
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
