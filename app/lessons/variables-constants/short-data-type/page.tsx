import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { shortDataTypeLesson } from "@/content/lessons";

const codeExample = `short sensorDelta = -12;
short threshold = 120;
unsigned short pulseCount = 0;

void setup() {
  Serial.begin(115200);

  short correctedValue = threshold + sensorDelta;
  pulseCount = pulseCount + 1;

  Serial.println("short values updated");
}

void loop() {
  // Lesson focus is short variables in setup()
}`;

const shortSyntaxExamples = `short offset;
short temperatureDelta = -5;
unsigned short count = 120;`;

const wrapAroundExample = `unsigned short count = 65535;
count = count + 1;  // Wraps to 0 on common 16-bit unsigned short`;

export default function ShortDataTypeLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={shortDataTypeLesson.title}
          subtitle={shortDataTypeLesson.subtitle}
          lessonNumber={shortDataTypeLesson.lessonNumber}
          totalLessons={10}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that short stores whole numbers and is often used for smaller ranges than int.",
            "Learn short syntax, declaration, initialization, range, and memory size basics.",
            "Compare short with int and understand signed vs unsigned short.",
            "Understand why short may use less memory and when that matters in embedded systems.",
            "Recognize overflow and wrap-around behavior with short types.",
            "Choose short only when the value range is safe for your specific project."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is short</h3>
              <p className="mt-2">
                <code>short</code> is a whole-number integer type used to store values in a
                smaller range than larger integer types on many platforms.
              </p>
              <p className="mt-2">
                It is useful when your values stay within a smaller range and you want to
                think about memory more carefully in embedded projects.
              </p>
              <p className="mt-2">
                In beginner projects, you will usually use <code>int</code> first. You
                learn <code>short</code> when you start thinking about memory tradeoffs and
                known value ranges.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">short Syntax</h3>
              <p className="mt-2">Basic syntax:</p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>short variableName;</code>
              </pre>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{shortSyntaxExamples}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                <code>short</code> can be signed (default short) or explicitly unsigned
                (<code>unsigned short</code>) depending on whether you need negative values.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Declaring short Variables</h3>
              <p className="mt-2">
                Declaring means creating a variable and choosing <code>short</code> as the
                type so it can store integer (whole number) values.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`short errorValue;\nshort sensorOffset;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Initializing short</h3>
              <p className="mt-2">
                Initializing means assigning a starting whole-number value when the variable
                is created.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`short delta = -10;\nshort threshold = 120;`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Use <code>short</code> only when you know the values will stay within its
                range.
              </p>
              <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
                <p className="text-sm font-semibold text-text">Beginner tip</p>
                <p className="mt-2 text-sm leading-6 text-text/80">
                  If you are not sure about the range yet, start with <code>int</code> and
                  switch to <code>short</code> later after you understand the values.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">short Range</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  The exact range depends on the platform, but on many common systems
                  <code> short</code> is a 16-bit signed integer. A common beginner mental
                  model is that it stores smaller values than a larger integer type.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  This smaller range is the tradeoff for lower memory use. If your value
                  grows beyond the safe range, overflow can happen.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">short Memory Size</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>short</code> is commonly 2 bytes on many platforms. This is why it
                  may use less memory than <code>int</code> on platforms where{" "}
                  <code>int</code> is larger.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Always verify on your board if exact size matters, because embedded
                  platforms can differ.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Why short Uses Less Memory</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                The type is designed for a smaller integer storage size (commonly 2 bytes).
                Fewer bytes can reduce memory usage, but also reduces the range of values it
                can safely store.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This matters more when you have many variables, arrays, or data records in
                memory.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use short</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Small offsets or calibration deltas (positive/negative)</li>
                <li>Values that stay in a known small integer range</li>
                <li>Memory-sensitive embedded logic (when range is safe)</li>
                <li>Counters that do not need large ranges (or use unsigned short)</li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-text/80">
                If the value can grow unexpectedly, prefer <code>int</code> (or a larger
                type) until you confirm the actual range in testing.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A calibration delta (for example, <code>-12</code> or <code>+8</code>) is
                often a small value. Using <code>short</code> can be a reasonable choice if
                you know the correction will stay in a small range.
              </p>
            </div>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="short-vs-int">
          <h2 id="short-vs-int" className="text-xl font-semibold text-text">
            short vs int (Comparison)
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-text/10">
            <table className="min-w-full divide-y divide-text/10 text-sm">
              <thead className="bg-primary/5 text-left text-xs uppercase tracking-wide text-text/70">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3">short</th>
                  <th className="px-4 py-3">int</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-text/10">
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Typical use</td>
                  <td className="px-4 py-3 text-text/80">Smaller-range integers</td>
                  <td className="px-4 py-3 text-text/80">General integer values</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Memory</td>
                  <td className="px-4 py-3 text-text/80">Often smaller (platform-dependent)</td>
                  <td className="px-4 py-3 text-text/80">Often larger or equal</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Range</td>
                  <td className="px-4 py-3 text-text/80">Smaller than int on many systems</td>
                  <td className="px-4 py-3 text-text/80">Usually wider range</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            Beginner takeaway: use <code>int</code> by default for simpler lessons, and use{" "}
            <code>short</code> only when you have a clear reason (known small range or
            memory planning).
          </p>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="signed-vs-unsigned-short">
          <h2 id="signed-vs-unsigned-short" className="text-xl font-semibold text-text">
            Signed vs Unsigned short
          </h2>
          <p className="mt-3 text-base leading-7 text-text/80">
            <code>short</code> (signed short) can store negative and positive values.
            <code> unsigned short</code> stores only zero and positive values, usually with
            a larger positive maximum.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="font-semibold text-text">short (signed)</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Good for offsets like <code>-12</code> or corrections that may go below zero.
              </p>
            </div>
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="font-semibold text-text">unsigned short</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Good for counts that should never be negative, like pulse counts.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            Signed vs unsigned is about whether the value may go below zero. This decision
            is just as important as choosing <code>short</code> itself.
          </p>
        </section>

        <section aria-labelledby="example-code" className="edu-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="example-code" className="text-lg font-semibold text-text">
                Example Code
              </h2>
              <p className="mt-1 text-sm text-text/70">
                This example uses <code>short</code> and <code>unsigned short</code> for a
                delta, threshold, and a small positive counter.
              </p>
            </div>
            <CopyCodeButton code={codeExample} />
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <pre className="text-sm leading-7 text-text">
              <code>{codeExample}</code>
            </pre>
          </div>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">What this example teaches</p>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-text/75">
              <li>How to use signed short for positive/negative deltas</li>
              <li>How to use unsigned short for a non-negative counter</li>
              <li>How to update short values with simple integer math</li>
              <li>How to separate range-limited values by purpose (delta vs counter)</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>short sensorDelta = -12;</code> stores a small negative offset value.
            </li>
            <li>
              <code>short threshold = 120;</code> stores a small positive whole number.
            </li>
            <li>
              <code>unsigned short pulseCount = 0;</code> stores a non-negative counter.
            </li>
            <li>
              <code>short correctedValue = threshold + sensorDelta;</code> applies the
              delta to the threshold.
            </li>
            <li>
              <code>pulseCount = pulseCount + 1;</code> increases the unsigned short count.
            </li>
            <li>
              <code>Serial.println(...)</code> prints a message after the values update.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Read the example in 3 groups:
              <code> signed values</code> (delta),
              <code> unsigned counter</code> (pulseCount), and
              <code> calculated result</code> (correctedValue).
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A simple sensor calibration step may apply a small correction (+/- value) and
              count how many times readings were processed.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="overflow-wrap">
          <h2 id="overflow-wrap" className="text-xl font-semibold text-text">
            Overflow and Wrap-Around
          </h2>
          <p className="mt-3 text-sm leading-6 text-text/80">
            If a short-type value goes beyond its allowed range, overflow can happen.
            For unsigned types, the value can wrap around to a low value (often 0).
          </p>
          <pre className="mt-4 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
            <code>{wrapAroundExample}</code>
          </pre>
          <p className="mt-3 text-sm leading-6 text-text/75">
            This is why choosing the correct data type range is important.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="text-sm font-semibold text-text">Overflow</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Overflow happens when a value goes beyond what the type can store.
              </p>
            </div>
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="text-sm font-semibold text-text">Wrap-around</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                For unsigned types, the value may wrap back to a low value (often{" "}
                <code>0</code>) after the maximum is exceeded.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            In counters, wrap-around may be okay if expected. In measurements, it usually
            means you chose the wrong type or range.
          </p>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with short
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using short without checking whether the value range is safe.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using unsigned short for values that may need to go negative.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring overflow/wrap-around in counters.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming short has the same size/range on every platform without checking docs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using short for values that may silently grow larger over time.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for short
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use short only when you know the value range is small enough.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use signed short for positive/negative offsets and unsigned short for non-negative counters.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use descriptive names like <code>sensorDelta</code> and <code>pulseCount</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Check platform documentation when exact size/range matters.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Test boundary values during debugging to confirm your chosen type is safe.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Change <code>sensorDelta</code> from <code>-12</code> to <code>-25</code> and
              explain how <code>correctedValue</code> changes.
            </li>
            <li>
              Change <code>threshold</code> to <code>80</code> and recalculate the result.
            </li>
            <li>
              Rename <code>pulseCount</code> to <code>processedCount</code> for clearer meaning.
            </li>
            <li>
              Explain when <code>unsigned short</code> is better than <code>short</code> for
              counters, and when <code>int</code> may be safer.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and observe variable updates while stepping through examples.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${shortDataTypeLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter nextHref="/lessons/variables-constants" />
      </div>
    </main>
  );
}
