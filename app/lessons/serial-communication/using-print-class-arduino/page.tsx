import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingPrintClassArduinoLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int counter = 0;
float voltage = 3.27;
bool ledState = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  ledState = !ledState;
  digitalWrite(LED_PIN, ledState ? HIGH : LOW);

  Serial.print("Counter: ");
  Serial.print(counter);
  Serial.print(" | Voltage: ");
  Serial.print(voltage, 2);
  Serial.print(" V | LED: ");
  Serial.println(ledState ? "ON" : "OFF");

  counter++;
  voltage = voltage + 0.01;
  delay(500);
}`;

export default function UsingPrintClassArduinoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Serial Communication"
          title={usingPrintClassArduinoLesson.title}
          subtitle={usingPrintClassArduinoLesson.subtitle}
          lessonNumber={usingPrintClassArduinoLesson.lessonNumber}
          totalLessons={74}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the Arduino Print class is and why Serial uses it.",
            "Learn the exact difference between print() and println() in real output logs.",
            "Print int, float, bool, and text values with readable labels and separators.",
            "Format output using decimal precision and base formats (DEC, HEX, BIN).",
            "Avoid common beginner mistakes that make Serial Monitor output confusing."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is the Print Class</h3>
              <p className="mt-2">
                The <code>Print</code> class is a core Arduino base class that provides
                <code> print()</code> and <code>println()</code> methods.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of <code>Print</code> as a shared output engine. Many Arduino objects use it:
                <code> Serial</code>, network clients, some display libraries, and file streams.
                This is why the printing style feels consistent across different outputs.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Print Class Purpose</h3>
              <p className="mt-2">
                It gives a common way to output text/data to Serial Monitor and other stream-like outputs.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>Debugging: quickly check variable values while your code runs.</li>
                <li>Monitoring: observe sensor values over time.</li>
                <li>Validation: confirm that conditions and loops are behaving correctly.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How Print Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>You call <code>print()</code> or <code>println()</code>.</li>
                <li>Value is converted into text representation.</li>
                <li>Text is sent byte-by-byte to output stream.</li>
                <li>The serial port transmits bytes at the selected baud rate.</li>
                <li>Serial Monitor reads those bytes and renders readable characters.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">print() vs println()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>print()</code> keeps cursor on same line.</li>
                <li><code>println()</code> appends newline at end.</li>
                <li>
                  Use multiple <code>print()</code> calls to build one structured line, then finish with
                  <code> println()</code>.
                </li>
              </ul>
              <div className="mt-3 rounded-lg border border-text/10 bg-bg p-3 text-xs leading-6 text-text/80">
                Example line pattern: <code>Label: value | Label: value | Label: value</code>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Supported Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Integer types (int, long, byte)</li>
                <li>Floating point values (float, double)</li>
                <li>Text literals / String / char arrays</li>
                <li>Boolean and custom formatted expressions</li>
                <li>Numbers in different bases: <code>DEC</code>, <code>HEX</code>, <code>BIN</code></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Formatting Output</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                You can combine multiple print calls and control decimal places for float:
                <code> Serial.print(value, 2)</code>.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>Serial.print(255, HEX)</code> prints <code>FF</code>.</li>
                <li><code>Serial.print(10, BIN)</code> prints <code>1010</code>.</li>
                <li><code>Serial.print(3.14159, 2)</code> prints <code>3.14</code>.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use Print</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Debugging variable values.</li>
                <li>Monitoring sensor and state changes.</li>
                <li>Creating readable runtime logs.</li>
                <li>Explaining logic flow while learning (for example: IF branch / ELSE branch).</li>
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
                This sketch prints mixed data types using both print() and println().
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
              <code>Serial.print("Counter: ")</code> starts the line with a human-readable label.
            </li>
            <li>
              <code>Serial.print(counter)</code> prints the current integer counter value.
            </li>
            <li>
              <code>Serial.print(" | Voltage: ")</code> adds a separator so the line stays easy to scan.
            </li>
            <li>
              <code>Serial.print(voltage, 2)</code> prints voltage with exactly 2 decimal places.
            </li>
            <li>
              <code>Serial.print(" V | LED: ")</code> adds unit text and the next field label.
            </li>
            <li>
              <code>Serial.println(ledState ? "ON" : "OFF")</code> prints LED state and then moves to a new line.
            </li>
            <li>
              <code>counter++</code> and <code>voltage = voltage + 0.01</code> update values, so each next line changes.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Print class converts each value into text bytes (ASCII characters).</li>
            <li>Those bytes are placed in a serial transmit buffer.</li>
            <li>UART hardware sends buffer bytes at the selected baud speed (for example 115200).</li>
            <li>On your computer, Serial Monitor receives the bytes and displays text lines.</li>
            <li>If you print too frequently, the buffer can become a bottleneck and your loop appears slower.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with Print
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting <code>Serial.begin()</code> before printing.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using only print() and missing line breaks, causing unreadable logs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Printing too much too fast and slowing loop behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing string output manually instead of printing labels and values clearly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using very low baud rate with very high print frequency.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for Print
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear labels and separators for each value.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use decimal precision only where needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Throttle print frequency using delays or timed intervals.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use one structured line format so logs remain readable over long runs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print only data you need during debugging, then reduce output for production behavior.</span>
            </li>
          </ul>
        </section>

        {usingPrintClassArduinoLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how structured print output appears line by line.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingPrintClassArduinoLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/serial-communication" />
      </div>
    </main>
  );
}
