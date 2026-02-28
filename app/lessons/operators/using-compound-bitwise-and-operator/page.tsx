import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCompoundBitwiseAndOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

byte flags = 0b00000111;
const byte KEEP_LED_BIT = 0b00000001;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags &= KEEP_LED_BIT;

  if (flags & KEEP_LED_BIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("LED bit kept");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("LED bit cleared");
  }

  delay(600);
}`;

export default function UsingCompoundBitwiseAndOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingCompoundBitwiseAndOperatorLesson.title}
          subtitle={usingCompoundBitwiseAndOperatorLesson.subtitle}
          lessonNumber={usingCompoundBitwiseAndOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the compound bitwise AND operator (&=) does.",
            "Use &= to keep selected bits and clear unwanted bits.",
            "Compare &= with writing & and = separately.",
            "Apply &= with bit masks in embedded-style flag handling.",
            "Avoid common mistakes when mixing bitwise and logical operators.",
            "Read bit-pattern transitions and predict final flag values."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Compound Bitwise AND Operator (&=)
              </h3>
              <p className="mt-2">
                The <code>&=</code> operator applies bitwise AND to a variable and stores the result
                back into that same variable.
              </p>
              <p className="mt-2">
                It is a short form of <code>value = value &amp; mask</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Compound Bitwise AND Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`flags &= mask;
registerValue &= 0b00001111;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How &= Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read current value bits from the left variable.</li>
                <li>Read mask bits from the right side.</li>
                <li>Apply bitwise AND for each bit position.</li>
                <li>Store final bits back into the left variable.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Rule reminder: only <code>1 &amp; 1</code> produces 1. All other bit pairs produce 0.
              </p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Bit A</th>
                      <th className="py-2 pr-3 font-semibold">Bit B</th>
                      <th className="py-2 font-semibold">A &amp; B</th>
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
                      <td className="py-2">0</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">1</td>
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2">0</td>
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
              <h3 className="text-lg font-semibold text-text">Updating Variables with &=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>flags &amp;= 0b00001111</code> keeps lower 4 bits only.</li>
                <li><code>state &amp;= ENABLE_MASK</code> keeps allowed state bits.</li>
                <li><code>value &amp;= 0xFF</code> limits value to lowest 8 bits.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">&= vs & and = (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>x = x &amp; mask</code> and <code>x &amp;= mask</code> are equivalent.</li>
                <li><code>&amp;=</code> is shorter and clearer inside repeated updates.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3 text-xs text-text">
                <code>{`x = x & mask;   // long form
x &= mask;      // compound form`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using &= with Bit Masks</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Bit masks are patterns that tell which bits to keep (mask bit 1) and which bits to
                clear (mask bit 0).
              </p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Step</th>
                      <th className="py-2 pr-3 font-semibold">Original flags</th>
                      <th className="py-2 pr-3 font-semibold">Mask</th>
                      <th className="py-2 font-semibold">Result after &amp;=</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">Keep bit 0 only</td>
                      <td className="py-2 pr-3"><code>00000111</code></td>
                      <td className="py-2 pr-3"><code>00000001</code></td>
                      <td className="py-2"><code>00000001</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Keep low nibble</td>
                      <td className="py-2 pr-3"><code>10110110</code></td>
                      <td className="py-2 pr-3"><code>00001111</code></td>
                      <td className="py-2"><code>00000110</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Data Type Notes</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Use integer types (<code>byte</code>, <code>int</code>, <code>unsigned int</code>) with bitwise operators.</li>
                <li><code>byte</code> is beginner-friendly for 8-bit flag demonstrations.</li>
                <li>Choose mask width to match the variable width for predictable results.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use &=</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Clear specific bits while preserving selected bits.</li>
                <li>Apply safety masks before using flags in logic.</li>
                <li>Work with low-level register-like values.</li>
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
                This sketch uses <code>&amp;=</code> with a mask to keep only the LED flag bit.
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
            <li><code>flags</code> starts with three low bits set (<code>00000111</code>).</li>
            <li><code>flags &amp;= KEEP_LED_BIT</code> keeps only bit 0 and clears others.</li>
            <li><code>flags &amp; KEEP_LED_BIT</code> checks if kept bit is still active.</li>
            <li>If active, LED turns ON and Serial prints kept-bit message.</li>
            <li>If not active, LED turns OFF and Serial prints cleared-bit message.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU loads left variable bits and mask bits.</li>
            <li>Bitwise AND runs per bit position.</li>
            <li>Bits paired with mask 0 are cleared to 0.</li>
            <li>Bits paired with mask 1 keep original bit values.</li>
            <li>Final bit result is written back to the same variable.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[560px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Loop</th>
                  <th className="py-2 pr-3 font-semibold">flags before</th>
                  <th className="py-2 pr-3 font-semibold">mask</th>
                  <th className="py-2 font-semibold">flags after &amp;=</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3"><code>00000111</code></td>
                  <td className="py-2 pr-3"><code>00000001</code></td>
                  <td className="py-2"><code>00000001</code></td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3"><code>00000001</code></td>
                  <td className="py-2 pr-3"><code>00000001</code></td>
                  <td className="py-2"><code>00000001</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with &=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using logical <code>&amp;&amp;</code> instead of bitwise <code>&amp;</code> or <code>&amp;=</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using the wrong mask and clearing bits unintentionally.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming <code>&amp;=</code> sets bits; it mostly clears unwanted bits.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not printing/debugging bit patterns during first tests.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for &=
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Define named masks like <code>KEEP_LED_BIT</code> for readability.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use binary literals when teaching or debugging bit logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log values in Serial to confirm mask behavior before integration.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep bit operations in small helper steps for beginner clarity.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document mask meaning near declarations to avoid wrong-bit bugs.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change mask to <code>0b00000011</code> and observe which bits remain.</li>
            <li>Print <code>flags</code> as binary before and after <code>&amp;=</code>.</li>
            <li>Add another flag bit and design a mask that keeps exactly two bits.</li>
            <li>Try clearing only bit 0 by combining other masks and compare behavior.</li>
          </ol>
        </section>

        {usingCompoundBitwiseAndOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold tracking-tight text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how <code>&amp;=</code> masks bits to
                  keep only selected flags.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCompoundBitwiseAndOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter
          prevHref="/lessons/operators/using-compound-remainder-operator"
          nextHref="/lessons/operators/using-compound-bitwise-or-operator"
        />
      </div>
    </main>
  );
}
