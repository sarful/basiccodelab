import { CodeExplanationPanel } from "@/components/lessons/CodeExplanationPanel";
import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { longDataTypeLesson } from "@/content/lessons";

const codeExample = `long startTime = 0;
long intervalMs = 2000;

void setup() {
  Serial.begin(115200);
  startTime = millis();
}

void loop() {
  long currentTime = millis();

  if (currentTime - startTime >= intervalMs) {
    Serial.println("2 seconds passed");
    startTime = currentTime;
  }
}`;

export default function LongDataTypeLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={longDataTypeLesson.title}
          subtitle={longDataTypeLesson.subtitle}
          lessonNumber={longDataTypeLesson.lessonNumber}
          totalLessons={4}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that long stores whole numbers and can hold larger values than int.",
            "Learn why long is commonly used with millis() timing in Arduino/ESP32 code.",
            "Read a beginner timer example that checks elapsed time.",
            "Explain the difference between current time, start time, and interval values.",
            "Avoid common beginner mistakes when working with larger time numbers."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is long in Arduino?</h3>
              <p className="mt-2">
                In Arduino and ESP32 sketches, <code>long</code> is a whole-number data
                type like <code>int</code>, but it can store much larger values. This is
                helpful when your program needs to count for a long time or track large
                time values.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">What kind of values can long store?</h3>
              <p className="mt-2">
                A <code>long</code> stores whole numbers (positive or negative) and is
                useful when the value may become bigger than a normal <code>int</code>{" "}
                can safely hold in your lesson examples. Think of values that keep growing:
                elapsed milliseconds, total button presses, or long-running counters.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                Why use long with millis()?
              </h3>
              <p className="mt-2">
                The <code>millis()</code> function returns a time value that keeps
                increasing while the board runs. Because this value can become large,
                beginners are usually taught to store it in a <code>long</code> (or later
                <code>unsigned long</code>) variable.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Beginner Tip</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In many Arduino examples you will later see <code>unsigned long</code>{" "}
                with <code>millis()</code>. For this lesson, we focus on{" "}
                <code>long</code> first so you can clearly understand the timing idea
                without too many new concepts at once.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">Real example: start time</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>long startTime = millis();</code> stores the moment a timer starts.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">Real example: interval</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>long intervalMs = 2000;</code> stores a reusable 2-second interval.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="compare-int-long" className="edu-card p-6 sm:p-8">
          <h2 id="compare-int-long" className="text-xl font-semibold text-text">
            int vs long (Beginner Comparison)
          </h2>
          <p className="mt-3 text-base leading-7 text-text/80">
            Both <code>int</code> and <code>long</code> store whole numbers. The main
            difference is that <code>long</code> is used when you expect bigger values.
          </p>

          <div className="mt-4 overflow-hidden rounded-xl border border-text/10">
            <table className="min-w-full divide-y divide-text/10 text-sm">
              <thead className="bg-primary/5 text-left text-xs uppercase tracking-wide text-text/70">
                <tr>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Good for</th>
                  <th className="px-4 py-3">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-text/10">
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">int</td>
                  <td className="px-4 py-3 text-text/80">
                    Small/medium whole numbers used often in simple logic
                  </td>
                  <td className="px-4 py-3 font-mono text-text">int ledPin = 2;</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">long</td>
                  <td className="px-4 py-3 text-text/80">
                    Larger counters and elapsed time values (like millis timing)
                  </td>
                  <td className="px-4 py-3 font-mono text-text">
                    long startTime = millis();
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="code-example" className="edu-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="code-example" className="text-lg font-semibold text-text">
                Code Example
              </h2>
              <p className="mt-1 text-sm text-text/70">
                This example uses <code>long</code> variables to check when 2 seconds have
                passed.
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

        <CodeExplanationPanel
          points={[
            "long startTime stores the timer start moment (the last time we started counting).",
            "long intervalMs stores the waiting interval (2000 ms = 2 seconds).",
            "In setup(), Serial.begin(115200) starts the Serial Monitor connection.",
            "In setup(), startTime = millis() saves the first timestamp so the timer has a starting point.",
            "Inside loop(), currentTime = millis() reads the current running time of the board.",
            "currentTime - startTime calculates the elapsed time since the last reset point.",
            "If elapsed time is greater than or equal to intervalMs, the code prints a message.",
            "After printing, startTime = currentTime resets the timer so the next 2-second wait can begin."
          ]}
        />

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Beginner Mistakes
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-base font-semibold text-text">
                Mistake 1: Resetting startTime too early
              </h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If you set <code>startTime = millis()</code> every loop before the
                check, elapsed time never grows enough to reach the interval.
              </p>
            </div>
            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-base font-semibold text-text">
                Mistake 2: Confusing seconds and milliseconds
              </h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>2000</code> means <strong>2000 ms</strong>, which is{" "}
                <strong>2 seconds</strong>. Beginners often expect it to mean 2000 seconds.
              </p>
            </div>
          </div>
        </section>

        <section className="edu-card p-6">
          <h2 className="text-lg font-semibold text-text">Practice Task</h2>
          <ol className="mt-3 space-y-3 text-sm leading-6 text-text/80">
            <li>
              Change <code>intervalMs</code> from <code>2000</code> to <code>5000</code>{" "}
              and explain what changes in the print timing.
            </li>
            <li>
              Rename <code>startTime</code> to <code>lastPrintTime</code> and explain why
              the new name is clearer.
            </li>
            <li>
              Add another long variable like <code>long totalPrints = 0;</code> and describe
              how you would increase it each time the message prints.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace to practice changing timing values and observe
                how variables update while stepping through code.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${longDataTypeLesson.simulatorExampleId}`}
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
