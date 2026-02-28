import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingAnalogReferenceLesson } from "@/content/lessons";

const codeExample = `const int SENSOR_PIN = A0;
const int LED_PIN = 2;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  // Use board default ADC reference mode.
  analogReference(DEFAULT);
}

void loop() {
  int raw = analogRead(SENSOR_PIN);
  float normalized = raw / 4095.0;
  float estimatedVoltage = normalized * 3.3;

  if (raw > 2048) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("raw=");
  Serial.print(raw);
  Serial.print(", normalized=");
  Serial.print(normalized, 3);
  Serial.print(", estimatedVoltage=");
  Serial.println(estimatedVoltage, 3);

  delay(600);
}`;

export default function UsingAnalogReferenceLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Analog I/O"
          title={usingAnalogReferenceLesson.title}
          subtitle={usingAnalogReferenceLesson.subtitle}
          lessonNumber={usingAnalogReferenceLesson.lessonNumber}
          totalLessons={70}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what analogReference() controls in analog measurement flow.",
            "Learn how reference assumptions affect voltage conversion accuracy.",
            "Differentiate default and external reference concepts clearly.",
            "Understand common mode names and board-dependent behavior.",
            "Avoid common scaling and setup-order mistakes in ADC projects."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is analogReference()</h3>
              <p className="mt-2">
                <code>analogReference()</code> tells the ADC which reference mode to use for mapping
                analog voltage to a digital number.
              </p>
              <p className="mt-2">
                ADC values are always relative to reference behavior, so reference choice directly
                affects calculated voltage.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">analogReference() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`analogReference(DEFAULT);
analogReference(INTERNAL);
analogReference(EXTERNAL);`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Supported names depend on board family and core implementation.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How analogReference() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>ADC samples the sensor input.</li>
                <li>ADC compares sample level using selected reference mode behavior.</li>
                <li>Sample is converted to digital count (for ESP32 often 0-4095).</li>
                <li>Your voltage math scales that count using chosen assumptions.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Reference Voltage Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                General conversion idea:
              </p>
              <pre className="mt-2 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`normalized = raw / maxCount
estimatedVoltage = normalized * assumedFullScaleVoltage`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If assumed full-scale voltage does not match real ADC behavior, calculated voltage
                will be off.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Default vs External Reference</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>DEFAULT</code>: board default reference behavior.</li>
                <li><code>EXTERNAL</code>: external reference source on supported boards/pins.</li>
                <li>External mode requires correct hardware design and board support verification.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">analogReference() Modes</h3>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[640px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Mode</th>
                      <th className="py-2 pr-3 font-semibold">Idea</th>
                      <th className="py-2 font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>DEFAULT</code></td>
                      <td className="py-2 pr-3">Use default board ADC reference behavior</td>
                      <td className="py-2">Best starting point for beginners</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>INTERNAL</code></td>
                      <td className="py-2 pr-3">Use internal reference option if supported</td>
                      <td className="py-2">Board-specific availability</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>EXTERNAL</code></td>
                      <td className="py-2 pr-3">Use external reference input source</td>
                      <td className="py-2">Needs valid external wiring and docs check</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use analogReference()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>When sensor scaling assumptions need explicit reference behavior.</li>
                <li>When your board documentation recommends mode configuration.</li>
                <li>When tuning analog measurement consistency across projects.</li>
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
                This sketch sets default reference mode, reads ADC value, and estimates voltage for
                beginner visualization.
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
            <li><code>analogReference(DEFAULT)</code> sets default ADC reference mode.</li>
            <li><code>raw = analogRead(SENSOR_PIN)</code> captures ADC count.</li>
            <li><code>normalized</code> maps count into 0.0 to 1.0 range.</li>
            <li><code>estimatedVoltage</code> scales normalized value by 3.3 assumption.</li>
            <li>LED threshold demonstrates analog-driven digital reaction.</li>
            <li>Serial prints raw, normalized, and voltage estimate for debugging.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Reference mode is configured in setup before loop sampling.</li>
            <li>ADC conversion engine samples input and generates raw count.</li>
            <li>Program-side math transforms raw count to scaled values.</li>
            <li>Control and serial output consume transformed values.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[620px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Raw ADC</th>
                  <th className="py-2 pr-3 font-semibold">Normalized</th>
                  <th className="py-2 font-semibold">Estimated V (3.3V assumption)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">0</td>
                  <td className="py-2 pr-3">0.000</td>
                  <td className="py-2">0.000 V</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">2048</td>
                  <td className="py-2 pr-3">0.500</td>
                  <td className="py-2">~1.650 V</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">4095</td>
                  <td className="py-2 pr-3">1.000</td>
                  <td className="py-2">~3.300 V</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with analogReference()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using unsupported reference mode for the board.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using wrong voltage assumption in conversion formula.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Configuring mode too late after many reads.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Skipping calibration when measurement precision is required.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for analogReference()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Set reference mode in <code>setup()</code> before repeated analogRead().</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Check board documentation for supported modes and caveats.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Validate formula assumptions with measured real voltage.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep serial debug values while tuning analog thresholds.</span>
            </li>
          </ul>
        </section>

        {usingAnalogReferenceLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and inspect raw ADC values and reference-based scaling.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingAnalogReferenceLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/analog-io" />
      </div>
    </main>
  );
}
