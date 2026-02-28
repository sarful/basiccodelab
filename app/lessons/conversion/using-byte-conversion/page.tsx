import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingByteConversionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

int sensorValue = 300;
int negativeValue = -20;
int pwmRaw = 1023;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  byte convertedSensor = byte(sensorValue);
  byte convertedNegative = byte(negativeValue);
  byte scaled = byte(sensorValue / 2);
  byte pwmLevel = byte(pwmRaw / 4);

  if (convertedSensor > 127) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("sensorValue=");
  Serial.print(sensorValue);
  Serial.print(", byte(sensorValue)=");
  Serial.print(convertedSensor);
  Serial.print(", byte(negativeValue)=");
  Serial.print(convertedNegative);
  Serial.print(", scaled=");
  Serial.print(scaled);
  Serial.print(", pwmLevel=");
  Serial.println(pwmLevel);

  delay(800);
}`;

export default function UsingByteConversionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Conversion"
          title={usingByteConversionLesson.title}
          subtitle={usingByteConversionLesson.subtitle}
          lessonNumber={usingByteConversionLesson.lessonNumber}
          totalLessons={60}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what byte() conversion does in Arduino.",
            "Know how values map into 8-bit unsigned range (0-255).",
            "Differentiate byte() casting from byte variable declaration.",
            "Predict wrap-around behavior for large and negative values.",
            "Use byte() safely in practical sensor and PWM-style conversions."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is byte() Conversion</h3>
              <p className="mt-2">
                <code>byte()</code> converts a value into Arduino <code>byte</code> type.
              </p>
              <p className="mt-2">
                Arduino <code>byte</code> is an unsigned 8-bit integer, so it stores values from
                <code> 0 </code>to<code> 255</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">byte() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`byte result = byte(value);
byte level = byte(analogValue / 16);`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How byte() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate source expression first (int math happens first).</li>
                <li>Take resulting numeric value.</li>
                <li>Keep only low 8 bits.</li>
                <li>Store final value as byte.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Type Casting Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Type casting means forcing a value into a different type explicitly.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`int x = 300;
byte b = byte(x); // b becomes 44 (300 wraps in 0..255 range)`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">byte() vs byte Variable</h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Pattern</th>
                      <th className="py-2 pr-3 font-semibold">Meaning</th>
                      <th className="py-2 font-semibold">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>byte value;</code></td>
                      <td className="py-2 pr-3">Declaration</td>
                      <td className="py-2"><code>byte pwm;</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>byte(expr)</code></td>
                      <td className="py-2 pr-3">Conversion/Cast</td>
                      <td className="py-2"><code>byte(raw / 4)</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use byte()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Hardware APIs or data frames expecting 8-bit values.</li>
                <li>Compact storage for small levels (e.g., PWM 0-255).</li>
                <li>Bit-mask operations and register-style programming.</li>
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
                This sketch converts positive, negative, and scaled values to byte and prints them.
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
            <li><code>byte(sensorValue)</code> converts <code>300</code> to wrapped byte value.</li>
            <li><code>byte(negativeValue)</code> converts negative input into 0-255 mapping.</li>
            <li><code>scaled</code> shows conversion after arithmetic expression.</li>
            <li><code>pwmLevel</code> demonstrates common scaling before byte casting.</li>
            <li>LED threshold check uses converted value to make output decision.</li>
            <li>Serial output shows original and converted values side by side.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Expression is evaluated in larger integer type.</li>
            <li>Conversion keeps only low 8 bits.</li>
            <li>Final byte result is always in 0..255.</li>
            <li>Result is then used by LED logic and Serial printing.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[620px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Input</th>
                  <th className="py-2 pr-3 font-semibold">byte(input)</th>
                  <th className="py-2 font-semibold">Note</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">300</td>
                  <td className="py-2 pr-3">44</td>
                  <td className="py-2">300 wraps to 44</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">-20</td>
                  <td className="py-2 pr-3">236</td>
                  <td className="py-2">Negative maps into unsigned byte range</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">255</td>
                  <td className="py-2 pr-3">255</td>
                  <td className="py-2">Already in range, unchanged</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with byte()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming conversion clamps values instead of wrap-around.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring behavior of negative values after conversion.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Converting too early and losing useful precision.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using byte where a wider type is required for math safety.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for byte()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Perform main calculations in int/long, cast at the end.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document expected range before conversion.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial logs to verify conversion behavior during development.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use explicit scaling (like `/ 4`) before casting sensor values.</span>
            </li>
          </ul>
        </section>

        {usingByteConversionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and inspect byte() conversion outputs step-by-step.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingByteConversionLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/conversion" />
      </div>
    </main>
  );
}
