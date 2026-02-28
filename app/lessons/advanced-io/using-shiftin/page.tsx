import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingShiftInAdvancedIoLesson } from "@/content/lessons";

const codeExample = `const int DATA_PIN = 19;
const int CLOCK_PIN = 18;
const int LATCH_PIN = 5;

void setup() {
  pinMode(DATA_PIN, INPUT);
  pinMode(CLOCK_PIN, OUTPUT);
  pinMode(LATCH_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(LATCH_PIN, LOW);
  delayMicroseconds(5);
  digitalWrite(LATCH_PIN, HIGH);

  byte sensorByte = shiftIn(DATA_PIN, CLOCK_PIN, MSBFIRST);

  Serial.print("Raw bits: ");
  Serial.println(sensorByte, BIN);
  Serial.print("Decimal value: ");
  Serial.println(sensorByte);

  delay(300);
}`;

export default function UsingShiftInAdvancedIoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Advanced I/O"
          title={usingShiftInAdvancedIoLesson.title}
          subtitle={usingShiftInAdvancedIoLesson.subtitle}
          lessonNumber={usingShiftInAdvancedIoLesson.lessonNumber}
          totalLessons={100}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what shiftIn() does and how serial bit reading works.",
            "Learn shiftIn() syntax with data pin, clock pin, and bit order.",
            "Understand MSBFIRST vs LSBFIRST and when each is required.",
            "Use shiftIn() with shift registers to read multiple digital inputs efficiently.",
            "Decode returned bytes into individual pin/button states using bit masks.",
            "Avoid common wiring and timing mistakes in serial bit capture."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is shiftIn()</h3>
              <p className="mt-2">
                <code>shiftIn()</code> reads a byte (8 bits) of serial data from a device one bit at a time.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It is commonly used with shift registers and other serial-output digital ICs where many input
                states are sent through one data line.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">shiftIn() Syntax</h3>
              <p className="mt-2">
                <code>shiftIn(dataPin, clockPin, bitOrder);</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>dataPin</code>: pin to read incoming bit values.
                </li>
                <li>
                  <code>clockPin</code>: pin used to clock each bit read.
                </li>
                <li>
                  <code>bitOrder</code>: <code>MSBFIRST</code> or <code>LSBFIRST</code>.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example: <code>byte value = shiftIn(19, 18, MSBFIRST);</code> reads 8 serial bits and stores
                them in one byte.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How shiftIn() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Reads one bit from data pin on each clock cycle.</li>
                <li>Repeats this process 8 times to form one byte.</li>
                <li>Places each bit in final byte based on bit order setting.</li>
                <li>Returns the completed byte value to your code.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of it as reading a line of 8 boxes one-by-one and packing them into a single number.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Serial Data Reading Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Serial reading means receiving bits one-by-one over time instead of using many parallel pins.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This saves GPIO pins and makes it practical to read larger input groups with minimal wiring.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life analogy: instead of receiving 8 papers at once, you receive one paper at a time and
                stack them in order.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Bit Order (MSBFIRST vs LSBFIRST)</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>MSBFIRST</code>: reads the most significant bit first.
                </li>
                <li>
                  <code>LSBFIRST</code>: reads the least significant bit first.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Wrong bit order gives wrong values even if wiring is correct, so always match your chip
                datasheet.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If your bits look reversed in Serial Monitor, first check bit order before changing hardware.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Using shiftIn() with Shift Registers</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A shift register can capture multiple input states and send them as one serial byte.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Typical flow: latch the current inputs -&gt; shiftIn() reads byte -&gt; decode bits in software.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Example decode: <code>bool button0 = sensorByte & 0b00000001;</code> reads bit 0 state.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use shiftIn()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Reading many buttons/switches with fewer GPIO pins.</li>
                <li>Interfacing with parallel-in serial-out shift registers.</li>
                <li>Capturing compact digital status bytes from external logic.</li>
                <li>Building scalable input panels without consuming many MCU pins.</li>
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
                This example latches an input register and reads one byte using shiftIn().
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
            <li>Define data, clock, and latch pins for serial input workflow.</li>
            <li>Configure pin modes in <code>setup()</code> and start Serial output.</li>
            <li>
              Toggle latch to capture current external input states into register memory before reading.
            </li>
            <li>Call <code>shiftIn(DATA_PIN, CLOCK_PIN, MSBFIRST)</code> to read one full byte.</li>
            <li>
              Returned byte stores 8 digital states; each bit position can represent one external channel.
            </li>
            <li>Print raw binary bits and decimal value for easy verification.</li>
            <li>Repeat with a short delay for readable continuous monitoring.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>External chip places one bit on data line.</li>
            <li>Clock pulse advances to next bit position.</li>
            <li>MCU samples data line on each clock step.</li>
            <li>8 sampled bits are assembled into one byte.</li>
            <li>Byte is returned and can be decoded by bit masks.</li>
            <li>Loop repeats so your system keeps tracking external input changes.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal model: sample bit -&gt; shift/assemble -&gt; repeat 8 times -&gt; return byte.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with shiftIn()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using wrong bit order (MSBFIRST/LSBFIRST) and getting reversed values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Incorrect clock/data wiring causing unstable or random reads.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Skipping latch timing so captured input state is stale/inconsistent.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not validating bits with Serial binary output during debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Reading before latch/update step and getting stale previous-state data.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Trying to interpret decimal output without checking binary bit positions.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for shiftIn()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Match bit order to device datasheet before decoding values.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear latch-clock-data sequence and keep timing consistent.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print both binary and decimal while validating hardware.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Decode bits with masks for readable and scalable logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep clock and latch transitions clean with short timing delays if needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document which external channel maps to each bit index (bit0..bit7).</span>
            </li>
          </ul>
        </section>

        {usingShiftInAdvancedIoLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and test shift-register byte values, bit order, and serial
                  debug output flow.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingShiftInAdvancedIoLesson.simulatorExampleId}`}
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

