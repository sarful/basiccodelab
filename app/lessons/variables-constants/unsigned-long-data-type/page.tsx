import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { unsignedLongDataTypeLesson } from "@/content/lessons";

const codeExample = `unsigned long lastBlinkTime = 0;
unsigned long blinkInterval = 1000;
unsigned long blinkCount = 0;

void setup() {
  pinMode(2, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned long currentTime = millis();

  if (currentTime - lastBlinkTime >= blinkInterval) {
    digitalWrite(2, HIGH);
    delay(100);
    digitalWrite(2, LOW);

    blinkCount = blinkCount + 1;
    lastBlinkTime = currentTime;
    Serial.println("Blink cycle complete");
  }
}`;

const unsignedLongSyntaxExamples = `unsigned long currentTime;
unsigned long intervalMs = 1000;
unsigned long totalPulses = 0;`;

const wrapAroundExample = `unsigned long counter = 4294967295;
counter = counter + 1;  // Wraps to 0 on common 32-bit boards`;

export default function UnsignedLongDataTypeLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={unsignedLongDataTypeLesson.title}
          subtitle={unsignedLongDataTypeLesson.subtitle}
          lessonNumber={unsignedLongDataTypeLesson.lessonNumber}
          totalLessons={5}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that unsigned long stores only non-negative whole numbers and larger values than unsigned int.",
            "Learn why unsigned long is commonly used with millis() timing in Arduino/ESP32 projects.",
            "Compare long vs unsigned long and signed vs unsigned numbers in beginner-friendly language.",
            "Explain overflow (wrap-around) and avoid common mistakes with long-running counters.",
            "Read and explain a practical unsigned long timing example line by line.",
            "Choose the right data type for timing, counters, and values that should never become negative."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is unsigned long</h3>
              <p className="mt-2">
                <code>unsigned long</code> is a whole-number data type that stores only
                non-negative values (0 and positive numbers), but it can hold much larger
                values than <code>unsigned int</code>.
              </p>
              <p className="mt-2">
                It is a common choice for values that keep increasing for a long time,
                such as elapsed milliseconds, uptime counters, and total event counts.
              </p>
              <p className="mt-2">
                In beginner Arduino lessons, you will often see it when learning{" "}
                <code>millis()</code> because the board's running time grows continuously
                while the program keeps running.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">unsigned long Syntax</h3>
              <p className="mt-2">Basic syntax:</p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>unsigned long variableName;</code>
              </pre>
              <p className="mt-3">
                You can also declare and initialize a value in the same line.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{unsignedLongSyntaxExamples}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                The words <code>unsigned</code> and <code>long</code> work together:
                <code> long</code> means a larger whole-number type, and{" "}
                <code>unsigned</code> means non-negative only.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                Declaring unsigned long Variables
              </h3>
              <p className="mt-2">
                Declaring means creating a variable with a name and data type so your
                program can store a value later.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`unsigned long currentTime;\nunsigned long blinkCount;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Initializing unsigned long</h3>
              <p className="mt-2">
                Initializing means giving the variable a starting value. Counters often
                start at <code>0</code>, and intervals may start at values like{" "}
                <code>1000</code> (1 second in milliseconds).
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`unsigned long blinkCount = 0;\nunsigned long blinkInterval = 1000;`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Clear initialization helps beginners debug faster because you always know
                the starting value before the loop begins.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">unsigned long Range</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>unsigned long</code> stores values from <code>0</code> to a very
                  large positive value. On many Arduino/ESP32 examples, it is commonly
                  treated as a 32-bit type with a range of <code>0</code> to{" "}
                  <code>4,294,967,295</code>.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  That large range is one reason it is useful for long-running timing and
                  counters that may grow for minutes, hours, or longer.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">unsigned long Memory Size</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  In most beginner Arduino/ESP32 examples, <code>unsigned long</code>{" "}
                  uses 4 bytes of memory. More bytes allow a larger range, which is why it
                  is useful for time values from <code>millis()</code>.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Beginner rule: if exact size matters for your board, check the board
                  documentation. Do not assume every platform uses the same sizes for all
                  data types.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use unsigned long</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use <code>unsigned long</code> for timing values from <code>millis()</code>,
                large counters, uptime tracking, and values that should never be negative.
              </p>
              <ul className="mt-3 space-y-1 text-sm leading-6 text-text/80">
                <li>LED blink timing without blocking (millis-based timing)</li>
                <li>How long a device has been running (uptime)</li>
                <li>Total pulses/events counted over a long time</li>
                <li>Intervals like 1000 ms, 5000 ms, 60000 ms</li>
              </ul>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of a stopwatch display at a sports event. The elapsed time only
                moves forward from 0 and keeps increasing. It does not need negative
                values, so an unsigned timing variable is a natural fit.
              </p>
            </div>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="signed-vs-unsigned">
          <h2 id="signed-vs-unsigned" className="text-xl font-semibold text-text">
            Signed vs Unsigned Numbers
          </h2>
          <p className="mt-3 text-base leading-7 text-text/80">
            Signed numbers can represent positive and negative values. Unsigned numbers can
            represent only zero and positive values.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">Signed</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Examples: <code>-5</code>, <code>0</code>, <code>25</code>
              </p>
            </div>
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">Unsigned</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Examples: <code>0</code>, <code>1</code>, <code>1000</code> (but not{" "}
                <code>-1</code>)
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            Real-life comparison: temperature may need signed values (below zero is
            possible), but elapsed time on a running device is typically unsigned because
            it starts at 0 and increases.
          </p>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="unsigned-long-vs-long">
          <h2 id="unsigned-long-vs-long" className="text-xl font-semibold text-text">
            unsigned long vs long (Comparison)
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-text/10">
            <table className="min-w-full divide-y divide-text/10 text-sm">
              <thead className="bg-primary/5 text-left text-xs uppercase tracking-wide text-text/70">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3">long</th>
                  <th className="px-4 py-3">unsigned long</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-text/10">
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Negative values</td>
                  <td className="px-4 py-3 text-text/80">Yes</td>
                  <td className="px-4 py-3 text-text/80">No</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Timing (millis)</td>
                  <td className="px-4 py-3 text-text/80">Can be taught conceptually</td>
                  <td className="px-4 py-3 text-text/80">Common practical choice</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Wrap-around behavior</td>
                  <td className="px-4 py-3 text-text/80">Different signed behavior</td>
                  <td className="px-4 py-3 text-text/80">Wraps to low positive value</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            Beginner takeaway: if you are storing a large value that should not go below
            zero (especially timing from <code>millis()</code>),{" "}
            <code>unsigned long</code> is usually the better choice.
          </p>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="why-no-negative">
          <h2 id="why-no-negative" className="text-xl font-semibold text-text">
            Why unsigned long Cannot Store Negative Values
          </h2>
          <p className="mt-3 text-base leading-7 text-text/80">
            Because <code>unsigned long</code> uses its bits to represent only non-negative
            numbers, it does not include a sign (minus) representation. That is why values
            like <code>-1</code> cannot be stored correctly as a negative number.
          </p>
          <p className="mt-3 text-sm leading-6 text-text/75">
            If your logic needs to go below zero, use a signed type like <code>long</code>{" "}
            instead.
          </p>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner warning</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              If you subtract too much from an unsigned value, you may not get a negative
              number. You may get a very large positive number because of wrap-around.
            </p>
          </div>
        </section>

        <section aria-labelledby="code-example" className="edu-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="code-example" className="text-lg font-semibold text-text">
                Code Example
              </h2>
              <p className="mt-1 text-sm text-text/70">
                This example uses <code>unsigned long</code> for timing and a blink counter.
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
            <p className="text-sm font-semibold text-text">Why this example is useful</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              This example combines two common uses of <code>unsigned long</code>: timing
              (using <code>lastBlinkTime</code> and <code>blinkInterval</code>) and a
              long-running counter (using <code>blinkCount</code>).
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="line-by-line">
          <h2 id="line-by-line" className="text-xl font-semibold text-text">
            Practical Example Explanation (Line by Line)
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>unsigned long lastBlinkTime = 0;</code> creates a non-negative timing
              variable to store the last blink timestamp.
            </li>
            <li>
              <code>unsigned long blinkInterval = 1000;</code> sets the blink interval to
              1000 milliseconds (1 second).
            </li>
            <li>
              <code>unsigned long blinkCount = 0;</code> creates a long-running counter for
              completed blink cycles.
            </li>
            <li>
              <code>pinMode(2, OUTPUT);</code> prepares GPIO 2 as an output for the LED.
            </li>
            <li>
              <code>Serial.begin(115200);</code> starts serial output so you can observe
              program behavior.
            </li>
            <li>
              <code>unsigned long currentTime = millis();</code> reads the current board
              runtime in milliseconds.
            </li>
            <li>
              <code>if (currentTime - lastBlinkTime &gt;= blinkInterval)</code> checks if
              enough time has passed since the last blink event.
            </li>
            <li>
              Inside the <code>if</code> block, the LED blinks quickly, the counter
              increases, and the new timestamp is saved.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of a digital sign that updates every 1 second. It checks the current
              time, compares it to the last update time, and only updates when enough time
              has passed.
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              When reading timing code, focus on 3 parts first:
              <code> currentTime</code>, <code>lastBlinkTime</code>, and{" "}
              <code>blinkInterval</code>. Most millis-based examples are built around this
              same pattern.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="overflow-wrap">
          <h2 id="overflow-wrap" className="text-xl font-semibold text-text">
            Overflow and Wrap-Around
          </h2>
          <p className="mt-3 text-sm leading-6 text-text/80">
            If an <code>unsigned long</code> reaches its maximum value and increases again,
            it wraps back to <code>0</code> instead of becoming negative. This is called
            wrap-around.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
            <code>{wrapAroundExample}</code>
          </pre>
          <p className="mt-3 text-sm leading-6 text-text/75">
            This behavior is very important in long-running timing code and counters.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="text-sm font-semibold text-text">Overflow</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Overflow means a value goes past the maximum value that the data type can
                store.
              </p>
            </div>
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="text-sm font-semibold text-text">Wrap-around</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Wrap-around is what happens next for unsigned types: the value returns to a
                low value (often <code>0</code>) and continues from there.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            Good timing logic compares elapsed time (<code>current - previous</code>) so it
            can continue working correctly even when wrap-around eventually happens.
          </p>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with unsigned long
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>
                Using <code>int</code> instead of <code>unsigned long</code> for{" "}
                <code>millis()</code> timing values.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming unsigned long can store negative values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting that wrap-around can happen in long-running programs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing times incorrectly without subtracting old time from current time.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>
                Mixing <code>delay()</code>-style thinking with <code>millis()</code>-style
                timing and getting confused about when code runs.
              </span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for unsigned long
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>unsigned long</code> for <code>millis()</code>-based timing.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Initialize timing variables and counters clearly (often to <code>0</code>).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>currentTime</code>, <code>lastBlinkTime</code>, and <code>intervalMs</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use elapsed-time comparison (<code>current - previous</code>) for timing checks.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Remember wrap-around and design timing logic that still works after long runtimes.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Change <code>blinkInterval</code> from <code>1000</code> to{" "}
              <code>2000</code> and explain how the LED behavior changes.
            </li>
            <li>
              Rename <code>lastBlinkTime</code> to <code>lastToggleTime</code> and explain
              why the new name may be clearer.
            </li>
            <li>
              Add another <code>unsigned long</code> variable like{" "}
              <code>totalOnTimeMs</code> and describe how you would increase it.
            </li>
            <li>
              Explain why <code>unsigned long</code> is a better choice than{" "}
              <code>int</code> for <code>millis()</code>-based timing values.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace to practice timing ideas and compare how
                variables change while stepping through examples.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${unsignedLongDataTypeLesson.simulatorExampleId}`}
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
