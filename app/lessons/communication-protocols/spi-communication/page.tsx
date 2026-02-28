import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { spiCommunicationLesson } from "@/content/lessons";

const codeExample = `#include <SPI.h>

const int CS_PIN = 5;
byte txValue = 0x3A;

void setup() {
  Serial.begin(115200);
  pinMode(CS_PIN, OUTPUT);
  digitalWrite(CS_PIN, HIGH);

  SPI.begin(); // Initialize SPI bus pins and hardware
}

void loop() {
  SPI.beginTransaction(SPISettings(1000000, MSBFIRST, SPI_MODE0));

  digitalWrite(CS_PIN, LOW);               // Select slave
  byte rxValue = SPI.transfer(txValue);    // Full-duplex transfer
  digitalWrite(CS_PIN, HIGH);              // Deselect slave

  SPI.endTransaction();

  Serial.print("TX=0x");
  Serial.print(txValue, HEX);
  Serial.print(", RX=0x");
  Serial.println(rxValue, HEX);

  delay(500);
}`;

export default function SpiCommunicationLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Communication Protocols"
          title={spiCommunicationLesson.title}
          subtitle={spiCommunicationLesson.subtitle}
          lessonNumber={spiCommunicationLesson.lessonNumber}
          totalLessons={73}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand SPI architecture and why it is fast for peripherals.",
            "Know MOSI/MISO/SCK/SS line roles in real transfers.",
            "Understand mode, clock, and bit-order settings clearly.",
            "Read transaction flow from CS low to CS high safely.",
            "Avoid common SPI wiring and configuration mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is SPI</h3>
              <p className="mt-2">
                SPI (Serial Peripheral Interface) is a synchronous communication protocol between a
                controller (master) and peripherals (slaves).
              </p>
              <p className="mt-2">
                It is commonly used when you need faster transfers than I2C and simple wiring logic.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">SPI Communication Basics</h3>
              <p className="mt-2">
                Master controls timing with the SPI clock. Data is shifted bit-by-bit on each clock
                edge. SPI is usually full-duplex: sending and receiving happen together.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Master vs Slave Concept</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Master starts transaction and sets clock.</li>
                <li>Slave responds only when its CS/SS is active.</li>
                <li>One master can control multiple slaves using separate CS pins.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                SPI Signal Lines (MOSI, MISO, SCK, SS)
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>MOSI</code>: Master sends data to slave.</li>
                <li><code>MISO</code>: Slave sends data back to master.</li>
                <li><code>SCK</code>: Master clock signal.</li>
                <li><code>SS/CS</code>: Slave-select line (active LOW in most cases).</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">SPI Data Transfer Process</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Master configures SPI transaction settings.</li>
                <li>Master pulls target CS LOW.</li>
                <li>Master clocks out bits on MOSI while reading bits on MISO.</li>
                <li>Master sets CS HIGH to end frame/command.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">SPI Clock and Speed</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Clock speed is set in <code>SPISettings(clock, bitOrder, mode)</code>. Start at safe
                speed and increase gradually after communication is stable.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">SPI Modes Explained</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Modes combine clock polarity (CPOL) and phase (CPHA). Common names:{" "}
                <code>SPI_MODE0</code> to <code>SPI_MODE3</code>. Master and slave mode must match.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use SPI</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Displays, flash memory, ADC/DAC chips, high-speed sensors.</li>
                <li>When deterministic timing is important.</li>
                <li>When short wires and higher data rate are acceptable design choices.</li>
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
                This example runs one-byte SPI transfer with explicit transaction and CS control.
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
            <li><code>SPI.begin()</code> enables SPI peripheral and default pin mapping.</li>
            <li><code>SPI.beginTransaction(...)</code> applies mode, speed, and bit order.</li>
            <li>CS LOW selects the slave before transfer.</li>
            <li><code>SPI.transfer(txValue)</code> sends TX byte and receives RX byte simultaneously.</li>
            <li>CS HIGH finalizes current SPI frame.</li>
            <li><code>SPI.endTransaction()</code> releases bus config context safely.</li>
            <li>Serial output confirms transmitted and received values.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Master writes outgoing byte into SPI shift register.</li>
            <li>Clock pulses move bits out/in one edge at a time.</li>
            <li>Slave shift register responds with return bits over MISO.</li>
            <li>Master assembles received bits into final RX byte.</li>
            <li>CS deactivation ends command frame for selected slave.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with SPI
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Wrong SPI mode (CPOL/CPHA mismatch) causing garbage data.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>CS not handled correctly (left LOW too long or toggled incorrectly).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Clock too fast for slave or wiring quality.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>MOSI/MISO swapped in wiring.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for SPI
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always use transaction APIs for shared SPI bus safety.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Set each slave CS HIGH by default; activate one slave at a time.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Start slow clock (e.g., 1 MHz), then tune upward after validation.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial logging and logic analyzer when debugging unstable transfers.</span>
            </li>
          </ul>
        </section>

        {spiCommunicationLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and step through SPI transaction and chip-select flow.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${spiCommunicationLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/communication-protocols" />
      </div>
    </main>
  );
}
