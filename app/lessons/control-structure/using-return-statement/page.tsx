import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingReturnStatementLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;

int normalizeLevel(int value) {
  if (value < 0) {
    return 0;
  }
  if (value > 255) {
    return 255;
  }
  return value;
}

void blinkIfValid(int level) {
  if (level == 0) {
    Serial.println("Skip blink: level is 0");
    return;
  }

  digitalWrite(ledPin, HIGH);
  delay(level);
  digitalWrite(ledPin, LOW);
}

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int rawLevel = 300;
  int safeLevel = normalizeLevel(rawLevel);
  blinkIfValid(safeLevel);
  delay(1000);
}`;

export default function UsingReturnStatementLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={usingReturnStatementLesson.title}
          subtitle={usingReturnStatementLesson.subtitle}
          lessonNumber={usingReturnStatementLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what return does in a function.",
            "Write correct return syntax for value and void functions.",
            "Use early return to simplify control flow.",
            "Compare return and break behavior clearly.",
            "Trace caller-callee flow when return executes.",
            "Avoid common return-related mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is return</h3>
              <p className="mt-2">
                <code>return</code> immediately exits the current function.
              </p>
              <p className="mt-2">
                It can optionally send a value back to the caller if the function has a return type.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">return Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`return value;   // for non-void functions
return;         // for void functions`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How return Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Function starts executing statements.</li>
                <li>When return is reached, function stops immediately.</li>
                <li>Control goes back to the caller function.</li>
                <li>If value is returned, caller receives it.</li>
              </ol>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[500px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Function</th>
                      <th className="py-2 pr-3 font-semibold">return type</th>
                      <th className="py-2 font-semibold">Behavior</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>normalizeLevel()</code></td>
                      <td className="py-2 pr-3"><code>int</code></td>
                      <td className="py-2">Returns numeric value (0..255)</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>blinkIfValid()</code></td>
                      <td className="py-2 pr-3"><code>void</code></td>
                      <td className="py-2">Can exit early with <code>return;</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">return with Value</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  In non-void functions like <code>int</code>, return must provide a value.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">return in void Function</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  In <code>void</code> functions, <code>return;</code> exits early without value.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  It is useful for guard checks like "if input is invalid, stop here".
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Early Return Pattern</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Early return handles invalid cases first, then keeps main logic clean and readable.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`void process(int value) {
  if (value < 0) {
    return; // guard
  }
  // main logic stays cleaner
}`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">return vs break (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>return</code> exits the whole function.</li>
                <li><code>break</code> exits only loop or switch block.</li>
                <li>Use return for function-level exit, break for block-level exit.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use return</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Return computed values from helper functions</li>
                <li>Exit early on invalid input</li>
                <li>Stop function after completing required action</li>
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
                This example uses return with value and return in a void function.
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
            <li><code>normalizeLevel()</code> returns a safe range between 0 and 255.</li>
            <li>
              <code>return 0</code> and <code>return 255</code> are early returns for out-of-range values.
            </li>
            <li><code>blinkIfValid()</code> is void and uses <code>return;</code> to skip blinking at level 0.</li>
            <li>After return runs, remaining statements in that function are skipped.</li>
            <li>Caller function continues from next line after function call.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              In safety checks, you can return early from a function when sensor value is invalid,
              preventing risky output updates.
            </p>
          </div>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Execution Trace (One Loop Cycle)</p>
            <table className="mt-3 w-full min-w-[560px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Step</th>
                  <th className="py-2 pr-3 font-semibold">Code Path</th>
                  <th className="py-2 font-semibold">Result</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3"><code>rawLevel = 300</code></td>
                  <td className="py-2">Input value starts above valid LED range.</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3"><code>safeLevel = normalizeLevel(rawLevel)</code></td>
                  <td className="py-2">Function call begins.</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">3</td>
                  <td className="py-2 pr-3"><code>if (value &gt; 255) return 255;</code></td>
                  <td className="py-2">Early return triggers, function exits immediately.</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">4</td>
                  <td className="py-2 pr-3">Back in <code>loop()</code></td>
                  <td className="py-2"><code>safeLevel</code> receives returned value <code>255</code>.</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">5</td>
                  <td className="py-2 pr-3"><code>blinkIfValid(safeLevel)</code></td>
                  <td className="py-2">LED blinks because value is not 0, then loop continues.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li>Function call enters its own execution context.</li>
            <li>return immediately ends that context.</li>
            <li>Program jumps back to the caller line after the function call.</li>
            <li>For typed functions, returned value is assigned to a variable or expression.</li>
            <li>For void functions, return only controls flow.</li>
          </ul>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm font-semibold text-text">Internal flow rule</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              <code>call function -&gt; execute until return -&gt; jump back to caller -&gt; continue next line</code>
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">What the CPU does conceptually</p>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
              <li>Store the caller position (where execution should return).</li>
              <li>Run function statements in order.</li>
              <li>On <code>return</code>, stop function and restore caller position.</li>
              <li>Continue caller from the next statement after the function call.</li>
            </ol>
          </div>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Real-world embedded use cases</p>
            <ul className="mt-2 space-y-2 text-sm leading-6 text-text/80">
              <li>Battery check: return early if voltage is too low.</li>
              <li>Sensor read: return default value if sensor data is invalid.</li>
              <li>Motor control: return immediately if safety pin indicates fault.</li>
              <li>Network send: return false if connection is not ready.</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with return
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Missing return value in non-void function.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Adding unreachable code after return inside same block.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing return with break in loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Overusing early returns without clear conditions.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for return
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Return early for invalid inputs to reduce nesting.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Ensure all control paths in non-void functions return a value.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use descriptive function names to make return intent clear.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep return logic simple and consistent.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Avoid too many scattered return points if they reduce readability.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Add one more guard return in <code>normalizeLevel()</code> for value <code>== 0</code>.</li>
            <li>Modify <code>blinkIfValid()</code> to return early if level is below 50.</li>
            <li>Create a new <code>bool isValidLevel(int)</code> helper that returns true/false.</li>
            <li>Log caller flow before and after function calls to observe return behavior.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and practice function-level exits with return.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingReturnStatementLesson.simulatorExampleId}`}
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
