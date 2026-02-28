import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingBitwiseOrOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

byte flags = 0b00000000;
const byte FLAG_LED_ENABLE = 0b00000001;
const byte FLAG_LOG_SERIAL = 0b00000100;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  flags = flags | FLAG_LED_ENABLE;
  flags = flags | FLAG_LOG_SERIAL;

  if (flags & FLAG_LED_ENABLE) {
    digitalWrite(LED_PIN, HIGH);
  }

  if (flags & FLAG_LOG_SERIAL) {
    Serial.print("flags = ");
    Serial.println(flags, BIN);
  }

  delay(500);
}`;

export default function UsingBitwiseOrOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingBitwiseOrOperatorLesson.title}
          subtitle={usingBitwiseOrOperatorLesson.subtitle}
          lessonNumber={usingBitwiseOrOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what bitwise OR (|) does at the bit level.",
            "Use | to set bits in flags and masks.",
            "Read the bitwise truth table and predict results.",
            "Understand | vs || and avoid mixing them.",
            "Apply bit masks in practical Arduino code."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is the Bitwise OR Operator (|)</h3>
              <p className="mt-2">
                The <code>|</code> operator compares bits of two numbers position by position.
              </p>
              <p className="mt-2">
                If either bit is 1, the result bit becomes 1. Only 0|0 gives 0.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Bitwise OR Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = valueA | valueB;
flags = flags | FLAG_LED_ENABLE;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How | Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Convert both values into binary bits.</li>
                <li>Compare each bit column (left and right).</li>
                <li>Output 1 if at least one bit is 1.</li>
                <li>Combine all output bits into final number.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Bitwise Truth Table</h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[420px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">A</th>
                      <th className="py-2 pr-3 font-semibold">B</th>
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

            <div>
              <h3 className="text-lg font-semibold text-text">Using | with Bit Masks</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Bit masks let you store multiple ON/OFF options inside one variable called flags.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`flags = flags | FLAG_LED_ENABLE; // set LED bit
flags = flags | FLAG_LOG_SERIAL; // set log bit`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">| vs || (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>|</code> works on bits of integer values.</li>
                <li><code>||</code> works on boolean conditions in if/else logic.</li>
                <li>Use <code>|</code> for masks, <code>||</code> for decision conditions.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use |</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Setting configuration bits in flags.</li>
                <li>Combining multiple option bits into one value.</li>
                <li>Low-level register-style control patterns.</li>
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
                This sketch sets bit flags using <code>|</code> and checks flags to control LED and Serial.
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
            <li><code>flags</code> starts at all zero bits.</li>
            <li><code>flags = flags | FLAG_LED_ENABLE</code> sets LED enable bit to 1.</li>
            <li><code>flags = flags | FLAG_LOG_SERIAL</code> sets serial logging bit to 1.</li>
            <li>Bit checks decide if LED output and Serial printing should run.</li>
            <li>Serial prints flags in binary for clear visualization.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU loads both integer operands.</li>
            <li>Per-bit OR operation runs across all bits.</li>
            <li>Result bits are merged into one output integer.</li>
            <li>Output integer is written back to the target variable.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with |
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>||</code> where bitwise <code>|</code> was needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using decimal masks without checking actual bit pattern.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming <code>|</code> clears bits (it only sets bits to 1 where needed).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for |
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Define named masks like <code>FLAG_LED_ENABLE</code> for readability.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use binary literals to make bit intent clear.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print values in binary while debugging bit operations.</span>
            </li>
          </ul>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and inspect how bit flags change with bitwise OR.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingBitwiseOrOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-bitwise-and-operator"
          nextHref="/lessons/operators/using-bitwise-xor-operator"
        />
      </div>
    </main>
  );
}
