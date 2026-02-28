import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingWireI2cCommunicationLesson } from "@/content/lessons";

const codeExample = `#include <Wire.h>

const byte SENSOR_ADDR = 0x3C;

void setup() {
  Serial.begin(115200);
  Wire.begin(); // Start as I2C master
  Serial.println("I2C master ready");
}

void loop() {
  Wire.beginTransmission(SENSOR_ADDR);
  Wire.write(0x01);      // Register address
  Wire.write(0x64);      // Example config value
  byte txStatus = Wire.endTransmission();

  Serial.print("TX status: ");
  Serial.println(txStatus);

  Wire.requestFrom(SENSOR_ADDR, (byte)2);
  if (Wire.available() >= 2) {
    byte highByte = Wire.read();
    byte lowByte = Wire.read();
    int value = (highByte << 8) | lowByte;

    Serial.print("I2C value: ");
    Serial.println(value);
  } else {
    Serial.println("No I2C data available");
  }

  delay(800);
}`;

export default function UsingWireI2cCommunicationLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Communication Protocols"
          title={usingWireI2cCommunicationLesson.title}
          subtitle={usingWireI2cCommunicationLesson.subtitle}
          lessonNumber={usingWireI2cCommunicationLesson.lessonNumber}
          totalLessons={77}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what I2C communication is and why it is useful for connecting many peripherals.",
            "Learn how the Wire library manages master-side setup, transmission, and data requests.",
            "Understand SDA/SCL wiring rules, device addressing, and byte-level transaction flow.",
            "Use Wire.write(), Wire.read(), and Wire.available() in a safe and repeatable beginner pattern.",
            "Avoid common I2C mistakes such as wrong address format, pull-up issues, and unchecked status codes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is I2C Communication</h3>
              <p className="mt-2">
                I2C (Inter-Integrated Circuit) is a two-wire communication protocol that allows one
                master to communicate with multiple slave devices using addresses.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It is widely used in Arduino/ESP32 projects because wiring stays simple even when you
                add multiple sensors and display modules.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Wire Library Overview</h3>
              <p className="mt-2">
                The <code>Wire</code> library is the standard Arduino API for I2C. It handles start,
                address, read/write bytes, and stop behavior for you.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>Begin bus with <code>Wire.begin()</code>.</li>
                <li>Send data with <code>beginTransmission()</code> + <code>write()</code> + <code>endTransmission()</code>.</li>
                <li>Receive data with <code>requestFrom()</code> + <code>available()</code> + <code>read()</code>.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">I2C Master vs Slave</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Master starts transactions and controls the clock.</li>
                <li>Slave responds when its address is requested by master.</li>
                <li>Many slaves can share the same SDA/SCL bus lines.</li>
                <li>Each slave must have a unique address on the same bus.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">I2C Signal Lines (SDA, SCL)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>SDA</code>: serial data line.</li>
                <li><code>SCL</code>: serial clock line controlled by the master.</li>
                <li>Both lines usually need pull-up resistors for stable operation.</li>
                <li>All devices must share common ground to communicate reliably.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">How Wire.begin() Works</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>Wire.begin()</code> initializes I2C hardware as master. After this, your code can
                start write and read transactions to device addresses.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In most beginner setups, calling <code>Wire.begin()</code> once inside <code>setup()</code>
                is enough to start master-mode communication.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Wire Transmission Process</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li><code>Wire.beginTransmission(address)</code> starts target write sequence.</li>
                <li><code>Wire.write(...)</code> pushes bytes into TX buffer.</li>
                <li><code>Wire.endTransmission()</code> sends buffered bytes and returns status code.</li>
                <li><code>Wire.requestFrom(...)</code> asks slave for N bytes.</li>
                <li><code>Wire.read()</code> pulls received bytes from RX buffer.</li>
                <li>Application logic converts bytes into meaningful values (registers, sensor data).</li>
              </ol>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Wire.read() and Wire.write()</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Use <code>Wire.write()</code> for outgoing bytes and <code>Wire.read()</code> for incoming
                bytes after <code>requestFrom()</code>. Always check <code>Wire.available()</code> before reading.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A common pattern is writing a register address first, then requesting bytes from that
                register. This is how many I2C sensors are read.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use I2C</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Connecting sensors, RTC modules, OLED displays, and IO expanders.</li>
                <li>When you need many peripherals with only two signal wires.</li>
                <li>When bandwidth needs are moderate and bus simplicity matters.</li>
                <li>When module ecosystem and library support are important for fast prototyping.</li>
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
                This example writes config bytes, then reads two bytes from an I2C device.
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
            <li><code>Wire.begin()</code> initializes ESP32/Arduino as I2C master device.</li>
            <li><code>beginTransmission(0x3C)</code> selects the target slave address.</li>
            <li>First <code>Wire.write(0x01)</code> sets target register address.</li>
            <li>Second <code>Wire.write(0x64)</code> sends example config payload byte.</li>
            <li><code>endTransmission()</code> sends bytes and returns status: <code>0</code> means ACK success.</li>
            <li>Status is printed to Serial so bus errors are visible during testing.</li>
            <li><code>requestFrom()</code> asks slave for exactly two bytes of data.</li>
            <li><code>Wire.available() &gt;= 2</code> ensures full payload exists before reading.</li>
            <li><code>highByte</code> and <code>lowByte</code> are combined into one 16-bit value.</li>
            <li>Final value is printed to Serial Monitor for validation and debugging.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Master generates START condition on the I2C bus.</li>
            <li>Address + write/read bit is placed on SDA and clocked by SCL.</li>
            <li>Slave sends ACK/NACK to confirm reception.</li>
            <li>Data bytes move across SDA one byte at a time with ACK steps.</li>
            <li>Master ends transaction with STOP condition.</li>
            <li>Wire library buffers bytes, then your code interprets those bytes into final values.</li>
            <li>Serial logging gives visibility into each transmission success/failure state.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with Wire
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using the wrong slave address (7-bit vs shifted address confusion).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Missing pull-up resistors on SDA/SCL, causing unstable communication.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Calling <code>Wire.read()</code> without checking <code>Wire.available()</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring <code>endTransmission()</code> status code while debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting shared GND between microcontroller and I2C modules.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Requesting more bytes than the slave actually provides.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for Wire
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Verify device address with an I2C scanner before coding full logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Check return values and print debug messages for each transaction stage.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep wire length short and shared ground stable for reliable communication.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Read datasheet register map carefully before write/read sequences.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Start with slow, simple reads first, then add multi-byte parsing logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep a consistent byte-order (endianness) rule when combining high/low bytes.</span>
            </li>
          </ul>
        </section>

        {usingWireI2cCommunicationLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and step through I2C Wire transaction flow and byte parsing.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingWireI2cCommunicationLesson.simulatorExampleId}`}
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
