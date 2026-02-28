import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCompoundRemainderOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int cycleIndex = 0;
int cycleMod = 3;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  cycleIndex += 1;
  cycleIndex %= cycleMod;

  if (cycleIndex == 0) {
    digitalWrite(LED_PIN, HIGH);
    delay(400);
    digitalWrite(LED_PIN, LOW);
    delay(400);
    Serial.println("Cycle event: LED blink");
  } else {
    delay(200);
    Serial.println("No blink this cycle");
  }
}`;

export default function UsingCompoundRemainderOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingCompoundRemainderOperatorLesson.title}
          subtitle={usingCompoundRemainderOperatorLesson.subtitle}
          lessonNumber={usingCompoundRemainderOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the compound remainder operator (%=) does.",
            "Use %= to keep numbers inside a repeating range.",
            "Compare %= with writing % and = separately.",
            "Apply %= inside loops for periodic events.",
            "Avoid common errors such as using 0 as divisor.",
            "Read real loop states and predict when events will fire."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Compound Remainder Operator (%=)
              </h3>
              <p className="mt-2">
                The <code>%=</code> operator calculates remainder and stores the new remainder value
                back into the same variable.
              </p>
              <p className="mt-2">
                It is a short way to write <code>value = value % divisor</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Compound Remainder Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`index %= 3;
counter %= maxCount;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How %= Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read current variable value.</li>
                <li>Compute remainder after division by right-side value.</li>
                <li>Store remainder into the same variable.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Quick numeric view: if <code>value</code> is 10 and divisor is 3, then remainder is
                1, so <code>value %= 3</code> makes <code>value</code> become 1.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Updating Variables with %=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>index %= 4</code> keeps index between 0 and 3.</li>
                <li><code>stepCount %= 10</code> makes a repeating 0-9 counter.</li>
                <li><code>phase %= 2</code> toggles between two states.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">%= vs % and = (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x = x % 3</code> and <code>x %= 3</code> produce the same result.</li>
                <li><code>%=</code> is shorter and easier to read in loop updates.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`x = x % 3;   // long form
x %= 3;      // compound form`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using %= in Loops</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In loops, <code>%=</code> is useful for repeating patterns. It keeps values wrapped
                in a fixed range instead of growing forever.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real embedded examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li>Blink LED every third loop cycle.</li>
                  <li>Rotate through 3 menu pages: 0 -&gt; 1 -&gt; 2 -&gt; 0.</li>
                  <li>Repeat sensor sampling slots in fixed windows.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use %=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Wrap-around counters.</li>
                <li>Periodic actions (every N cycles).</li>
                <li>Index control inside fixed-size ranges.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Data Type Notes</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>%</code> and <code>%=</code> are intended for integer types.</li>
                <li>For <code>int</code> values, results stay in integer range only.</li>
                <li>If divisor is positive, result stays between 0 and divisor-1 in this lesson flow.</li>
                <li>Use clear integer variables for counters and phase indexes.</li>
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
                This sketch uses %= to repeat a cycle index and blink LED at a fixed interval.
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
            <li><code>cycleIndex</code> increases each loop to track progression.</li>
            <li><code>cycleIndex %= cycleMod</code> wraps value back into 0..2 range.</li>
            <li>When remainder becomes 0, LED blink event runs.</li>
            <li>For remainder 1 or 2, code takes the non-blink path.</li>
            <li>Serial messages show whether current cycle triggered the event.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of a traffic signal timer with 3 phases. After phase 2, it returns to phase 0
              again. This repeating wrap behavior is exactly what <code>%=</code> helps build.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Variable value is loaded from memory.</li>
            <li>Division remainder operation is executed.</li>
            <li>Only remainder is kept, quotient is discarded.</li>
            <li>Remainder is written back to the same variable.</li>
            <li>Next loop uses wrapped value for periodic decisions.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[560px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Loop</th>
                  <th className="py-2 pr-3 font-semibold">After +1</th>
                  <th className="py-2 pr-3 font-semibold">After %= 3</th>
                  <th className="py-2 font-semibold">LED Event</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2">No</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2">No</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">3</td>
                  <td className="py-2 pr-3">3</td>
                  <td className="py-2 pr-3">0</td>
                  <td className="py-2">Yes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with %=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using 0 as divisor (invalid operation).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting %= to return quotient instead of remainder.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using float variables with % (remainder operator is for integers).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Choosing wrong modulus value and getting unexpected cycle length.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for %=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>cycleIndex</code> and <code>cycleMod</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always ensure divisor is greater than zero.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial logs to verify repeating pattern during practice.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Combine %= with if conditions for clean periodic events.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep modulus value in a named variable so lesson edits stay simple.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>cycleMod</code> from 3 to 4 and check when blink occurs.</li>
            <li>Print <code>cycleIndex</code> before and after <code>%=</code> in each loop.</li>
            <li>Trigger a second event when <code>cycleIndex == 2</code> and compare patterns.</li>
            <li>Try a larger modulus (like 7) and verify periodic timing logic.</li>
          </ol>
        </section>

        {usingCompoundRemainderOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how <code>%=</code> creates repeating
                  cycle behavior in the loop.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCompoundRemainderOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-compound-division-operator"
          nextHref="/lessons/operators/using-compound-bitwise-and-operator"
        />
      </div>
    </main>
  );
}
