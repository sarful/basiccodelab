import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingBitwiseNotOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

byte sensorFlags = 0b10101100;
byte activeLowMask = 0b00000011;
byte keepLowNibbleMask = 0b00001111;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  byte invertedFlags = ~sensorFlags;
  byte selected = invertedFlags & activeLowMask;
  byte lowNibble = invertedFlags & keepLowNibbleMask;

  if (selected) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("sensorFlags=");
  Serial.print(sensorFlags, BIN);
  Serial.print(", invertedFlags=");
  Serial.print(invertedFlags, BIN);
  Serial.print(", selected=");
  Serial.print(selected, BIN);
  Serial.print(", lowNibble=");
  Serial.println(lowNibble, BIN);

  delay(700);
}`;

export default function UsingBitwiseNotOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingBitwiseNotOperatorLesson.title}
          subtitle={usingBitwiseNotOperatorLesson.subtitle}
          lessonNumber={usingBitwiseNotOperatorLesson.lessonNumber}
          totalLessons={59}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand how bitwise NOT (~) inverts every bit in a value.",
            "Predict inversion results in binary using 1->0 and 0->1 rule.",
            "Compare ~ with logical NOT (!) and use the right operator by intent.",
            "Use masks after inversion to keep only the bit range you need.",
            "Avoid common signed/unsigned mistakes with inverted values."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Bitwise NOT Operator (~)
              </h3>
              <p className="mt-2">
                The <code>~</code> operator flips every bit in the input value.
              </p>
              <p className="mt-2">
                Bit inversion rule is simple: <code>1</code> becomes <code>0</code>, and{" "}
                <code>0</code> becomes <code>1</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Bitwise NOT Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = ~value;
byte inv = ~flags;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How ~ Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read source value from memory.</li>
                <li>ALU applies NOT to every bit position.</li>
                <li>Write inverted result to destination variable.</li>
                <li>Optional mask keeps only required bits for next logic step.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Bit Inversion Concept</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`sensorFlags    = 10101100
~sensorFlags   = 01010011
keep low nibble: 01010011 & 00001111 = 00000011`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In practice, inverted values are often masked because inversion flips all bits, not
                just the ones you care about.
              </p>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">~ vs ! (Comparison)</h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Operator</th>
                      <th className="py-2 pr-3 font-semibold">Input type</th>
                      <th className="py-2 font-semibold">Output behavior</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>~</code></td>
                      <td className="py-2 pr-3">Integer bits</td>
                      <td className="py-2">Flips every bit</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>!</code></td>
                      <td className="py-2 pr-3">Boolean expression</td>
                      <td className="py-2">Returns true/false inverse</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use <code>~</code> for bit manipulation and <code>!</code> for condition logic.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use ~</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Building inverse masks.</li>
                <li>Active-low signal transformations.</li>
                <li>Preprocessing packed status bytes before filtering.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Signed vs Unsigned Note</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In C/C++, integer promotions can affect how <code>~</code> values are printed or
                compared. Prefer unsigned types (<code>byte</code>, <code>uint8_t</code>) for clean
                bit-level behavior.
              </p>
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
                This sketch inverts a status byte, masks selected bits, and uses the result to drive
                LED output.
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
            <li><code>sensorFlags</code> stores original packed bits.</li>
            <li><code>invertedFlags = ~sensorFlags</code> flips all bits.</li>
            <li><code>selected</code> keeps only two low bits from inverted value.</li>
            <li><code>lowNibble</code> keeps only lower 4 bits for easier observation.</li>
            <li>If <code>selected</code> is non-zero, LED turns ON.</li>
            <li>Serial prints original, inverted, and masked values in binary format.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU loads <code>sensorFlags</code>.</li>
            <li>ALU applies bitwise NOT and writes <code>invertedFlags</code>.</li>
            <li>Mask operations clear irrelevant high bits.</li>
            <li>Branch logic checks masked result for LED output.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[620px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Step</th>
                  <th className="py-2 pr-3 font-semibold">Expression</th>
                  <th className="py-2 pr-3 font-semibold">Binary result</th>
                  <th className="py-2 font-semibold">Purpose</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">1</td>
                  <td className="py-2 pr-3"><code>~sensorFlags</code></td>
                  <td className="py-2 pr-3">01010011</td>
                  <td className="py-2">Invert all bits</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">2</td>
                  <td className="py-2 pr-3"><code>invertedFlags &amp; 00000011</code></td>
                  <td className="py-2 pr-3">00000011</td>
                  <td className="py-2">Select low 2 bits</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">3</td>
                  <td className="py-2 pr-3"><code>invertedFlags &amp; 00001111</code></td>
                  <td className="py-2 pr-3">00000011</td>
                  <td className="py-2">Select low nibble</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with ~
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>~</code> with logical NOT <code>!</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using inverted value directly without masking required bits.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring type promotion and signed printing confusion.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming inversion changes only one target bit.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for ~
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use explicit masks right after inversion.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer unsigned types for bit operations.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print binary values for debugging and teaching clarity.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep inversion and mask expressions simple and readable.</span>
            </li>
          </ul>
        </section>

        {usingBitwiseNotOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and inspect bit inversion with mask filtering.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingBitwiseNotOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/operators" />
      </div>
    </main>
  );
}
