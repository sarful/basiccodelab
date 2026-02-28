import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCompoundAdditionOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int blinkDelay = 200;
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
  blinkDelay += stepMs;

  if (blinkDelay > 800) {
    blinkDelay = 200;
  }

  Serial.print("cycleCount = ");
  Serial.print(cycleCount);
  Serial.print(", blinkDelay = ");
  Serial.println(blinkDelay);
}`;

export default function UsingCompoundAdditionOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingCompoundAdditionOperatorLesson.title}
          subtitle={usingCompoundAdditionOperatorLesson.subtitle}
          lessonNumber={usingCompoundAdditionOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the compound addition operator (+=) does.",
            "Use += to update variables cleanly.",
            "Compare += with using + and = separately.",
            "Use += in loop-based counters and timing logic.",
            "Understand how += affects variable state across repeated loop cycles.",
            "Avoid common mistakes with repeated additions."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Compound Addition Operator (+=)
              </h3>
              <p className="mt-2">
                The <code>+=</code> operator adds a value to a variable and stores the result back
                into the same variable.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Compound Addition Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`counter += 1;
delayMs += stepMs;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How += Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read the current variable value.</li>
                <li>Add the right-side value.</li>
                <li>Store the new total back into the same variable.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Updating Variables with +=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>count += 1</code> increments counters.</li>
                <li><code>sum += sensorValue</code> builds totals.</li>
                <li><code>blinkDelay += 50</code> changes timing progressively.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">+= vs + and = (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x = x + 5</code> and <code>x += 5</code> do the same update.</li>
                <li><code>+=</code> is shorter and easier to read in loops.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`x = x + 5;   // long form
x += 5;      // compound form`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using += in Loops</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In repeated loops, <code>+=</code> is commonly used for counters, totals, and step-based
                value changes.
              </p>
              <div className="mt-3 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Real embedded examples</p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                  <li><code>pulseCount += 1</code> each time an interrupt fires.</li>
                  <li><code>energySum += sample</code> for running average calculations.</li>
                  <li><code>pwmValue += 5</code> for smooth LED brightness ramping.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use +=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Counting events.</li>
                <li>Accumulating totals.</li>
                <li>Gradually changing timing or thresholds.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Loop State Table</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This shows how variables evolve when <code>+=</code> runs every loop cycle.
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
                      <td className="py-2 pr-3">200</td>
                      <td className="py-2">Initial values</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">After loop 1</td>
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2 pr-3">300</td>
                      <td className="py-2"><code>+=</code> applied once</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">After loop 2</td>
                      <td className="py-2 pr-3">2</td>
                      <td className="py-2 pr-3">400</td>
                      <td className="py-2"><code>+=</code> applied twice</td>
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
                This sketch uses += to increase a counter and blink delay after each cycle.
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
            <li><code>cycleCount</code> starts at 0 and tracks total loop cycles.</li>
            <li><code>blinkDelay</code> starts at 200 ms and controls LED ON/OFF timing.</li>
            <li><code>cycleCount += 1</code> increases the cycle counter each loop.</li>
            <li><code>blinkDelay += stepMs</code> makes blinking progressively slower.</li>
            <li>If delay gets too high, it resets to keep behavior readable.</li>
            <li>Serial output shows both values so you can verify updates.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of walking stairs: each step adds one floor to your current floor.
              <code>floor += 1</code> is a direct way to move upward from current state.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Current variable value is loaded from memory.</li>
            <li>Arithmetic addition is performed.</li>
            <li>Result is stored back to the same variable.</li>
            <li>Updated value is used in the next loop iteration.</li>
            <li>Repeated loops create a running progression pattern.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with +=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting variable initialization before using <code>+=</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using too large increments and causing unintended overflow.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Updating the wrong variable inside loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting reset conditions, causing values to grow beyond intended range.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for +=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names for counters and accumulators.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep increment step values in constants or clearly named variables.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print variable updates while debugging loop behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use boundary checks and reset logic when values should wrap.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep increments small and predictable for beginner-friendly debugging.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>stepMs</code> from 100 to 50 and observe slower growth.</li>
            <li>Print values before and after each <code>+=</code> line.</li>
            <li>Replace <code>cycleCount += 1</code> with <code>cycleCount += 2</code> and compare.</li>
            <li>Add a second counter for total LED ON events using <code>+=</code>.</li>
          </ol>
        </section>

        {usingCompoundAdditionOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how <code>+=</code> updates counters and delay values each cycle.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCompoundAdditionOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-not-equal-to-operator"
          nextHref="/lessons/operators/using-compound-subtraction-operator"
        />
      </div>
    </main>
  );
}
