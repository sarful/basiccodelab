import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingBreakStatementLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;
int count = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  for (int i = 0; i < 10; i++) {
    digitalWrite(ledPin, HIGH);
    delay(200);
    digitalWrite(ledPin, LOW);
    delay(200);

    count = count + 1;
    Serial.print("count = ");
    Serial.println(count);

    if (count == 5) {
      Serial.println("break reached at count 5");
      break;
    }
  }

  delay(1000);
}`;

export default function UsingBreakStatementLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={usingBreakStatementLesson.title}
          subtitle={usingBreakStatementLesson.subtitle}
          lessonNumber={usingBreakStatementLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what break does in Arduino C/C++.",
            "Write correct break syntax in loops and switch blocks.",
            "Explain how break exits the current control block immediately.",
            "Use break safely in for and while loops.",
            "Understand how break behaves in nested loops and switch-case flow.",
            "Avoid common break mistakes in nested structures."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is break</h3>
              <p className="mt-2">
                <code>break</code> immediately exits the current loop or <code>switch</code> block.
              </p>
              <p className="mt-2">
                After break runs, program control continues with the next statement outside that block.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">break Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`break;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How break Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Code reaches a condition (for example <code>count == 5</code>).</li>
                <li><code>break;</code> executes.</li>
                <li>The current loop/switch stops immediately.</li>
                <li>Execution continues after the block.</li>
              </ol>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[460px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Iteration</th>
                      <th className="py-2 pr-3 font-semibold">count</th>
                      <th className="py-2 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">1-4</td>
                      <td className="py-2 pr-3">1..4</td>
                      <td className="py-2">Loop continues</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">5</td>
                      <td className="py-2 pr-3">5</td>
                      <td className="py-2">break executes, loop exits</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">After exit</td>
                      <td className="py-2 pr-3">5</td>
                      <td className="py-2">Code after loop runs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">break in for Loop</h3>
                <pre className="mt-2 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                  <code>{`for (int i = 0; i < 10; i++) {
  if (i == 3) {
    break;
  }
}`}</code>
                </pre>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">break in while Loop</h3>
                <pre className="mt-2 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                  <code>{`while (true) {
  if (sensorValue > 2000) {
    break;
  }
}`}</code>
                </pre>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">break in switch Statement</h3>
              <pre className="mt-2 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`switch (mode) {
  case 1:
    Serial.println("Mode 1");
    break;
  default:
    Serial.println("Default");
    break;
}`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In switch, break prevents fall-through into the next case.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Without break, execution may continue to next case labels and produce unexpected output.
              </p>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use break</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Stop searching once target value is found</li>
                <li>Exit retry loop when operation succeeds</li>
                <li>Stop loop early for safety conditions</li>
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
                This example exits a for loop when count reaches 5.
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
            <li>The for loop is set to run up to 10 times.</li>
            <li>Each cycle blinks LED once and increments <code>count</code>.</li>
            <li>When <code>count == 5</code>, condition becomes true.</li>
            <li><code>break;</code> executes and exits the for loop immediately.</li>
            <li>Program continues with code after the loop.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              In a sensor scan loop, break can stop scanning early as soon as a fault value is found.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li>Loop starts normally and repeats cycle-by-cycle.</li>
            <li>Condition check for break happens on every iteration.</li>
            <li>At match condition, break cuts off remaining iterations.</li>
            <li>Loop index is not completed to final bound after break.</li>
            <li>Execution jumps to the next statement outside the loop.</li>
          </ul>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm font-semibold text-text">Nested loop note</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              break only exits the nearest loop. If you are inside nested loops, outer loops keep running.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with break
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using break outside loops or switch blocks.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting break in switch, causing case fall-through.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Placing break condition in wrong location inside loop.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming break exits all nested loops (it exits only current loop).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for break
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear break conditions with readable variable names.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log reason before break while debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>In switch blocks, always include break unless fall-through is intentional.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document break use when loop exit is not obvious.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer one well-defined exit condition instead of many scattered break points.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change break condition from <code>count == 5</code> to <code>count == 3</code>.</li>
            <li>Add Serial text right before break to explain why loop is stopping.</li>
            <li>Write one while-loop example that exits with break when button is pressed.</li>
            <li>Write a switch statement with 3 cases and verify each case uses break.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and practice early loop exit patterns with break.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingBreakStatementLesson.simulatorExampleId}`}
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




