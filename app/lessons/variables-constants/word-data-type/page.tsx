import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { wordDataTypeLesson } from "@/content/lessons";

const codeExample = `word sensorValue = 1023;
word maxSensorValue = 4095;
word sampleCount = 0;

void setup() {
  Serial.begin(115200);

  word scaledValue = sensorValue / 4;
  sampleCount = sampleCount + 1;

  Serial.println("word values updated");
}

void loop() {
  // Lesson focus is word variables in setup()
}`;

const wordSyntaxExamples = `word reading;
word pwmValue = 255;
word sampleCount = 1200;`;

const wrapAroundExample = `word count = 65535;
count = count + 1;  // Wraps to 0`;

export default function WordDataTypeLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={wordDataTypeLesson.title}
          subtitle={wordDataTypeLesson.subtitle}
          lessonNumber={wordDataTypeLesson.lessonNumber}
          totalLessons={11}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that word stores non-negative whole numbers only.",
            "Learn word syntax, declaration, initialization, range, and memory size basics.",
            "Compare word with unsigned int in beginner-friendly language.",
            "Recognize overflow and wrap-around behavior in word counters.",
            "Use word for compact positive values when the range is known and safe."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is word</h3>
              <p className="mt-2">
                <code>word</code> is an Arduino type used for non-negative whole numbers.
                It is commonly treated as a 16-bit unsigned value (0 to 65535).
              </p>
              <p className="mt-2">
                You can think of <code>word</code> as a beginner-friendly name for a small
                positive integer type often used for counts, readings, and compact values.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">word Syntax</h3>
              <p className="mt-2">Basic syntax:</p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>word variableName;</code>
              </pre>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{wordSyntaxExamples}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Declaring word Variables</h3>
              <p className="mt-2">
                Declaring means creating a variable and choosing <code>word</code> as the
                type so it can store non-negative integer values.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`word pulseCount;\nword sensorReading;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Initializing word</h3>
              <p className="mt-2">
                Initializing means giving the variable a starting value when it is created.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`word count = 0;\nword maxValue = 4095;`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Because <code>word</code> is non-negative, do not use it for values that may
                go below zero.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">word Range</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  A common beginner model for <code>word</code> is <code>0</code> to{" "}
                  <code>65535</code> (16-bit unsigned range).
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  This makes it useful for positive counters and readings that fit inside
                  that range.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">word Memory Size</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>word</code> typically uses <strong>2 bytes</strong> (16 bits) in
                  Arduino-style examples.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  This can help save memory compared with larger integer types, but only if
                  the range is safe.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">
                Why word Stores Only Positive Values
              </h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>word</code> is an unsigned type, so all of its bits are used for
                non-negative values. It has no sign (minus) representation.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use word</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Sensor readings that are always non-negative</li>
                <li>Small/medium counters that never go below zero</li>
                <li>PWM-related or mapped values in positive ranges</li>
                <li>Compact positive values where 16-bit range is enough</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="word-vs-unsigned-int">
          <h2 id="word-vs-unsigned-int" className="text-xl font-semibold text-text">
            word vs unsigned int (Comparison)
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-text/10">
            <table className="min-w-full divide-y divide-text/10 text-sm">
              <thead className="bg-primary/5 text-left text-xs uppercase tracking-wide text-text/70">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3">word</th>
                  <th className="px-4 py-3">unsigned int</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-text/10">
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Signed?</td>
                  <td className="px-4 py-3 text-text/80">No (unsigned)</td>
                  <td className="px-4 py-3 text-text/80">No (unsigned)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Arduino readability</td>
                  <td className="px-4 py-3 text-text/80">Common Arduino alias style</td>
                  <td className="px-4 py-3 text-text/80">C/C++ style explicit type</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Range/size</td>
                  <td className="px-4 py-3 text-text/80">Often 16-bit (Arduino-style)</td>
                  <td className="px-4 py-3 text-text/80">Platform-dependent</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            In many Arduino lessons, <code>word</code> is used as a readable unsigned
            16-bit-style value. <code>unsigned int</code> may vary more by platform.
          </p>
        </section>

        <section aria-labelledby="example-code" className="edu-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="example-code" className="text-lg font-semibold text-text">
                Example Code
              </h2>
              <p className="mt-1 text-sm text-text/70">
                This example uses <code>word</code> for positive readings and counters.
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
              <code>word sensorValue = 1023;</code> stores a positive reading.
            </li>
            <li>
              <code>word maxSensorValue = 4095;</code> stores a positive maximum value.
            </li>
            <li>
              <code>word sampleCount = 0;</code> creates a non-negative counter.
            </li>
            <li>
              <code>word scaledValue = sensorValue / 4;</code> calculates a smaller positive value.
            </li>
            <li>
              <code>sampleCount = sampleCount + 1;</code> increases the counter.
            </li>
            <li>
              <code>Serial.println(...)</code> prints a message after the values update.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A simple sensor sampling routine may count samples and store scaled values
              that are always non-negative.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="overflow-wrap">
          <h2 id="overflow-wrap" className="text-xl font-semibold text-text">
            Overflow and Wrap-Around
          </h2>
          <p className="mt-3 text-sm leading-6 text-text/80">
            If a <code>word</code> value grows beyond its maximum, it can wrap around to a
            low value (often <code>0</code>) because it is unsigned.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
            <code>{wrapAroundExample}</code>
          </pre>
          <p className="mt-3 text-sm leading-6 text-text/75">
            This behavior is normal for unsigned types and must be considered in counter logic.
          </p>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with word
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using word for values that may need to go negative.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring wrap-around in long-running counters.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming word always matches unsigned int behavior on every platform without checking.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Choosing word before checking if the maximum value can exceed 65535.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for word
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use word only for non-negative values that fit safely in its range.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use descriptive names like <code>sensorValue</code>, <code>sampleCount</code>, and <code>scaledValue</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Plan for overflow if a counter may run for a long time.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Check board documentation when exact type size/range matters.</span>
            </li>
          </ul>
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
              href={`/simulator/arduino/workbench?example=${wordDataTypeLesson.simulatorExampleId}`}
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
