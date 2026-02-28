import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { unsignedIntDataTypeLesson } from "@/content/lessons";

const codeExample = `unsigned int ledIndex = 0;
unsigned int totalBlinks = 0;

void setup() {
  Serial.begin(115200);
  pinMode(2, OUTPUT);
}

void loop() {
  digitalWrite(2, HIGH);
  delay(300);
  digitalWrite(2, LOW);
  delay(300);

  totalBlinks = totalBlinks + 1;
  Serial.println("Blink count updated");
}`;

const unsignedSyntaxExamples = `unsigned int counter;
unsigned int sampleCount = 10;
unsigned int ledDelayMs = 300;`;

const wrapAroundExample = `unsigned int x = 65535;
x = x + 1;  // Wraps to 0 on boards where unsigned int is 16-bit`;

export default function UnsignedIntDataTypeLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={unsignedIntDataTypeLesson.title}
          subtitle={unsignedIntDataTypeLesson.subtitle}
          lessonNumber={unsignedIntDataTypeLesson.lessonNumber}
          totalLessons={4}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that unsigned int stores only whole numbers that are 0 or greater.",
            "Learn unsigned int syntax, declaration, initialization, range, and memory size basics.",
            "Compare int vs unsigned int and signed vs unsigned values in beginner-friendly language.",
            "Understand overflow (wrap-around) and common mistakes with unsigned counters.",
            "Read a simple Arduino example that increases a counter each loop.",
            "Apply best practices when using unsigned int in ESP32/Arduino projects."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is unsigned int
              </h3>
              <p className="mt-2">
                <code>unsigned int</code> is a whole-number data type that stores only
                non-negative values. That means it can store <code>0</code>,{" "}
                <code>1</code>, <code>50</code>, and other positive values, but not
                negative values like <code>-1</code>.
              </p>
              <p className="mt-2">
                In embedded systems, this is useful when a value naturally counts upward,
                such as button presses, sensor sample counts, menu indexes, or how many
                times an LED has blinked.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                unsigned int Syntax
              </h3>
              <p className="mt-2">
                The basic syntax is:
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>unsigned int variableName;</code>
              </pre>
              <p className="mt-3">
                You can also declare and assign a value in one line, or declare multiple
                <code> unsigned int </code>variables for different non-negative values.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{unsignedSyntaxExamples}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                Declaring unsigned int Variables
              </h3>
              <p className="mt-2">
                Declaring means creating a variable name and choosing its data type.
                Example:
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`unsigned int totalBlinks;\nunsigned int ledIndex;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                Initializing unsigned int
              </h3>
              <p className="mt-2">
                Initializing means giving the variable its first value. Beginners often
                start counters at <code>0</code>.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`unsigned int totalBlinks = 0;\nunsigned int samples = 10;`}</code>
              </pre>
              <p className="mt-3">
                If you do not initialize a local variable, it may start with an
                unpredictable value. For beginners, it is a best practice to initialize
                variables clearly every time.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">unsigned int Range</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>unsigned int</code> stores values from <code>0</code> up to a
                  maximum positive value (platform-dependent). On many classic Arduino
                  boards (16-bit <code>unsigned int</code>) the range is{" "}
                  <code>0</code> to <code>65535</code>. On ESP32,{" "}
                  <code>unsigned int</code> is commonly 32-bit, so the range is much
                  larger.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Beginner rule: always check the board/platform documentation if exact
                  limits matter.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">unsigned int Memory Size</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Memory size can vary by board/platform. Many Arduino examples teach{" "}
                  <code>unsigned int</code> as 2 bytes on AVR boards, while ESP32 often
                  uses 4 bytes for <code>unsigned int</code>.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Key idea: more bytes usually means a larger range of values. Memory size
                  and range are connected.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">When to Use unsigned int</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>unsigned int totalBlinks = 0;</code> is a good choice because
                  blink count increases and should not be negative. It is also useful for
                  indexes, sizes, and counts.
                </p>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/75">
                  <li>Counter values (blinks, button presses, samples)</li>
                  <li>Array indexes (when you know index cannot be negative)</li>
                  <li>Timing values in milliseconds (small ranges)</li>
                </ul>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">
                  Why unsigned int Cannot Store Negative Values
                </h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Because all available bits are used for non-negative values, there is no
                  sign (minus) representation in <code>unsigned int</code>. That is why
                  it cannot represent values like <code>-1</code>.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  If you try to force a negative idea into an unsigned variable (for
                  example subtracting below 0), the result may wrap to a large positive
                  number instead of showing a negative value.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of a visitor counter at a shop entrance. It counts 0, 1, 2, 3...
                and should not become negative. That is a good match for{" "}
                <code>unsigned int</code>.
              </p>
            </div>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="signed-vs-unsigned">
          <h2 id="signed-vs-unsigned" className="text-xl font-semibold text-text">
            Signed vs Unsigned Numbers
          </h2>
          <p className="mt-3 text-base leading-7 text-text/80">
            A <strong>signed</strong> number can be positive or negative. An{" "}
            <strong>unsigned</strong> number can only be zero or positive.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">Signed (example: int)</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Can store values like <code>-5</code>, <code>0</code>, <code>20</code>.
              </p>
            </div>
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">Unsigned (example: unsigned int)</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Can store values like <code>0</code>, <code>1</code>, <code>100</code>,
                but not <code>-1</code>.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            Real-life idea: temperature can be signed (it may go below zero in some
            places), but a people counter at a door is usually unsigned because you count
            from 0 upward.
          </p>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="unsigned-vs-int">
          <h2 id="unsigned-vs-int" className="text-xl font-semibold text-text">
            unsigned int vs int (Comparison)
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-text/10">
            <table className="min-w-full divide-y divide-text/10 text-sm">
              <thead className="bg-primary/5 text-left text-xs uppercase tracking-wide text-text/70">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3">int</th>
                  <th className="px-4 py-3">unsigned int</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-text/10">
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Negative values</td>
                  <td className="px-4 py-3 text-text/80">Yes</td>
                  <td className="px-4 py-3 text-text/80">No</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Counters</td>
                  <td className="px-4 py-3 text-text/80">Can work</td>
                  <td className="px-4 py-3 text-text/80">Great when never below zero</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Risk when subtracting</td>
                  <td className="px-4 py-3 text-text/80">Can go negative normally</td>
                  <td className="px-4 py-3 text-text/80">May wrap around unexpectedly</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            Choose <code>int</code> when the value may go below zero. Choose{" "}
            <code>unsigned int</code> when the value is truly non-negative and you want a
            clearer meaning for the variable.
          </p>
        </section>

        <section aria-labelledby="code-example" className="edu-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="code-example" className="text-lg font-semibold text-text">
                Code Example
              </h2>
              <p className="mt-1 text-sm text-text/70">
                This example uses <code>unsigned int</code> to track how many blink
                cycles have completed.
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

        <section className="edu-card p-6 sm:p-8" aria-labelledby="line-by-line">
          <h2 id="line-by-line" className="text-xl font-semibold text-text">
            Practical Example Explanation (Line by Line)
          </h2>
          <ol className="mt-4 space-y-3 text-sm leading-6 text-text/80 list-decimal pl-5">
            <li>
              <code>unsigned int ledIndex = 0;</code> creates a non-negative variable.
              (This line is included to show unsigned syntax clearly.)
            </li>
            <li>
              <code>unsigned int totalBlinks = 0;</code> creates the main blink counter.
              It starts at <code>0</code> because no blink cycle has completed yet.
            </li>
            <li>
              <code>Serial.begin(115200);</code> starts serial output for debugging so we
              can monitor what the program is doing.
            </li>
            <li>
              <code>pinMode(2, OUTPUT);</code> prepares the LED pin as output.
            </li>
            <li>
              <code>digitalWrite(2, HIGH);</code> turns the LED on.
            </li>
            <li>
              <code>delay(300);</code> waits so the LED on-state is visible.
            </li>
            <li>
              <code>digitalWrite(2, LOW);</code> turns the LED off.
            </li>
            <li>
              <code>totalBlinks = totalBlinks + 1;</code> increases the counter after a
              full blink cycle. This is the main line that demonstrates{" "}
              <code>unsigned int</code> as a counter.
            </li>
            <li>
              <code>Serial.println(...);</code> prints a message so you can observe the
              program flow.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Imagine a factory machine counting how many bottles passed a sensor. Every
              completed bottle increases the count by 1, just like{" "}
              <code>totalBlinks</code> increases after each blink cycle.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="overflow-wrap">
          <h2 id="overflow-wrap" className="text-xl font-semibold text-text">
            Overflow and Wrap-Around
          </h2>
          <p className="mt-3 text-sm leading-6 text-text/80">
            If an <code>unsigned int</code> keeps increasing and reaches its maximum
            value, the next increase does not become negative. Instead, it wraps back to
            a small value (often <code>0</code>). This is called <strong>wrap-around</strong>.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
            <code>{wrapAroundExample}</code>
          </pre>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Why this matters</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              If you are counting events for a long time, wrap-around may cause confusing
              results unless you plan for it.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with unsigned int
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using unsigned int for values that may need to go negative later.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Subtracting from an unsigned int without checking if it is already 0.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Choosing a data type before thinking about the real range of values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>
                Assuming <code>unsigned int</code> has the same size on every board.
              </span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for unsigned int
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use it for counters, sizes, and indexes that should never be negative.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Initialize variables clearly (for example, start counters at 0).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Be careful with subtraction and check boundaries before decreasing.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Choose descriptive names like <code>blinkCounter</code> or <code>sampleCount</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>
                Add comments when wrap-around could affect program logic (timers, long-running counters).
              </span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6">
          <h2 className="text-lg font-semibold text-text">Practice Task</h2>
          <ol className="mt-3 space-y-3 text-sm leading-6 text-text/80">
            <li>
              Rename <code>totalBlinks</code> to <code>blinkCounter</code>.
            </li>
            <li>
              Add another <code>unsigned int</code> variable to count how many times the LED
              turns ON only.
            </li>
            <li>
              Explain why <code>unsigned int</code> is a better choice than <code>int</code>{" "}
              for this counter example.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and practice changing counter values and delays
                while reading the variable memory panel.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${unsignedIntDataTypeLesson.simulatorExampleId}`}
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
