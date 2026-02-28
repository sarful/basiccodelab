import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCompoundBitwiseOrOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

byte flags = 0b00000000;
const byte FLAG_LED_ENABLE = 0b00000001;
const byte FLAG_LOG_SERIAL = 0b00000100;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags |= FLAG_LED_ENABLE;
  flags |= FLAG_LOG_SERIAL;

  if (flags & FLAG_LED_ENABLE) {
    digitalWrite(LED_PIN, HIGH);
  }

  if (flags & FLAG_LOG_SERIAL) {
    Serial.print("flags = ");
    Serial.println(flags, BIN);
  }

  delay(500);
}`;

export default function UsingCompoundBitwiseOrOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingCompoundBitwiseOrOperatorLesson.title}
          subtitle={usingCompoundBitwiseOrOperatorLesson.subtitle}
          lessonNumber={usingCompoundBitwiseOrOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the compound bitwise OR operator (|=) does.",
            "Use |= to set selected bits while preserving existing bits.",
            "Compare |= with writing | and = separately.",
            "Apply |= with bit masks for embedded flag control.",
            "Avoid common confusion between bitwise and logical OR.",
            "Predict flag changes by reading binary transitions."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Compound Bitwise OR Operator (|=)
              </h3>
              <p className="mt-2">
                The <code>|=</code> operator applies bitwise OR and stores the result back into the
                same variable.
              </p>
              <p className="mt-2">
                It is a short way to write <code>value = value | mask</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Compound Bitwise OR Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`flags |= FLAG_ENABLE;
registerValue |= 0b00000100;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How |= Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read current bits from the variable.</li>
                <li>Read mask bits from the right side.</li>
                <li>Apply bitwise OR at each bit position.</li>
                <li>Store resulting bits back into the same variable.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Rule reminder: if either bit is 1, the result bit becomes 1.
              </p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Bit A</th>
                      <th className="py-2 pr-3 font-semibold">Bit B</th>
                      <th className="py-2 font-semibold">A | B</th>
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
                      <td className="py-2">1</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Updating Variables with |=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>flags |= 0b00000001</code> sets bit 0.</li>
                <li><code>flags |= 0b00000100</code> sets bit 2 without clearing others.</li>
                <li><code>config |= MODE_MASK</code> enables selected mode bits.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">|= vs | and = (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x = x | mask</code> and <code>x |= mask</code> are equivalent.</li>
                <li><code>|=</code> is shorter and clearer in repeated flag updates.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`x = x | mask;   // long form
x |= mask;      // compound form`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using |= with Bit Masks</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use mask bits with 1 where you want to set a bit. Bits with 0 in the mask stay unchanged.
              </p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Step</th>
                      <th className="py-2 pr-3 font-semibold">Original flags</th>
                      <th className="py-2 pr-3 font-semibold">Mask</th>
                      <th className="py-2 font-semibold">Result after |=</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">Enable LED</td>
                      <td className="py-2 pr-3"><code>00000000</code></td>
                      <td className="py-2 pr-3"><code>00000001</code></td>
                      <td className="py-2"><code>00000001</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Enable logging</td>
                      <td className="py-2 pr-3"><code>00000001</code></td>
                      <td className="py-2 pr-3"><code>00000100</code></td>
                      <td className="py-2"><code>00000101</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Data Type Notes</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Use integer types for bitwise operators (<code>byte</code>, <code>int</code>).</li>
                <li><code>byte</code> is easiest for beginner binary flag examples.</li>
                <li>Use mask widths that match your variable width to avoid confusion.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use |=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Enable one or more feature flags.</li>
                <li>Build composite status bits over time.</li>
                <li>Set specific configuration bits safely.</li>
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
                This sketch uses <code>|=</code> to enable LED and Serial flag bits.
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
            <li><code>flags</code> starts as zero, so no feature bits are active.</li>
            <li><code>flags |= FLAG_LED_ENABLE</code> sets bit 0 to enable LED behavior.</li>
            <li><code>flags |= FLAG_LOG_SERIAL</code> sets bit 2 for serial logging.</li>
            <li>Bit checks confirm enabled features and run matching behavior.</li>
            <li>Serial output prints the flag value in binary so updates are visible.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Current variable bits are loaded.</li>
            <li>Mask bits are loaded from the right side.</li>
            <li>Bitwise OR runs on each bit pair.</li>
            <li>Any bit with at least one 1 becomes 1 in result.</li>
            <li>Result is stored back into the same variable.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[560px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Loop</th>
                  <th className="py-2 pr-3 font-semibold">flags before</th>
                  <th className="py-2 pr-3 font-semibold">operations</th>
                  <th className="py-2 font-semibold">flags after</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3"><code>00000000</code></td>
                  <td className="py-2 pr-3"><code>|=00000001, |=00000100</code></td>
                  <td className="py-2"><code>00000101</code></td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3"><code>00000101</code></td>
                  <td className="py-2 pr-3"><code>|=00000001, |=00000100</code></td>
                  <td className="py-2"><code>00000101</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with |=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using logical <code>||</code> instead of bitwise <code>|</code>/<code>|=</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting <code>|=</code> to clear bits (it sets bits, does not clear them).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using wrong mask values and enabling unintended bits.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not inspecting binary output when debugging flags.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for |=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use named mask constants for readability.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use binary literals for teaching and debugging bit patterns.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print flags in binary to confirm which bits are set.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep flag-setting and flag-checking logic near each other for clarity.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Comment each mask purpose so future edits do not enable wrong bits.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Add a new mask bit for a second LED feature and set it with <code>|=</code>.</li>
            <li>Print flags before and after each <code>|=</code> update in binary format.</li>
            <li>Start flags with <code>00000010</code> and predict final value after both masks.</li>
            <li>Compare behavior of <code>|=</code> with long-form <code>flags = flags | mask</code>.</li>
          </ol>
        </section>

        {usingCompoundBitwiseOrOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how <code>|=</code> sets flag bits and
                  enables LED/Serial behaviors.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCompoundBitwiseOrOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-compound-bitwise-and-operator"
          nextHref="/lessons/operators/using-compound-bitwise-xor-operator"
        />
      </div>
    </main>
  );
}
