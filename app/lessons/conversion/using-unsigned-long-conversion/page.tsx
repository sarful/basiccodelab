import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingUnsignedLongConversionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

long signedPulseUs = -1200;
long baseDelayMs = 750;
long sensorTicks = 350000;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned long safePulseUs = (unsigned long)signedPulseUs;
  unsigned long waitWindow = (unsigned long)baseDelayMs * 2UL;
  unsigned long tickWindow = (unsigned long)sensorTicks + 50000UL;

  if (tickWindow > 300000UL) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("signedPulseUs=");
  Serial.print(signedPulseUs);
  Serial.print(", safePulseUs=");
  Serial.print(safePulseUs);
  Serial.print(", waitWindow=");
  Serial.print(waitWindow);
  Serial.print(", tickWindow=");
  Serial.println(tickWindow);

  delay(800);
}`;

export default function UsingUnsignedLongConversionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Conversion"
          title={usingUnsignedLongConversionLesson.title}
          subtitle={usingUnsignedLongConversionLesson.subtitle}
          lessonNumber={usingUnsignedLongConversionLesson.lessonNumber}
          totalLessons={66}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what (unsigned long) conversion means in Arduino.",
            "Learn exact cast syntax and where to place casting safely.",
            "Differentiate (unsigned long) casting from unsigned long variable declaration.",
            "Use (unsigned long) conversion in timing and counter style logic.",
            "Avoid signed-to-unsigned wrap-around confusion in real projects.",
            "Understand range, memory size, and overflow behavior of unsigned long values."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is (unsigned long) Conversion</h3>
              <p className="mt-2">
                <code>(unsigned long)</code> converts a value into a large non-negative integer type.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This type is commonly used for <code>millis()</code> timing and long-running counters.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">(unsigned long) Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`unsigned long t = (unsigned long)value;
unsigned long window = (unsigned long)delayMs * 2UL;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How (unsigned long) Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate source value/expression.</li>
                <li>Convert numeric result into unsigned long domain.</li>
                <li>Store as non-negative large integer.</li>
                <li>Use it in later comparisons, timing, and serial output.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If the source is negative, the converted result wraps into a large positive number.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Type Casting Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Casting lets you control type conversion explicitly at a specific expression point.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`long x = -1200;
unsigned long y = (unsigned long)x;`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>y</code> becomes a large positive value due to unsigned wrap interpretation.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                (unsigned long) vs unsigned long Variable
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>unsigned long value;</code> declares storage type.</li>
                <li><code>(unsigned long)expr</code> converts expression result now.</li>
                <li>
                  Combined form: <code>unsigned long value = (unsigned long)expr;</code>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use (unsigned long)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Timer values based on <code>millis()</code> or long intervals.</li>
                <li>Counters that should never be negative and may grow large.</li>
                <li>Range-safe arithmetic in long-running embedded logic.</li>
                <li>APIs expecting unsigned long-compatible values.</li>
              </ul>
            </div>

            <div className="overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="text-lg font-semibold text-text">Range and Memory Size</h3>
              <table className="mt-3 w-full min-w-[560px] text-left text-xs text-text/80">
                <thead>
                  <tr className="border-b border-text/10">
                    <th className="py-2 pr-3 font-semibold">Type</th>
                    <th className="py-2 pr-3 font-semibold">Typical Size</th>
                    <th className="py-2 pr-3 font-semibold">Range</th>
                    <th className="py-2 font-semibold">Negative Allowed</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-text/10">
                    <td className="py-2 pr-3"><code>long</code></td>
                    <td className="py-2 pr-3">4 bytes</td>
                    <td className="py-2 pr-3">-2,147,483,648 to 2,147,483,647</td>
                    <td className="py-2">Yes</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3"><code>unsigned long</code></td>
                    <td className="py-2 pr-3">4 bytes</td>
                    <td className="py-2 pr-3">0 to 4,294,967,295</td>
                    <td className="py-2">No</td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Same memory size, different numeric range. Unsigned long uses all bits for non-negative values.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                Signed vs Unsigned and Why Negative Cannot Be Stored
              </h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Signed types reserve one bit for sign. Unsigned types use that bit for value range. Because
                unsigned long has no sign bit, it cannot represent negative numbers directly.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                That is why casting <code>-1</code> to <code>(unsigned long)</code> does not become
                <code>0</code>; instead it becomes a large positive value near the top of the range.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">(unsigned long) vs long (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  Use <code>long</code> when values may be negative (temperature offsets, signed deltas).
                </li>
                <li>
                  Use <code>unsigned long</code> for time/counters that should never be negative.
                </li>
                <li>
                  For <code>millis()</code> interval checks, <code>unsigned long</code> is the safer default.
                </li>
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
                This sketch applies (unsigned long) conversion to timing-style values and logs each
                result in Serial output.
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
            <li>
              <code>safePulseUs</code> converts a signed negative microsecond value into unsigned long.
            </li>
            <li>
              <code>waitWindow</code> shows conversion with arithmetic and unsigned literal (
              <code>2UL</code>).
            </li>
            <li>
              <code>tickWindow</code> builds a larger positive range value for threshold checks.
            </li>
            <li>LED turns ON when converted tick range exceeds the set threshold.</li>
            <li>Serial output prints signed source and converted unsigned results side-by-side.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU evaluates source expressions first.</li>
            <li>Cast converts value representation into unsigned long domain.</li>
            <li>Negative values wrap to large positive equivalents.</li>
            <li>Converted values drive LED decisions and serial diagnostics.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[620px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Input</th>
                  <th className="py-2 pr-3 font-semibold">Converted</th>
                  <th className="py-2 font-semibold">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>1250</code></td>
                  <td className="py-2 pr-3"><code>1250</code></td>
                  <td className="py-2">Already non-negative, no wrap needed.</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>-1</code></td>
                  <td className="py-2 pr-3"><code>4294967295</code></td>
                  <td className="py-2">Bit pattern interpreted in unsigned domain.</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3"><code>-1200</code></td>
                  <td className="py-2 pr-3">Large positive value</td>
                  <td className="py-2">Wrap-around behavior of unsigned conversion.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/80">
            Real-life example: in uptime tracking, subtraction with <code>unsigned long</code> keeps interval
            checks correct even after timer rollover.
          </p>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with (unsigned long)
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting negative values to remain negative after conversion.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing signed and unsigned values in one comparison without clear casting.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using conversion too late after overflow-prone expression math.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting unsigned literal suffix (<code>UL</code>) in large constants.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming cast will clamp negatives to zero automatically.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing signed and unsigned values without explicit conversion policy.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for (unsigned long)
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use explicit casting where unsigned behavior is truly intended.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep signed and unsigned boundaries clear in code comments and naming.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>UL</code> literals for large unsigned long constants.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Validate conversion outcomes with Serial logs during debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>elapsedMs</code>, <code>tickCount</code>, and <code>windowUs</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>For intervals, prefer pattern <code>if (now - last &gt;= interval)</code> with unsigned values.</span>
            </li>
          </ul>
        </section>

        {usingUnsignedLongConversionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe unsigned long conversion and wrap behavior
                  step-by-step.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingUnsignedLongConversionLesson.simulatorExampleId}`}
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
