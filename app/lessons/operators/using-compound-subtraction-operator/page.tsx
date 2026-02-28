import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCompoundSubtractionOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int blinkDelay = 900;
int stepMs = 100;
int cycleCount = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(blinkDelay);
  digitalWrite(LED_PIN, LOW);
  delay(blinkDelay);

  cycleCount += 1;
  blinkDelay -= stepMs;

  if (blinkDelay < 200) {
    blinkDelay = 900;
  }

  Serial.print("cycleCount = ");
  Serial.print(cycleCount);
  Serial.print(", blinkDelay = ");
  Serial.println(blinkDelay);
}`;

export default function UsingCompoundSubtractionOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingCompoundSubtractionOperatorLesson.title}
          subtitle={usingCompoundSubtractionOperatorLesson.subtitle}
          lessonNumber={usingCompoundSubtractionOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the compound subtraction operator (-=) does.",
            "Use -= to update variables cleanly in one step.",
            "Compare -= with using - and = separately.",
            "Use -= in loop-based countdown and timing logic.",
            "Understand how -= changes variable state across repeated loop cycles.",
            "Avoid common mistakes when repeatedly subtracting values."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Compound Subtraction Operator (-=)
              </h3>
              <p className="mt-2">
                The <code>-=</code> operator subtracts a value from a variable and stores the result
                back into that same variable.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Compound Subtraction Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`counter -= 1;
delayMs -= stepMs;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How -= Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read the current variable value.</li>
                <li>Subtract the right-side value.</li>
                <li>Store the new result back into the same variable.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Updating Variables with -=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>count -= 1</code> for countdown loops.</li>
                <li><code>budget -= cost</code> for remaining resources.</li>
                <li><code>blinkDelay -= 50</code> to speed up blink timing gradually.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">-= vs - and = (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x = x - 5</code> and <code>x -= 5</code> do the same update.</li>
                <li><code>-=</code> keeps loop update lines shorter and cleaner.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`x = x - 5;   // long form
x -= 5;      // compound form`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using -= in Loops</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In repeated loops, <code>-=</code> is useful for decreasing counters, timers,
                and step-down values.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real embedded examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>remainingSeconds -= 1</code> in a countdown timer.</li>
                  <li><code>batteryPercent -= drainRate</code> in power simulations.</li>
                  <li><code>pwmValue -= 10</code> for smooth fade-out control.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use -=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Countdown logic.</li>
                <li>Reducing limits over time.</li>
                <li>Step-down control for delays and thresholds.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Loop State Table</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This shows how values change when <code>-=</code> runs every loop.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Cycle</th>
                      <th className="py-2 pr-3 font-semibold">cycleCount</th>
                      <th className="py-2 pr-3 font-semibold">blinkDelay</th>
                      <th className="py-2 font-semibold">Update</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">Start</td>
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2 pr-3">900</td>
                      <td className="py-2">Initial values</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">After loop 1</td>
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2 pr-3">800</td>
                      <td className="py-2"><code>-=</code> applied once</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">After loop 2</td>
                      <td className="py-2 pr-3">2</td>
                      <td className="py-2 pr-3">700</td>
                      <td className="py-2"><code>-=</code> applied twice</td>
                    </tr>
                  </tbody>
                </table>
              </div>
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
                This sketch uses -= to reduce blink delay after each cycle.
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
            <li><code>blinkDelay</code> starts high (900 ms) and controls blink speed.</li>
            <li><code>cycleCount += 1</code> tracks loop progress every cycle.</li>
            <li><code>blinkDelay -= stepMs</code> reduces delay in fixed steps.</li>
            <li>As delay gets smaller, blink becomes faster.</li>
            <li>When delay goes below minimum threshold, it resets to 900.</li>
            <li>Serial output confirms each update in real time.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of a countdown clock where each second decreases remaining time:
              <code>secondsLeft -= 1</code>. The value moves downward every tick.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Current variable value is loaded from memory.</li>
            <li>Subtraction is performed with right-side operand.</li>
            <li>Result is written back to the same variable.</li>
            <li>Updated value is used in the next loop cycle.</li>
            <li>Repeated loops create a continuous step-down pattern.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with -=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using uninitialized variables before applying <code>-=</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Subtracting too much and creating negative or invalid values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting lower-bound reset logic in repeated loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using decrement steps that are too large for smooth transitions.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for -=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names for decreasing counters and timers.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Set safe minimum bounds before values go too low.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log updated values with Serial while validating loop behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep decrement steps in named variables like <code>stepMs</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Define and enforce a clear minimum boundary for safe operation.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>stepMs</code> from 100 to 50 and compare blink speed change.</li>
            <li>Print values before and after <code>blinkDelay -= stepMs</code>.</li>
            <li>Set reset threshold to 300 instead of 200 and observe behavior.</li>
            <li>Add a second variable that counts how many resets happened.</li>
          </ol>
        </section>

        {usingCompoundSubtractionOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how <code>-=</code> decreases loop values each cycle.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCompoundSubtractionOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-compound-addition-operator"
          nextHref="/lessons/operators/using-compound-multiplication-operator"
        />
      </div>
    </main>
  );
}
