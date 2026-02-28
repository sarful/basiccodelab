import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingSwitchCaseStatementLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;
int mode = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  switch (mode) {
    case 1:
      digitalWrite(ledPin, HIGH);
      Serial.println("Mode 1: LED ON");
      break;

    case 2:
      digitalWrite(ledPin, LOW);
      Serial.println("Mode 2: LED OFF");
      break;

    case 3:
      digitalWrite(ledPin, HIGH);
      delay(200);
      digitalWrite(ledPin, LOW);
      Serial.println("Mode 3: Blink once");
      break;

    default:
      Serial.println("Unknown mode");
      break;
  }

  delay(1000);
}`;

export default function UsingSwitchCaseStatementLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={usingSwitchCaseStatementLesson.title}
          subtitle={usingSwitchCaseStatementLesson.subtitle}
          lessonNumber={usingSwitchCaseStatementLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what switch...case does in Arduino C/C++.",
            "Write correct switch...case syntax with case labels and default.",
            "Explain the role of break to avoid fall-through.",
            "Compare switch...case and if-else for multi-option decisions.",
            "Trace internal switch execution for matched and unmatched cases.",
            "Avoid common switch-case mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is switch...case</h3>
              <p className="mt-2">
                <code>switch...case</code> lets your program choose one block of code based on a single value.
              </p>
              <p className="mt-2">
                It is useful when you have many fixed options like modes, menu selections, or command IDs.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">switch...case Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`switch (value) {
  case option1:
    // code
    break;
  case option2:
    // code
    break;
  default:
    // fallback
    break;
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How switch...case Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate the switch value once.</li>
                <li>Find matching case label.</li>
                <li>Run code in that case.</li>
                <li>Stop at <code>break</code> (or fall through if break is missing).</li>
                <li>If no case matches, run <code>default</code> block.</li>
              </ol>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[480px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">mode value</th>
                      <th className="py-2 pr-3 font-semibold">Matched block</th>
                      <th className="py-2 font-semibold">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2 pr-3">case 1</td>
                      <td className="py-2">LED ON</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">2</td>
                      <td className="py-2 pr-3">case 2</td>
                      <td className="py-2">LED OFF</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">3</td>
                      <td className="py-2 pr-3">case 3</td>
                      <td className="py-2">Blink once</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Other</td>
                      <td className="py-2 pr-3">default</td>
                      <td className="py-2">Unknown mode message</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">case Labels Explained</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Each <code>case</code> label represents one specific value (for example 1, 2, 3).
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">default Case Purpose</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>default</code> handles unexpected or invalid values safely.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  It acts like a fallback so your code still has predictable output.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">switch vs if-else (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Use switch for many fixed discrete values.</li>
                <li>Use if-else for ranges or complex conditions.</li>
                <li>switch often becomes cleaner for mode-based logic.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">Role of break in switch</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>break</code> prevents fall-through into the next case.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Missing break can run multiple case blocks unexpectedly.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-error/20 bg-bg p-3 text-xs text-text">
                <code>{`switch (mode) {
  case 1:
    Serial.println("Mode 1");
    // break missing
  case 2:
    Serial.println("Mode 2 also runs");
}`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use switch...case</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Device mode selection</li>
                <li>Menu command handling</li>
                <li>Protocol command routing</li>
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
                This example changes LED behavior based on mode value using switch...case.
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
            <li>Switch reads current <code>mode</code> value.</li>
            <li><code>case 1</code> turns LED ON and exits with break.</li>
            <li><code>case 2</code> turns LED OFF and exits with break.</li>
            <li><code>case 3</code> blinks LED once then exits with break.</li>
            <li><code>default</code> runs when mode is not 1, 2, or 3.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              A fan controller can use mode values: 1=Low, 2=Medium, 3=High, default=Safe OFF.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li>Program evaluates switch value one time per loop cycle.</li>
            <li>Matching case block starts running immediately.</li>
            <li>break exits switch block and prevents extra case execution.</li>
            <li>If no case matches, default block handles fallback path.</li>
            <li>Execution continues after switch block.</li>
          </ul>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm font-semibold text-text">Internal flow rule</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              <code>evaluate value -&gt; jump to case/default -&gt; run block -&gt; break -&gt; continue after switch</code>
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with switch...case
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting break and causing fall-through bugs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using switch for complex range checks better suited to if-else.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Missing default case for unknown values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using wrong case labels that never match runtime value.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for switch...case
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use break in each case unless fall-through is intentional.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always include default for safety and debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep each case small and focused.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use named constants or enums for readable case values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep shared actions in helper functions to avoid repeated case code.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Add <code>case 4</code> for two quick LED blinks.</li>
            <li>Set <code>mode</code> to an unknown value and verify default runs.</li>
            <li>Remove one break intentionally and observe fall-through output.</li>
            <li>Replace numeric cases with named constants for readability.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and practice mode-based control with switch...case.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingSwitchCaseStatementLesson.simulatorExampleId}`}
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


