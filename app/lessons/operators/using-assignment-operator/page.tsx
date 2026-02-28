import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingAssignmentOperatorLesson } from "@/content/lessons";

const codeExample = `int blinkDelay = 500;
int blinkCount = 0;
int totalDelay = 0;

void setup() {
  pinMode(2, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(2, HIGH);
  delay(blinkDelay);
  digitalWrite(2, LOW);
  delay(blinkDelay);

  blinkCount = blinkCount + 1;
  totalDelay = blinkCount * blinkDelay;

  Serial.print("Count = ");
  Serial.println(blinkCount);
  Serial.print("Total delay = ");
  Serial.println(totalDelay);
}`;

export default function UsingAssignmentOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingAssignmentOperatorLesson.title}
          subtitle={usingAssignmentOperatorLesson.subtitle}
          lessonNumber={usingAssignmentOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the assignment operator (=) does.",
            "Write correct assignment syntax in Arduino.",
            "Differentiate initialization and later assignment.",
            "Use assignment with expressions and updates.",
            "Avoid confusing = and == in conditions."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Assignment Operator (=)
              </h3>
              <p className="mt-2">
                The <code>=</code> operator stores a value into a variable.
              </p>
              <p className="mt-2">
                Think of it as putting a value into a labeled box in memory.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Assignment Operator Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`variableName = value;
variableName = expression;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How = Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Right side is evaluated first.</li>
                <li>The resulting value is written to the left-side variable.</li>
                <li>Old variable value is replaced by the new value.</li>
              </ol>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[540px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Statement</th>
                      <th className="py-2 pr-3 font-semibold">Before</th>
                      <th className="py-2 font-semibold">After</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>x = 5;</code></td>
                      <td className="py-2 pr-3"><code>x</code> unknown or old value</td>
                      <td className="py-2"><code>x</code> becomes 5</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>x = x + 1;</code></td>
                      <td className="py-2 pr-3"><code>x = 5</code></td>
                      <td className="py-2"><code>x</code> becomes 6</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>total = x * 10;</code></td>
                      <td className="py-2 pr-3"><code>x = 6</code></td>
                      <td className="py-2"><code>total</code> becomes 60</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Variable Initialization vs Assignment</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Initialization creates a variable and gives first value:
                  <code> int x = 5;</code>
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Assignment updates an existing variable: <code>x = 10;</code>
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Updating Variable Values</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  You can keep changing values in <code>loop()</code> to track counters, delays, and states.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">= vs == (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>=</code> assigns a value.</li>
                <li><code>==</code> checks whether two values are equal.</li>
                <li>Using <code>=</code> inside an <code>if</code> by mistake causes logic bugs.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Assignment with Expressions</h3>
              <pre className="mt-2 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`int a = 5;
int b = 3;
int c = a + b;   // c becomes 8
int d = c * 2;   // d becomes 16`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use =</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Store initial pin numbers, counters, and delays</li>
                <li>Update values after each loop iteration</li>
                <li>Save results from calculations and sensor reads</li>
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
                This example uses assignment to track blink count and calculated total delay.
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
            <li><code>blinkDelay = 500</code> sets the delay value.</li>
            <li><code>blinkCount = 0</code> starts a counter from zero.</li>
            <li><code>blinkCount = blinkCount + 1</code> updates the counter each cycle.</li>
            <li><code>totalDelay = blinkCount * blinkDelay</code> stores calculation result.</li>
            <li>Serial prints confirm updated values each loop.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Practical real-life view</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Imagine a notebook where you update a daily step count. Assignment works the same way:
              you replace the old number with a new number every time data changes.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li>CPU evaluates right-hand expression first.</li>
            <li>Result is written into variable memory location.</li>
            <li>Previous value is overwritten.</li>
            <li>Next statements use the updated variable value.</li>
          </ul>
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm font-semibold text-text">Internal flow rule</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              <code>evaluate right side -&gt; compute result -&gt; store left variable -&gt; continue next line</code>
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Memory concept (beginner)</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Variables point to memory cells. Assignment writes a new value into that cell,
              so later lines read the updated value, not the old one.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with =
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>=</code> instead of <code>==</code> inside conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assigning values before variable declaration.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming assignment compares values (it does not).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using a variable before giving it a valid assigned value.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Writing very complex expressions in one line and making debugging harder.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for =
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear variable names before assignment.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Initialize variables with safe defaults.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Double-check <code>=</code> vs <code>==</code> in <code>if</code> lines.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep assignments simple and readable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Break long expressions into small assigned steps for easier debug.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print updated variables with Serial while learning program flow.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>blinkDelay = 500</code> to <code>blinkDelay = 300</code> and observe output.</li>
            <li>Add <code>int totalCycles = 0;</code> then assign <code>totalCycles = blinkCount;</code>.</li>
            <li>Write one wrong example using <code>=</code> inside <code>if</code>, then fix it to <code>==</code>.</li>
            <li>Create <code>int averageDelay = totalDelay / blinkCount;</code> after count is greater than 0.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and observe variables while stepping through examples.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingAssignmentOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter nextHref="/lessons/operators/using-addition-operator" />
      </div>
    </main>
  );
}
