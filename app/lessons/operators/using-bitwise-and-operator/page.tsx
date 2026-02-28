import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingBitwiseAndOperatorLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

byte flags = 0b10110010;
const byte LED_ENABLE_MASK = 0b00000010;
const byte SENSOR_READY_MASK = 0b00100000;
const byte ERROR_MASK = 0b00010000;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  byte ledEnabled = flags & LED_ENABLE_MASK;
  byte sensorReady = flags & SENSOR_READY_MASK;
  byte errorState = flags & ERROR_MASK;

  if (ledEnabled) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("flags=");
  Serial.print(flags, BIN);
  Serial.print(", ledEnabled=");
  Serial.print(ledEnabled ? 1 : 0);
  Serial.print(", sensorReady=");
  Serial.print(sensorReady ? 1 : 0);
  Serial.print(", errorState=");
  Serial.println(errorState ? 1 : 0);

  delay(700);
}`;

export default function UsingBitwiseAndOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingBitwiseAndOperatorLesson.title}
          subtitle={usingBitwiseAndOperatorLesson.subtitle}
          lessonNumber={usingBitwiseAndOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what bitwise AND (&) does at bit level.",
            "Read the truth table and predict output bits confidently.",
            "Use bit masks to extract specific status bits from packed values.",
            "Understand the difference between & and && in practical code.",
            "Avoid common mask, precedence, and readability mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Bitwise AND Operator (&amp;)
              </h3>
              <p className="mt-2">
                The <code>&amp;</code> operator compares two numbers bit-by-bit.
              </p>
              <p className="mt-2">
                A result bit becomes 1 only if both compared bits are 1.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Bitwise AND Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = valueA & valueB;
byte selected = flags & MASK;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How &amp; Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Convert both values into binary.</li>
                <li>Compare each bit pair position.</li>
                <li>Write 1 only when pair is 1&amp;1.</li>
                <li>Write 0 for all other pairs.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Example: <code>0b10110010 &amp; 0b00100000 = 0b00100000</code>. This means that
                selected bit is ON.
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

            <div>
              <h3 className="text-lg font-semibold text-text">Using &amp; with Bit Masks</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A mask keeps only selected bit positions and clears the rest.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`byte flags = 0b10110010;
byte ledEnabled = flags & 0b00000010;`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If result is non-zero, selected bit is active. If result is zero, selected bit is
                inactive.
              </p>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">&amp; vs &amp;&amp; (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>&amp;</code> works on bits inside integer values.</li>
                <li><code>&amp;&amp;</code> works on true/false conditions.</li>
                <li>Use <code>&amp;</code> for masks and <code>&amp;&amp;</code> for logical branching.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-accent bg-bg p-3">
                <table className="w-full min-w-[520px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Operator</th>
                      <th className="py-2 pr-3 font-semibold">Input</th>
                      <th className="py-2 font-semibold">Typical use</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>&amp;</code></td>
                      <td className="py-2 pr-3">Integer bits</td>
                      <td className="py-2">Mask/extract flags</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>&amp;&amp;</code></td>
                      <td className="py-2 pr-3">Boolean expressions</td>
                      <td className="py-2">if/else condition flow</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use &amp;</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Reading status flags from registers or sensor bytes.</li>
                <li>Checking specific bits in packed protocol data.</li>
                <li>Controlling features based on bit fields.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                One byte can store many states such as LED enabled, sensor ready, and error flag.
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
                This sketch reads multiple flags using masks and controls the built-in LED.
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
            <li><code>flags</code> stores many ON/OFF states in one byte.</li>
            <li><code>flags &amp; LED_ENABLE_MASK</code> extracts LED bit.</li>
            <li><code>flags &amp; SENSOR_READY_MASK</code> extracts sensor-ready bit.</li>
            <li><code>flags &amp; ERROR_MASK</code> extracts error bit.</li>
            <li>LED behavior is controlled by the extracted LED bit result.</li>
            <li>Serial prints all extracted bits so behavior is easy to verify.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU loads `flags` and mask values.</li>
            <li>ALU performs bitwise AND at each bit position.</li>
            <li>Only shared 1-bits survive in result.</li>
            <li>Result variable is tested as zero/non-zero in logic.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[620px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Expression</th>
                  <th className="py-2 pr-3 font-semibold">Binary result</th>
                  <th className="py-2 font-semibold">Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>flags &amp; LED_ENABLE_MASK</code></td>
                  <td className="py-2 pr-3">00000010</td>
                  <td className="py-2">LED enabled bit is ON</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>flags &amp; SENSOR_READY_MASK</code></td>
                  <td className="py-2 pr-3">00100000</td>
                  <td className="py-2">Sensor-ready bit is ON</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3"><code>flags &amp; ERROR_MASK</code></td>
                  <td className="py-2 pr-3">00010000</td>
                  <td className="py-2">Error bit is ON</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with &amp;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>&amp;&amp;</code> where bitwise <code>&amp;</code> is needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using incorrect mask values for target bit positions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting parentheses in combined expressions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing masked output to <code>1</code> when mask is not bit-0.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for &amp;
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Define named masks such as <code>LED_ENABLE_MASK</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use binary literals for easier bit-position reading.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use checks like <code>(flags &amp; MASK) != 0</code> for clarity.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print binary values while debugging or teaching bit logic.</span>
            </li>
          </ul>
        </section>

        {usingBitwiseAndOperatorLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and inspect how masks extract active status bits.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingBitwiseAndOperatorLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/operators/using-bitwise-or-operator" />
      </div>
    </main>
  );
}
