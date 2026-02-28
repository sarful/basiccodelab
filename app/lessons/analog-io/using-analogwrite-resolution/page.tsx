import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingAnalogWriteResolutionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int pwmValue = 0;
int stepValue = 256;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  // 12-bit PWM resolution -> range 0..4095
  analogWriteResolution(12);
}

void loop() {
  analogWrite(LED_PIN, pwmValue);

  float dutyPercent = (pwmValue / 4095.0) * 100.0;

  Serial.print("pwmValue=");
  Serial.print(pwmValue);
  Serial.print(", dutyPercent=");
  Serial.println(dutyPercent, 2);

  pwmValue = pwmValue + stepValue;

  if (pwmValue >= 4095 || pwmValue <= 0) {
    stepValue = -stepValue;
  }

  delay(120);
}`;

export default function UsingAnalogWriteResolutionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Analog I/O"
          title={usingAnalogWriteResolutionLesson.title}
          subtitle={usingAnalogWriteResolutionLesson.subtitle}
          lessonNumber={usingAnalogWriteResolutionLesson.lessonNumber}
          totalLessons={72}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what analogWriteResolution() changes in PWM output range.",
            "Learn PWM resolution math using (2^bits - 1) max value.",
            "Compare resolution and duty-cycle behavior without confusion.",
            "Configure resolution safely and scale PWM values correctly.",
            "Avoid board-support and range mismatch mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is analogWriteResolution()
              </h3>
              <p className="mt-2">
                <code>analogWriteResolution(bits)</code> defines how many bits are used for PWM
                output values.
              </p>
              <p className="mt-2">
                More bits mean more selectable PWM levels, giving finer control.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">analogWriteResolution() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`analogWriteResolution(bits);`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How analogWriteResolution() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Set resolution bit count (example: 8, 10, 12).</li>
                <li>Maximum PWM value becomes <code>(2^bits - 1)</code>.</li>
                <li><code>analogWrite()</code> then expects values in this new range.</li>
                <li>Duty-cycle precision improves with higher resolution.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">PWM Resolution Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Resolution = number of available PWM steps.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Bits</th>
                      <th className="py-2 pr-3 font-semibold">Range</th>
                      <th className="py-2 font-semibold">Total levels</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">8</td>
                      <td className="py-2 pr-3">0-255</td>
                      <td className="py-2">256</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">10</td>
                      <td className="py-2 pr-3">0-1023</td>
                      <td className="py-2">1024</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">12</td>
                      <td className="py-2 pr-3">0-4095</td>
                      <td className="py-2">4096</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Resolution vs Duty Cycle</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Duty cycle is still ON-time ratio. Resolution only changes how finely you can set
                that ratio. With higher resolution, each step changes duty by a smaller amount.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Setting PWM Resolution</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Set once in <code>setup()</code>, then keep PWM values scaled to selected resolution.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Supported Boards Note</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This API is board/core dependent. Some boards ignore it or support limited bit
                ranges. Always verify board documentation.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                When to Use analogWriteResolution()
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Need finer dimming or motor-speed control steps.</li>
                <li>Need wider control range for tuning output behavior.</li>
                <li>Using boards that expose configurable PWM resolution.</li>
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
                This sketch uses 12-bit resolution and prints both PWM value and duty percentage.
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
            <li><code>analogWriteResolution(12)</code> sets PWM range to 0-4095.</li>
            <li><code>analogWrite(LED_PIN, pwmValue)</code> applies current duty level.</li>
            <li><code>dutyPercent</code> converts raw PWM value into human-readable percent.</li>
            <li><code>pwmValue</code> changes by <code>stepValue</code> each cycle.</li>
            <li>Edge check flips direction for fade up/down pattern.</li>
            <li>Serial output validates both numeric range and percent mapping.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Resolution config sets PWM compare register scale.</li>
            <li>analogWrite value is interpreted in that configured scale.</li>
            <li>PWM hardware updates HIGH pulse width per cycle.</li>
            <li>Output device reacts to average duty-cycle energy.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with analogWriteResolution()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Keeping old 0-255 values after switching to higher resolution.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using unsupported bit depth for the current board.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming all Arduino-family boards implement this API equally.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to rescale threshold logic and fade steps.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for analogWriteResolution()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Set resolution in setup and document chosen bit depth clearly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Scale all PWM values to configured max range.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use percent logging to compare behavior across resolutions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Confirm board/core support before production use.</span>
            </li>
          </ul>
        </section>

        {usingAnalogWriteResolutionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe 12-bit PWM value and duty-percent changes.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingAnalogWriteResolutionLesson.simulatorExampleId}`}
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
