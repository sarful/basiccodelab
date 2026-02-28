import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCompoundBitwiseXorOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

byte flags = 0b00000001;
const byte TOGGLE_LED_BIT = 0b00000001;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags ^= TOGGLE_LED_BIT;

  if (flags & TOGGLE_LED_BIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("LED bit is ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("LED bit is OFF");
  }

  delay(500);
}`;

export default function UsingCompoundBitwiseXorOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingCompoundBitwiseXorOperatorLesson.title}
          subtitle={usingCompoundBitwiseXorOperatorLesson.subtitle}
          lessonNumber={usingCompoundBitwiseXorOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the compound bitwise XOR operator (^=) does.",
            "Use ^= to toggle selected bits without affecting others.",
            "Compare ^= with writing ^ and = separately.",
            "Apply ^= with masks for ON/OFF bit toggling logic.",
            "Avoid common confusion between bitwise XOR and logical operations.",
            "Predict bit transitions across repeated loop cycles."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Compound Bitwise XOR Operator (^=)
              </h3>
              <p className="mt-2">
                The <code>^=</code> operator applies bitwise XOR and stores the result back into
                the same variable.
              </p>
              <p className="mt-2">
                It is a short way to write <code>value = value ^ mask</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Compound Bitwise XOR Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`flags ^= TOGGLE_MASK;
registerValue ^= 0b00000001;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How ^= Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read current bits from the variable.</li>
                <li>Read mask bits from the right side.</li>
                <li>Apply XOR per bit position.</li>
                <li>Store updated bits back into the variable.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/80">
                XOR rule: equal bits become 0, different bits become 1.
              </p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Bit A</th>
                      <th className="py-2 pr-3 font-semibold">Bit B</th>
                      <th className="py-2 font-semibold">A ^ B</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2">0</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2">1</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2">1</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2">0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Updating Variables with ^=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>flags ^= 0b00000001</code> toggles bit 0 each time.</li>
                <li><code>state ^= modeMask</code> flips selected state bits.</li>
                <li><code>ledFlags ^= BLINK_MASK</code> quickly alternates LED pattern bits.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">^= vs ^ and = (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x = x ^ mask</code> and <code>x ^= mask</code> are equivalent.</li>
                <li><code>^=</code> is shorter and clearer for toggle logic.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`x = x ^ mask;   // long form
x ^= mask;      // compound form`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using ^= with Bit Masks</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Mask bit 1 flips a target bit. Mask bit 0 leaves the target bit unchanged.
              </p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Step</th>
                      <th className="py-2 pr-3 font-semibold">Original flags</th>
                      <th className="py-2 pr-3 font-semibold">Mask</th>
                      <th className="py-2 font-semibold">Result after ^=</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">Toggle OFF</td>
                      <td className="py-2 pr-3"><code>00000001</code></td>
                      <td className="py-2 pr-3"><code>00000001</code></td>
                      <td className="py-2"><code>00000000</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Toggle ON</td>
                      <td className="py-2 pr-3"><code>00000000</code></td>
                      <td className="py-2 pr-3"><code>00000001</code></td>
                      <td className="py-2"><code>00000001</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Data Type Notes</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Use integer types for bitwise operations (<code>byte</code>, <code>int</code>).</li>
                <li><code>byte</code> is best for beginner 8-bit flag demonstrations.</li>
                <li>Use a mask with exact target bits to avoid accidental flips.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use ^=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Toggle ON/OFF bits in flag variables.</li>
                <li>Alternate state in loop cycles.</li>
                <li>Flip specific configuration bits for testing.</li>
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
                This sketch uses <code>^=</code> to toggle the LED flag bit each loop.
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
            <li><code>flags</code> starts with bit 0 ON.</li>
            <li><code>flags ^= TOGGLE_LED_BIT</code> flips bit 0 each loop cycle.</li>
            <li>If bit 0 is ON, LED is turned ON and a Serial message is printed.</li>
            <li>If bit 0 is OFF, LED is turned OFF and the OFF message is printed.</li>
            <li>This creates a clean alternating toggle behavior.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Current flags value is loaded.</li>
            <li>XOR operation compares each bit with mask bits.</li>
            <li>Selected mask bits flip matching target bits.</li>
            <li>Updated result is stored back into flags.</li>
            <li>Branching logic reads the updated flag value.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[560px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Loop</th>
                  <th className="py-2 pr-3 font-semibold">flags before</th>
                  <th className="py-2 pr-3 font-semibold">operation</th>
                  <th className="py-2 font-semibold">flags after</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3"><code>00000001</code></td>
                  <td className="py-2 pr-3"><code>^= 00000001</code></td>
                  <td className="py-2"><code>00000000</code></td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3"><code>00000000</code></td>
                  <td className="py-2 pr-3"><code>^= 00000001</code></td>
                  <td className="py-2"><code>00000001</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with ^=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>^=</code> when you wanted to always set a bit (use <code>|=</code> instead).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using wrong mask and flipping unintended bits.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing XOR logic with boolean expectations from logical operators.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not logging bit values while testing toggle behavior.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for ^=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use named toggle masks like <code>TOGGLE_LED_BIT</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep masks narrow and explicit to avoid accidental flips.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print values in binary when validating bit operations.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Comment which features each bit controls.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log before/after bit values in early tests to confirm toggling.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change mask to <code>0b00000011</code> and observe two-bit toggling behavior.</li>
            <li>Print <code>flags</code> in binary before and after each <code>^=</code> operation.</li>
            <li>Start from <code>00000101</code> and predict next four loop states.</li>
            <li>Compare toggle behavior of <code>^=</code> vs always-set behavior of <code>|=</code>.</li>
          </ol>
        </section>

        {usingCompoundBitwiseXorOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how <code>^=</code> toggles the selected
                  bit between ON and OFF states.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCompoundBitwiseXorOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-compound-bitwise-or-operator"
          nextHref="/lessons/operators/using-increment-operator"
        />
      </div>
    </main>
  );
}
