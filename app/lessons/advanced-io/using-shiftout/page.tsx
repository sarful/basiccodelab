import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingShiftOutAdvancedIoLesson } from "@/content/lessons";

const codeExample = `const int DATA_PIN = 23;
const int CLOCK_PIN = 18;
const int LATCH_PIN = 5;

byte patternA = B10101010;
byte patternB = B01010101;

void setup() {
  pinMode(DATA_PIN, OUTPUT);
  pinMode(CLOCK_PIN, OUTPUT);
  pinMode(LATCH_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(LATCH_PIN, LOW);
  shiftOut(DATA_PIN, CLOCK_PIN, MSBFIRST, patternA);
  digitalWrite(LATCH_PIN, HIGH);
  Serial.println("Sent patternA");
  delay(500);

  digitalWrite(LATCH_PIN, LOW);
  shiftOut(DATA_PIN, CLOCK_PIN, MSBFIRST, patternB);
  digitalWrite(LATCH_PIN, HIGH);
  Serial.println("Sent patternB");
  delay(500);
}`;

export default function UsingShiftOutAdvancedIoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Advanced I/O"
          title={usingShiftOutAdvancedIoLesson.title}
          subtitle={usingShiftOutAdvancedIoLesson.subtitle}
          lessonNumber={usingShiftOutAdvancedIoLesson.lessonNumber}
          totalLessons={101}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what shiftOut() does and how serial bit sending works.",
            "Learn shiftOut() syntax with data, clock, bit order, and value.",
            "Understand MSBFIRST vs LSBFIRST while transmitting bytes.",
            "Use shiftOut() with shift registers for multi-output expansion.",
            "Decode and design output patterns using binary byte values.",
            "Avoid common latch/clock/data timing mistakes in output control."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is shiftOut()</h3>
              <p className="mt-2">
                <code>shiftOut()</code> sends one byte (8 bits) serially from your ESP32/Arduino to an
                external chip.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It is commonly used with output shift registers to control many LEDs or digital outputs using
                fewer MCU pins.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">shiftOut() Syntax</h3>
              <p className="mt-2">
                <code>shiftOut(dataPin, clockPin, bitOrder, value);</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>dataPin</code>: output pin that carries each bit.
                </li>
                <li>
                  <code>clockPin</code>: clock pulses that move each bit into target device.
                </li>
                <li>
                  <code>bitOrder</code>: <code>MSBFIRST</code> or <code>LSBFIRST</code>.
                </li>
                <li>
                  <code>value</code>: byte to send.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example: <code>shiftOut(23, 18, MSBFIRST, B10101010);</code> sends alternating 1/0 bits to
                the external register.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How shiftOut() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Selects the first bit according to bit order.</li>
                <li>Writes that bit on data pin.</li>
                <li>Toggles clock pin to push bit into receiver.</li>
                <li>Repeats until all 8 bits are sent.</li>
                <li>Receiver stores byte and updates outputs after latch.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of it as moving 8 boxes onto a conveyor belt, one box per clock pulse.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Serial Data Sending Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Serial sending means transmitting one bit at a time over a data line with timing pulses.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This lets one microcontroller control many outputs through expansion chips while using fewer
                GPIO pins.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Practical advantage: instead of needing 8 direct output pins, you can control 8 outputs with
                just data, clock, and latch pins.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Bit Order (MSBFIRST vs LSBFIRST)</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>MSBFIRST</code>: sends the most significant bit first.
                </li>
                <li>
                  <code>LSBFIRST</code>: sends the least significant bit first.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Wrong bit order causes wrong output mapping even if all wires are correct.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If LED pattern appears mirrored/reversed, bit order mismatch is usually the first thing to
                check.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using shiftOut() with Shift Registers</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Shift registers (like 74HC595) receive serial bits and expose them as parallel outputs.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Typical flow: pull latch LOW -&gt; shiftOut byte -&gt; pull latch HIGH to apply new output state.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                You can chain multiple shift registers to control 16, 24, or more outputs by sending multiple
                bytes in sequence.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use shiftOut()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Driving many LEDs from limited MCU pins.</li>
                <li>Controlling digital output banks through shift registers.</li>
                <li>Building scalable output panels and indicator arrays.</li>
                <li>Expanding relay/control channels in embedded prototypes.</li>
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
                This example sends alternating byte patterns to a shift register output stage.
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
            <li>Define data, clock, and latch pins used by shift register connection.</li>
            <li>Create two output patterns (<code>patternA</code> and <code>patternB</code>).</li>
            <li>In setup, configure pins as OUTPUT and start Serial debugging.</li>
            <li>Set latch LOW before writing so outputs do not flicker during transmission.</li>
            <li>Send one full byte using <code>shiftOut(..., MSBFIRST, patternA)</code>.</li>
            <li>Set latch HIGH to apply transmitted byte to output pins at once.</li>
            <li>Serial log confirms which pattern was sent at each step.</li>
            <li>Repeat for second byte pattern to demonstrate output changes over time.</li>
            <li>
              Alternating patterns help beginners verify bit order and channel mapping quickly.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Program chooses next bit from byte.</li>
            <li>Bit level is written on data pin.</li>
            <li>Clock pulse tells external chip to accept that bit.</li>
            <li>After 8 pulses, full byte is in internal shift register buffer.</li>
            <li>Latch transition updates visible output pins together.</li>
            <li>Loop repeats and keeps streaming new patterns to outputs.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal model: set data bit -&gt; pulse clock -&gt; repeat 8x -&gt; latch outputs.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with shiftOut()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Wrong bit order leads to unexpected output mapping.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Missing latch LOW/HIGH sequence causes unstable output updates.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Swapped data/clock wiring produces random or no output.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Sending values without validating bit patterns in Serial logs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Leaving latch HIGH during transmit and getting visual output glitches.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not documenting bit-to-output mapping, causing maintenance confusion later.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for shiftOut()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always confirm bit order from external chip datasheet.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use latch control to avoid visible output glitching.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep wiring short and clean for reliable clock/data timing.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log byte values in binary during bring-up and troubleshooting.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use named bit masks/constants for readable output control logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Create simple test patterns (all ON, all OFF, alternating bits) during wiring checks.</span>
            </li>
          </ul>
        </section>

        {usingShiftOutAdvancedIoLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and test serial output byte patterns with latch/clock flow.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingShiftOutAdvancedIoLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/advanced-io" />
      </div>
    </main>
  );
}

