import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { understandingStreamClassLesson } from "@/content/lessons";

const codeExample = `int setPoint = 25;
float gain = 1.5;

void setup() {
  Serial.begin(115200);
  Serial.setTimeout(300);
  Serial.println("Send command format:");
  Serial.println("TEMP 30");
  Serial.println("GAIN 2.25");
}

void loop() {
  if (Serial.available() > 0) {
    String command = Serial.readStringUntil(' ');
    command.trim();

    if (command == "TEMP") {
      int value = Serial.parseInt();
      if (value > 0) {
        setPoint = value;
        Serial.print("Updated setPoint: ");
        Serial.println(setPoint);
      } else {
        Serial.println("Invalid TEMP value");
      }
    } else if (command == "GAIN") {
      float value = Serial.parseFloat();
      if (value > 0.0) {
        gain = value;
        Serial.print("Updated gain: ");
        Serial.println(gain, 2);
      } else {
        Serial.println("Invalid GAIN value");
      }
    } else {
      Serial.print("Unknown command: ");
      Serial.println(command);
    }
  }

  delay(50);
}`;

export default function UnderstandingStreamClassLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Serial Communication"
          title={understandingStreamClassLesson.title}
          subtitle={understandingStreamClassLesson.subtitle}
          lessonNumber={understandingStreamClassLesson.lessonNumber}
          totalLessons={76}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the Stream class is and why many Arduino input sources use the same read API.",
            "Learn the exact relationship between Stream (input) and Print (output) in Serial communication.",
            "Use available(), read(), parseInt(), and parseFloat() with safer beginner-friendly patterns.",
            "Parse simple text commands into integer/float runtime settings with validation.",
            "Avoid blocking behavior, timeout confusion, and partial-command parsing mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is the Stream Class</h3>
              <p className="mt-2">
                <code>Stream</code> is an Arduino base class for reading incoming data from sources
                like Serial, WiFi clients, files, and software serial ports.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In simple terms, Stream gives you a standard way to consume incoming bytes no matter
                where they come from. This makes your input logic easier to reuse later.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Stream Class Purpose</h3>
              <p className="mt-2">
                It provides a common input API so you can use similar code patterns across different
                communication channels.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>Read one byte at a time.</li>
                <li>Check if data is available.</li>
                <li>Parse numeric values from text input.</li>
                <li>Apply the same mental model across Serial, network streams, and file streams.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How Stream Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Incoming bytes are placed in a receive buffer.</li>
                <li><code>available()</code> tells how many bytes are waiting.</li>
                <li><code>read()</code> consumes one byte from that buffer.</li>
                <li><code>parseInt()</code>/<code>parseFloat()</code> scan and convert numeric text.</li>
                <li>Your application validates and applies parsed values to runtime variables.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Stream vs Print (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>Print</code> is for output (sending data).</li>
                <li><code>Stream</code> is for input (reading/parsing data).</li>
                <li><code>Serial</code> supports both because it combines read and write behavior.</li>
                <li>
                  Typical loop pattern: read input with Stream functions, then send feedback using Print
                  functions.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Common Stream Functions</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>available()</code>, <code>read()</code>, <code>peek()</code></li>
                <li><code>readBytes()</code>, <code>readString()</code>, <code>readStringUntil()</code></li>
                <li><code>parseInt()</code>, <code>parseFloat()</code>, <code>setTimeout()</code></li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                For beginners, start with <code>available()</code> + <code>read()</code> or
                <code> readStringUntil()</code> before moving into more advanced buffer handling.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">read() and available() Basics</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Always call <code>available()</code> before <code>read()</code>. This prevents empty
                buffer reads and keeps your loop stable.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of <code>available()</code> as checking your inbox size. If inbox is zero, do not
                try to read a message yet.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">parseInt() and parseFloat()</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                These functions scan stream text and convert number tokens automatically. They are
                beginner-friendly, but they can wait for timeout if expected data does not arrive.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li><code>parseInt()</code> returns whole numbers.</li>
                <li><code>parseFloat()</code> returns decimal numbers.</li>
                <li>When parsing fails, return values may default to <code>0</code> or <code>0.0</code>.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use Stream</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Serial command interfaces for quick testing.</li>
                <li>Reading structured input from communication modules.</li>
                <li>Simple text protocol parsing in embedded projects.</li>
                <li>Any project where runtime values must be adjusted without recompiling code.</li>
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
                This example reads text commands and parses integer/float values using Stream functions.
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
            <li><code>Serial.setTimeout(300)</code> sets parser wait limit so loop is less likely to block for long.</li>
            <li><code>readStringUntil(' ')</code> reads command name (<code>TEMP</code> or <code>GAIN</code>) until first space.</li>
            <li><code>command.trim()</code> removes extra spaces/newline characters for cleaner comparisons.</li>
            <li>If command is <code>TEMP</code>, <code>parseInt()</code> reads the next integer token from stream.</li>
            <li>Integer value is validated before applying to <code>setPoint</code>.</li>
            <li>If command is <code>GAIN</code>, <code>parseFloat()</code> reads decimal token and updates <code>gain</code>.</li>
            <li>Float value is validated before update, then printed with fixed decimal formatting.</li>
            <li>Unknown command path provides feedback so user sees command mismatch immediately.</li>
            <li>Short delay keeps loop calm and avoids excessive serial traffic.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Bytes enter Serial RX buffer from your terminal input.</li>
            <li>Stream methods scan the buffer to find delimiters and numeric tokens.</li>
            <li>Parser converts token text into int/float values.</li>
            <li>If parsing times out, default fallback values (often 0) may be returned.</li>
            <li>Your code decides whether parsed values are valid before applying them.</li>
            <li>After update, Print methods send confirmation text to Serial Monitor.</li>
            <li>This read-parse-validate-print cycle repeats continuously in <code>loop()</code>.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with Stream
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Calling <code>read()</code> without checking <code>available()</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using parse functions without timeout awareness, causing blocked loops.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not validating parsed values before applying them to control logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming one read call always contains a complete command.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not clearing spaces/newlines, causing command comparison failures.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Applying parsed zero values without checking whether parse actually succeeded.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for Stream
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear command formats (example: <code>TEMP 30</code>, <code>GAIN 2.25</code>).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Set a reasonable timeout using <code>setTimeout()</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Validate parsed values before updating system variables.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Provide serial feedback messages so users know what the board accepted.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use explicit command grammar and document it in startup serial output.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep timeout short enough for responsiveness but long enough for expected user input.</span>
            </li>
          </ul>
        </section>

        {understandingStreamClassLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and step through Stream parsing flow for TEMP/GAIN commands.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${understandingStreamClassLesson.simulatorExampleId}`}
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
