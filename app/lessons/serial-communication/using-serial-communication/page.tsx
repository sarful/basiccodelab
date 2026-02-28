import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingSerialCommunicationLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
char incomingChar = '\\0';
bool ledState = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
  Serial.println("Serial ready. Send: '1' to turn LED ON, '0' to turn LED OFF.");
}

void loop() {
  if (Serial.available() > 0) {
    incomingChar = Serial.read();

    if (incomingChar == '1') {
      ledState = true;
      digitalWrite(LED_PIN, HIGH);
      Serial.println("LED is ON");
    } else if (incomingChar == '0') {
      ledState = false;
      digitalWrite(LED_PIN, LOW);
      Serial.println("LED is OFF");
    } else {
      Serial.print("Unknown input: ");
      Serial.println(incomingChar);
    }
  }

  delay(50);
}`;

export default function UsingSerialCommunicationLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Serial Communication"
          title={usingSerialCommunicationLesson.title}
          subtitle={usingSerialCommunicationLesson.subtitle}
          lessonNumber={usingSerialCommunicationLesson.lessonNumber}
          totalLessons={75}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what Serial communication is and why it is essential for debugging embedded systems.",
            "Use Serial.begin() correctly and match baud rate in both code and Serial Monitor.",
            "Understand print() vs println() and build clean, readable output lines.",
            "Use Serial.available() and Serial.read() safely for beginner command input handling.",
            "Avoid common mistakes like baud mismatch, missing checks, and noisy output loops."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is Serial Communication</h3>
              <p className="mt-2">
                Serial communication is a method to send and receive data one bit at a time between
                your ESP32/Arduino board and a computer (or another device).
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In beginner projects, Serial is your primary debugging window. Instead of guessing why
                something is wrong, you can print values such as sensor readings, button state, and
                decision results directly in Serial Monitor.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Serial.begin() Syntax</h3>
              <p className="mt-2">
                Use <code>Serial.begin(baudRate)</code> in <code>setup()</code> to start serial.
                Example: <code>Serial.begin(115200)</code>.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>Write it once in <code>setup()</code>, not repeatedly in <code>loop()</code>.</li>
                <li>Common baud rates: <code>9600</code>, <code>57600</code>, <code>115200</code>.</li>
                <li>Choose one value and match that exact value in Serial Monitor.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How Serial Communication Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Your code writes bytes using <code>Serial.print()</code> or <code>Serial.println()</code>.</li>
                <li>UART hardware transmits bytes at the selected baud rate.</li>
                <li>Serial Monitor receives bytes and displays them as text.</li>
                <li>When you type in Serial Monitor, bytes return to the board input buffer.</li>
                <li>Your code reads those bytes and turns them into actions (for example, LED control).</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Baud Rate Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Baud rate is the communication speed in bits per second. Both board and Serial
                Monitor must use the same value (for example, 9600 or 115200), otherwise output
                appears unreadable.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Higher baud rate means faster output, but printing too much data continuously can still
                slow your program because serial transmission takes time.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Serial.print() vs Serial.println()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>print()</code> writes text and keeps the cursor on the same line.</li>
                <li><code>println()</code> writes text and then moves to a new line.</li>
                <li>
                  Common pattern: use multiple <code>print()</code> calls for labels/values, then one
                  <code> println()</code> at the end of the line.
                </li>
              </ul>
              <div className="mt-3 rounded-lg border border-text/10 bg-bg p-3 text-xs leading-6 text-text/80">
                Example: <code>temp=27.4 | button=LOW | led=ON</code>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Serial.read() Basics</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>Serial.read()</code> reads one incoming byte from the serial input buffer.
                It is often stored in a <code>char</code> variable for command-based control.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If you send the text <code>123</code>, the board receives characters one-by-one:
                <code>'1'</code>, then <code>'2'</code>, then <code>'3'</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Serial.available() Explained</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>Serial.available()</code> returns how many bytes are waiting to be read.
                Always check this before calling <code>Serial.read()</code> to avoid invalid reads.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of it as: “Is there new input in the mailbox?” If yes, read it. If no, continue
                normal loop tasks.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use Serial</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Debug variable values and code flow.</li>
                <li>Receive simple commands from a computer.</li>
                <li>Inspect sensor and state changes during testing.</li>
                <li>Create quick diagnostics before building complex UI or networking.</li>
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
                This example reads serial commands and turns an LED ON/OFF.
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
              <code>pinMode(LED_PIN, OUTPUT)</code> prepares the LED pin so it can be controlled by code.
            </li>
            <li>
              <code>Serial.begin(115200)</code> opens the serial channel between board and computer.
            </li>
            <li>
              Startup message tells the user which commands are valid (<code>'1'</code> and <code>'0'</code>).
            </li>
            <li>
              <code>Serial.available() &gt; 0</code> protects your code from reading when buffer is empty.
            </li>
            <li>
              <code>incomingChar = Serial.read()</code> gets exactly one command byte.
            </li>
            <li>
              If input is <code>'1'</code>, program sets <code>ledState = true</code>, writes
              <code> HIGH</code>, and confirms via Serial text.
            </li>
            <li>
              If input is <code>'0'</code>, program sets <code>ledState = false</code>, writes
              <code> LOW</code>, and confirms via Serial text.
            </li>
            <li>
              Unknown input is echoed back so the user can see what was actually received.
            </li>
            <li>
              Small <code>delay(50)</code> reduces loop spam and keeps behavior stable for beginners.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>USB serial driver receives data from your computer terminal.</li>
            <li>Data bytes are placed into the board&apos;s serial RX buffer.</li>
            <li>Your loop checks buffer length via <code>Serial.available()</code>.</li>
            <li><code>Serial.read()</code> removes one byte from the buffer.</li>
            <li>Your condition logic interprets that byte as a command and controls hardware.</li>
            <li>Outgoing status text is queued in TX buffer and sent back to Serial Monitor.</li>
            <li>Serial Monitor displays feedback so you can validate internal program state.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with Serial
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Baud rate mismatch between code and Serial Monitor.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Calling <code>Serial.read()</code> without checking <code>Serial.available()</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Printing too frequently and slowing down loop execution.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing to numeric <code>1</code> instead of character <code>'1'</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting full words from one <code>Serial.read()</code> call.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for Serial
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear labels in output (for example: <code>temp=</code>, <code>state=</code>).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>println()</code> for readable line-by-line logs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use command characters (<code>'1'</code>, <code>'0'</code>, <code>'s'</code>) for simple control.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep message format consistent so logs are easy to scan during debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Throttle serial output frequency when running fast loops.</span>
            </li>
          </ul>
        </section>

        {usingSerialCommunicationLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and step through serial input handling and LED command flow.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingSerialCommunicationLesson.simulatorExampleId}`}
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
