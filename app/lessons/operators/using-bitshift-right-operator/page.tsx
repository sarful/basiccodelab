import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingBitshiftRightOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

byte ledMask = 0b00000001;
int rawSensor = 128;
int stepIndex = 0;
byte flags = 0b10110000;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int shiftedValue = rawSensor >> stepIndex;
  int dividedValue = rawSensor / (1 << stepIndex);
  byte extractedBit = (flags >> 4) & 0b00000001;

  if (shiftedValue & ledMask) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("stepIndex=");
  Serial.print(stepIndex);
  Serial.print(", shiftedValue=");
  Serial.print(shiftedValue, BIN);
  Serial.print(", dividedValue=");
  Serial.print(dividedValue);
  Serial.print(", extractedBit=");
  Serial.println(extractedBit);

  delay(500);

  stepIndex = stepIndex + 1;
  if (stepIndex > 4) {
    stepIndex = 0;
  }
}`;

export default function UsingBitshiftRightOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingBitshiftRightOperatorLesson.title}
          subtitle={usingBitshiftRightOperatorLesson.subtitle}
          lessonNumber={usingBitshiftRightOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what right shift (>>) does at bit level.",
            "Read and predict right-shift results in binary and decimal forms.",
            "Compare >> with divide-by-2 behavior and know where differences appear.",
            "Use >> with masks to extract specific bit values from flags.",
            "Understand signed vs unsigned shift behavior for safer embedded code.",
            "Avoid common sign, width, and invalid shift-count mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Right Shift Operator (&gt;&gt;)
              </h3>
              <p className="mt-2">
                The <code>&gt;&gt;</code> operator moves bits to the right by a shift count.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Right Shift Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = value >> shiftCount;
int x = 32 >> 2; // x = 8`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How &gt;&gt; Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read current binary value.</li>
                <li>Move all bits right by shift count.</li>
                <li>Low bits drop off from the right edge.</li>
                <li>Store the new reduced bit pattern.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Example: <code>20</code> in binary is <code>00010100</code>. After{" "}
                <code>20 &gt;&gt; 2</code>, it becomes <code>00000101</code> (which is 5).
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Bit Movement Concept</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`128      = 10000000
128 >> 1 = 01000000 (64)
128 >> 2 = 00100000 (32)
128 >> 3 = 00010000 (16)`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">
                &gt;&gt; vs Divide by 2 (Comparison)
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>value &gt;&gt; 1</code> often behaves like <code>value / 2</code>.</li>
                <li><code>value &gt;&gt; 2</code> often behaves like <code>value / 4</code>.</li>
                <li>
                  For signed negative values, behavior can differ by implementation, so use care.
                </li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[520px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Value</th>
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 font-semibold">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">64</td>
                      <td className="py-2 pr-3"><code>64 &gt;&gt; 1</code></td>
                      <td className="py-2">32</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">64</td>
                      <td className="py-2 pr-3"><code>64 / 2</code></td>
                      <td className="py-2">32</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">65</td>
                      <td className="py-2 pr-3"><code>65 &gt;&gt; 1</code></td>
                      <td className="py-2">32</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using &gt;&gt; with Bit Masks</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                You can move a target bit down to bit 0 and then test it with mask <code>1</code>.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`byte flags = 0b00101000;
byte target = (flags >> 3) & 0b00000001; // read original bit 3`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This pattern is very common in embedded work when reading packed status bits from
                sensors or protocol bytes.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Signed vs Unsigned Right Shift</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Unsigned values usually shift in zeros from the left.</li>
                <li>Signed negative values may keep the sign bit depending on compiler behavior.</li>
                <li>For clean bit extraction, prefer unsigned types like <code>byte</code> or <code>uint8_t</code>.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use &gt;&gt;</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Scaling down power-of-two values quickly.</li>
                <li>Extracting specific bits from flags/registers.</li>
                <li>Packing/unpacking bit-based protocols.</li>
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
                This sketch shifts a value right, compares it with divide-by-power-of-two logic,
                and uses a mask to control LED state.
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
            <li><code>shiftedValue = rawSensor &gt;&gt; stepIndex</code> reduces value by bit shift.</li>
            <li><code>dividedValue</code> shows the matching arithmetic pattern for comparison.</li>
            <li><code>extractedBit = (flags &gt;&gt; 4) &amp; 1</code> reads one selected flag bit.</li>
            <li><code>shiftedValue &amp; ledMask</code> checks lowest bit after shifting.</li>
            <li>LED turns ON when the lowest bit is 1, otherwise OFF.</li>
            <li>Serial output compares binary movement, arithmetic result, and extracted flag bit.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU loads the source bits.</li>
            <li>Bits move right by shift count.</li>
            <li>Right-edge bits are discarded.</li>
            <li>New value is stored and used in conditions.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[580px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Step</th>
                  <th className="py-2 pr-3 font-semibold">Expression</th>
                  <th className="py-2 pr-3 font-semibold">Binary Result</th>
                  <th className="py-2 font-semibold">Decimal</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3"><code>128 &gt;&gt; 0</code></td>
                  <td className="py-2 pr-3">10000000</td>
                  <td className="py-2">128</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3"><code>128 &gt;&gt; 1</code></td>
                  <td className="py-2 pr-3">01000000</td>
                  <td className="py-2">64</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">3</td>
                  <td className="py-2 pr-3"><code>128 &gt;&gt; 2</code></td>
                  <td className="py-2 pr-3">00100000</td>
                  <td className="py-2">32</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with &gt;&gt;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Shifting by invalid or too-large counts for the variable width.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming signed negative values always shift the same way everywhere.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using decimal literals without checking real binary intent.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting parentheses in combined expressions, leading to wrong precedence.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for &gt;&gt;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use unsigned types when extracting raw bit fields.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document bit positions using named constants.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print values in binary during debugging and learning.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use parentheses like <code>(flags &gt;&gt; bitPos) &amp; 1</code> for readability.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Validate shift counts before use in runtime-generated expressions.</span>
            </li>
          </ul>
        </section>

        {usingBitshiftRightOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and inspect right-shift behavior with bit extraction.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingBitshiftRightOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/operators/using-bitwise-and-operator" />
      </div>
    </main>
  );
}
