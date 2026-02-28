import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingLongConversionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

int sensorCount = 32760;
int pulseMs = 1200;
int scaleFactor = 30000;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  long totalTicks = long(sensorCount) * long(scaleFactor);
  long timeoutUs = long(pulseMs) * 1000L;
  long shifted = long(sensorCount + 50000);
  long threshold = 1000000L;

  if (totalTicks > threshold) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("totalTicks=");
  Serial.print(totalTicks);
  Serial.print(", timeoutUs=");
  Serial.print(timeoutUs);
  Serial.print(", shifted=");
  Serial.println(shifted);

  delay(900);
}`;

export default function UsingLongConversionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Conversion"
          title={usingLongConversionLesson.title}
          subtitle={usingLongConversionLesson.subtitle}
          lessonNumber={usingLongConversionLesson.lessonNumber}
          totalLessons={64}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what long() conversion does in Arduino.",
            "Learn how long() helps with larger integer math safely.",
            "Differentiate long() casting from long variable declaration.",
            "Use long() in timing/counter formulas that can exceed int range.",
            "Avoid overflow mistakes caused by late or missing conversion.",
            "Apply long literals and casting order correctly in real embedded formulas."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is long() Conversion</h3>
              <p className="mt-2">
                <code>long()</code> converts a value into <code>long</code> type (larger signed integer).
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is useful when values may grow beyond typical <code>int</code> range during math.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">long() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`long result = long(value);
long product = long(a) * long(b);`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How long() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate source value/expression term.</li>
                <li>Convert it to long integer representation.</li>
                <li>Perform later arithmetic with larger range protection.</li>
                <li>Store final result as long.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Critical point: if overflow happens before conversion, casting later cannot fix the wrong value.
                Convert risky operands first.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Type Casting Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Casting forces type conversion explicitly to prevent unintended overflow in intermediate math.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`int a = 32760;
int b = 30000;
long safeProduct = long(a) * long(b);`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Unsafe pattern: <code>long(a * b)</code> (if <code>a * b</code> overflows as int first).
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">long() vs long Variable</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>long value;</code> declares variable type.</li>
                <li><code>long(expr)</code> converts expression value to long.</li>
                <li>
                  Combined usage: <code>long total = long(a) * long(b);</code>
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Declaration controls storage type; casting controls how the expression is evaluated now.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use long()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>millis()/micros()-style timing math.</li>
                <li>Large counters and accumulated totals.</li>
                <li>Products/sums where int may overflow.</li>
                <li>Converting protocol/time values to microseconds or large thresholds.</li>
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
                This sketch uses long() conversion to keep large timing and multiplication results safe.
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
            <li><code>long(sensorCount) * long(scaleFactor)</code> avoids int overflow in product.</li>
            <li><code>timeoutUs</code> converts milliseconds to microseconds safely using long.</li>
            <li><code>shifted</code> demonstrates larger-range addition result storage.</li>
            <li><code>threshold</code> uses long literal for clear large-value comparison.</li>
            <li>LED logic checks large computed value against threshold.</li>
            <li>Serial output prints long results for runtime verification.</li>
            <li>
              This pattern is common in event counters and timing windows where values grow across loop cycles.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Operands are promoted to long before critical arithmetic.</li>
            <li>Intermediate result keeps larger integer range.</li>
            <li>Final long values are stored and compared safely.</li>
            <li>Runtime output reflects overflow-safe calculations.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4 text-sm leading-6 text-text/80">
            Key idea: cast early in expression, not after risky arithmetic is already done.
          </div>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[620px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Expression</th>
                  <th className="py-2 pr-3 font-semibold">Result Quality</th>
                  <th className="py-2 font-semibold">Reason</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3"><code>long(a) * long(b)</code></td>
                  <td className="py-2 pr-3">Safe</td>
                  <td className="py-2">Multiplication happens in long domain.</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3"><code>long(a * b)</code></td>
                  <td className="py-2 pr-3">Risky</td>
                  <td className="py-2">Overflow may happen before cast.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with long()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Casting after overflow already happened in int expression.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using plain int literals where long literal (<code>L</code>) is safer.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming all boards have identical int/long sizes without checking target platform.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing signed/unsigned long logic without clear intent.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>1000000</code> instead of <code>1000000L</code> in large literal expressions.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for long()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Cast operands before multiplication when values are large.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use long literals (<code>1000000L</code>) for large constants.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial logs while validating large-range calculations.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document expected max/min values in timing and counter code.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use test values near limits to validate overflow safety early.</span>
            </li>
          </ul>
        </section>

        {usingLongConversionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and inspect long() conversion values step-by-step.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingLongConversionLesson.simulatorExampleId}`}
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
