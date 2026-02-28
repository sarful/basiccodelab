import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingBitshiftLeftOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

byte ledMask = 0b00000001;
byte statusFlags = 0;
int stepIndex = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int shiftedValue = 1 << stepIndex;
  int multipliedValue = 1 * (1 << stepIndex);

  statusFlags = statusFlags | shiftedValue;

  if (shiftedValue & ledMask) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("stepIndex=");
  Serial.print(stepIndex);
  Serial.print(", shiftedValue(bin)=");
  Serial.print(shiftedValue, BIN);
  Serial.print(", multipliedValue=");
  Serial.print(multipliedValue);
  Serial.print(", statusFlags=");
  Serial.println(statusFlags, BIN);

  delay(500);

  stepIndex = stepIndex + 1;
  if (stepIndex > 3) {
    stepIndex = 0;
    statusFlags = 0;
  }
}`;

export default function UsingBitshiftLeftOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingBitshiftLeftOperatorLesson.title}
          subtitle={usingBitshiftLeftOperatorLesson.subtitle}
          lessonNumber={usingBitshiftLeftOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what left shift (<<) does at bit level.",
            "Predict results of 1 << n quickly without calculator.",
            "Compare << with multiply-by-2 behavior and limits.",
            "Use << with masks and flags in embedded-style logic.",
            "Avoid overflow and data-width mistakes while shifting."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Left Shift Operator (&lt;&lt;)
              </h3>
              <p className="mt-2">
                The <code>&lt;&lt;</code> operator moves every bit of a number to the left.
              </p>
              <p className="mt-2">
                The number of positions moved is called the shift count.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Left Shift Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = value << shiftCount;
int x = 3 << 2; // x = 12`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How &lt;&lt; Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Take the source value in binary form.</li>
                <li>Move bits left by the shift count.</li>
                <li>Fill empty right-side bits with 0.</li>
                <li>Save the final bit pattern as result.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Bit Movement Concept</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`1      = 00000001
1 << 1 = 00000010 (2)
1 << 2 = 00000100 (4)
1 << 3 = 00001000 (8)`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Real-life analogy: think of moving one lit LED indicator one slot left each step.
              </p>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">&lt;&lt; vs Multiply by 2 (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>value &lt;&lt; 1</code> is usually same as <code>value * 2</code>.</li>
                <li><code>value &lt;&lt; 2</code> is usually same as <code>value * 4</code>.</li>
                <li>For large values, both can overflow the same type limit.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using &lt;&lt; with Bit Masks</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>1 &lt;&lt; n</code> builds a mask where only bit <code>n</code> is ON.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`byte mask = 1 << 3; // 00001000
if (flags & mask) {
  // bit 3 is set
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Data Width and Overflow</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Shifts depend on variable size. For example, <code>byte</code> is 8 bits. If you shift
                too far, useful bits can be lost.
              </p>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>1 &lt;&lt; 7</code> in an 8-bit value is valid.</li>
                <li><code>1 &lt;&lt; 8</code> goes beyond 8-bit range and is not useful for byte masks.</li>
                <li>Prefer clear type choice before shifting.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use &lt;&lt;</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Creating bit masks dynamically.</li>
                <li>Working with packed flags and register-style settings.</li>
                <li>Power-of-two scaling in low-level code.</li>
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
                This sketch uses <code>1 &lt;&lt; stepIndex</code> to generate a moving bit pattern and
                compares shift output with arithmetic scaling.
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
            <li><code>stepIndex</code> controls how far bits are shifted.</li>
            <li><code>shiftedValue = 1 &lt;&lt; stepIndex</code> creates 1, 2, 4, 8 pattern.</li>
            <li><code>multipliedValue</code> is printed to compare with normal arithmetic thinking.</li>
            <li><code>statusFlags = statusFlags | shiftedValue</code> accumulates shifted bits.</li>
            <li>
              <code>if (shiftedValue &amp; ledMask)</code> checks whether the active shifted bit matches
              the LED mask.
            </li>
            <li>Serial output prints binary values so students can see exact bit movement.</li>
            <li>When <code>stepIndex</code> passes 3, the loop resets to repeat the learning cycle.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU reads source bits from memory/register.</li>
            <li>Shift unit moves bits left by shift count.</li>
            <li>New low bits are filled with zero.</li>
            <li>Result bits are stored into destination variable.</li>
            <li>Subsequent bitwise checks read this new value for logic decisions.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[560px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Expression</th>
                  <th className="py-2 pr-3 font-semibold">Binary</th>
                  <th className="py-2 font-semibold">Decimal</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>1 &lt;&lt; 0</code></td>
                  <td className="py-2 pr-3">00000001</td>
                  <td className="py-2">1</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>1 &lt;&lt; 1</code></td>
                  <td className="py-2 pr-3">00000010</td>
                  <td className="py-2">2</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>1 &lt;&lt; 2</code></td>
                  <td className="py-2 pr-3">00000100</td>
                  <td className="py-2">4</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3"><code>1 &lt;&lt; 3</code></td>
                  <td className="py-2 pr-3">00001000</td>
                  <td className="py-2">8</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with &lt;&lt;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using too large shift counts for the data type width.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>&lt;&lt;</code> with stream operators in other languages.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming shift always safe without overflow checking.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for &lt;&lt;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use named constants for bit positions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer unsigned types for bit-mask logic when possible.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print binary output during learning and debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep shift operations simple and readable in one line.</span>
            </li>
          </ul>
        </section>

        {usingBitshiftLeftOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and inspect left-shift bit changes step-by-step.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingBitshiftLeftOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/operators/using-bitshift-right-operator" />
      </div>
    </main>
  );
}
