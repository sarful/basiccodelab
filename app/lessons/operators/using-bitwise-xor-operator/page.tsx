import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingBitwiseXorOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

byte flags = 0b00000000;
const byte LED_TOGGLE_MASK = 0b00000001;
const byte LOG_TOGGLE_MASK = 0b00000100;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags = flags ^ LED_TOGGLE_MASK;
  flags = flags ^ LOG_TOGGLE_MASK;

  byte ledBit = flags & LED_TOGGLE_MASK;
  byte logBit = flags & LOG_TOGGLE_MASK;

  if (ledBit) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  if (logBit) {
    Serial.print("flags=");
    Serial.print(flags, BIN);
    Serial.print(", ledBit=");
    Serial.print(ledBit ? 1 : 0);
    Serial.print(", logBit=");
    Serial.println(logBit ? 1 : 0);
  }

  delay(600);
}`;

export default function UsingBitwiseXorOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingBitwiseXorOperatorLesson.title}
          subtitle={usingBitwiseXorOperatorLesson.subtitle}
          lessonNumber={usingBitwiseXorOperatorLesson.lessonNumber}
          totalLessons={58}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what bitwise XOR (^) does at bit level.",
            "Read XOR truth-table output and predict bit results quickly.",
            "Use XOR masks to toggle selected bits without changing others.",
            "Compare XOR with logical operators and avoid mixing intent.",
            "Apply XOR in practical embedded state-flip patterns."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Bitwise XOR Operator (^)
              </h3>
              <p className="mt-2">
                The <code>^</code> operator compares each bit pair and returns 1 only when bits are
                different.
              </p>
              <p className="mt-2">
                Same bits produce 0. Different bits produce 1. This makes XOR very useful for
                toggling.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Bitwise XOR Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = valueA ^ valueB;
flags = flags ^ MASK;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How ^ Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Convert both values to binary.</li>
                <li>Compare each bit position.</li>
                <li>If bits are different, output bit is 1.</li>
                <li>If bits are same, output bit is 0.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Example: <code>0b1010 ^ 0b1100 = 0b0110</code>.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Bitwise Truth Table</h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">A</th>
                      <th className="py-2 pr-3 font-semibold">B</th>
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

            <div>
              <h3 className="text-lg font-semibold text-text">Using ^ with Bit Masks</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                XOR with a mask flips selected bits:
              </p>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Mask bit = 1: target bit toggles.</li>
                <li>Mask bit = 0: target bit stays unchanged.</li>
              </ul>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`flags = flags ^ 0b00000001; // toggle bit 0
flags = flags ^ 0b00000001; // toggle back`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">
                ^ vs Logical Operators (Comparison)
              </h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Operator</th>
                      <th className="py-2 pr-3 font-semibold">Works on</th>
                      <th className="py-2 font-semibold">Use case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>^</code></td>
                      <td className="py-2 pr-3">Integer bits</td>
                      <td className="py-2">Toggle/compare bit differences</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>&amp;&amp;</code></td>
                      <td className="py-2 pr-3">Boolean conditions</td>
                      <td className="py-2">Logical AND in if/else</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>||</code></td>
                      <td className="py-2 pr-3">Boolean conditions</td>
                      <td className="py-2">Logical OR in if/else</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use ^</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Toggling LEDs/features in one instruction.</li>
                <li>Comparing which bits changed between two values.</li>
                <li>Implementing compact state flip logic in embedded systems.</li>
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
                This sketch toggles LED and logging bits with XOR, then reads current bit states.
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
            <li><code>flags</code> starts with all bits 0.</li>
            <li><code>flags ^ LED_TOGGLE_MASK</code> flips bit 0 every loop.</li>
            <li><code>flags ^ LOG_TOGGLE_MASK</code> flips bit 2 every loop.</li>
            <li><code>ledBit</code> and <code>logBit</code> read current bit states with AND masks.</li>
            <li>LED output uses the current value of <code>ledBit</code>.</li>
            <li>Serial prints debug details only when <code>logBit</code> is active.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU loads current flags and XOR mask.</li>
            <li>ALU compares each bit pair with XOR rule.</li>
            <li>Selected bits are toggled in result.</li>
            <li>Updated flags are written back to memory.</li>
            <li>Bit masks read back toggled bits for control flow.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[620px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Operation</th>
                  <th className="py-2 pr-3 font-semibold">Before</th>
                  <th className="py-2 pr-3 font-semibold">After</th>
                  <th className="py-2 font-semibold">Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>flags ^ 00000001</code></td>
                  <td className="py-2 pr-3">00000000</td>
                  <td className="py-2 pr-3">00000001</td>
                  <td className="py-2">LED bit toggled ON</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>flags ^ 00000100</code></td>
                  <td className="py-2 pr-3">00000001</td>
                  <td className="py-2 pr-3">00000101</td>
                  <td className="py-2">Log bit toggled ON</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3"><code>same mask again</code></td>
                  <td className="py-2 pr-3">00000101</td>
                  <td className="py-2 pr-3">00000000</td>
                  <td className="py-2">Both bits toggled back OFF</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with ^
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Thinking <code>^</code> means exponent (power).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Toggling wrong bit due to incorrect mask value.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using XOR in boolean if-conditions when logical operators were intended.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting that applying same XOR mask twice restores original bits.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for ^
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear mask names like <code>LED_TOGGLE_MASK</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep XOR expressions simple and isolate bit checks in separate variables.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print binary values to verify which bits toggled.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document which bit each mask controls in comments/lesson notes.</span>
            </li>
          </ul>
        </section>

        {usingBitwiseXorOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe XOR bit toggling in each loop cycle.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingBitwiseXorOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/operators/using-bitwise-not-operator" />
      </div>
    </main>
  );
}
