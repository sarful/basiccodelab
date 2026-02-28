import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingAnalogWritePwmOutputLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int brightness = 0;
int stepValue = 25;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  analogWrite(LED_PIN, brightness);

  Serial.print("brightness=");
  Serial.println(brightness);

  brightness = brightness + stepValue;

  if (brightness >= 255 || brightness <= 0) {
    stepValue = -stepValue;
  }

  delay(120);
}`;

export default function UsingAnalogWritePwmOutputLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Analog I/O"
          title={usingAnalogWritePwmOutputLesson.title}
          subtitle={usingAnalogWritePwmOutputLesson.subtitle}
          lessonNumber={usingAnalogWritePwmOutputLesson.lessonNumber}
          totalLessons={71}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand how analogWrite() generates PWM-style output.",
            "Learn duty cycle meaning and how brightness maps from 0-255.",
            "Know common PWM pin requirements and board differences.",
            "Build smooth fade logic with controlled step changes.",
            "Avoid common PWM mistakes in beginner Arduino projects."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is analogWrite()</h3>
              <p className="mt-2">
                <code>analogWrite()</code> sets PWM output level on supported pins.
              </p>
              <p className="mt-2">
                PWM rapidly switches pin HIGH/LOW so devices feel an average output value.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">analogWrite() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`analogWrite(pin, value);`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How analogWrite() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Set PWM value for one output pin.</li>
                <li>Timer hardware generates high-frequency pulse waveform.</li>
                <li>Duty cycle changes according to PWM value.</li>
                <li>Device receives average energy based on duty cycle.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">PWM Concept Explained</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                PWM is not true analog voltage output. It is fast digital pulsing where ON-time ratio
                controls perceived level.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Duty Cycle Basics</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>0% duty cycle: always LOW.</li>
                <li>50% duty cycle: half cycle HIGH, half LOW.</li>
                <li>100% duty cycle: always HIGH.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">analogWrite value</th>
                      <th className="py-2 pr-3 font-semibold">Approx duty cycle</th>
                      <th className="py-2 font-semibold">LED feel</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">0</td>
                      <td className="py-2 pr-3">0%</td>
                      <td className="py-2">OFF</td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3">128</td>
                      <td className="py-2 pr-3">~50%</td>
                      <td className="py-2">Medium brightness</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">255</td>
                      <td className="py-2 pr-3">~100%</td>
                      <td className="py-2">Full brightness</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">analogWrite() Value Range</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Beginner-friendly range is usually <code>0-255</code>. Lower values mean less ON-time.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">PWM Pins on Arduino</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                PWM support depends on board and pin. Always check board pinout/docs for supported
                PWM pins.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use analogWrite()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>LED dimming and visual indicators.</li>
                <li>Motor speed control via proper driver circuits.</li>
                <li>Output level modulation where full ON/OFF is too abrupt.</li>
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
                This sketch fades LED brightness up and down using analogWrite() and step control.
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
            <li><code>brightness</code> stores current PWM value.</li>
            <li><code>analogWrite(LED_PIN, brightness)</code> applies that PWM level.</li>
            <li><code>brightness += stepValue</code> moves level up/down each cycle.</li>
            <li>When brightness hits edges, <code>stepValue</code> sign is inverted.</li>
            <li>This makes smooth fade-in/fade-out loop.</li>
            <li>Serial logs help debug PWM transitions.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU writes PWM compare value to output subsystem.</li>
            <li>Timer cycle runs continuously in background.</li>
            <li>Pin stays HIGH for duty portion, LOW for remainder.</li>
            <li>Human eye integrates pulses as brightness level.</li>
            <li>Loop updates compare value for animation effect.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with analogWrite()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using pins that do not support PWM on target board.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Passing invalid range values and expecting stable behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using too large step changes causing flicker/jumps.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Driving motors directly from MCU pin without proper driver.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for analogWrite()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Confirm PWM-capable pin before writing code.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use small step increments for smoother fades.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Clamp values in valid range for predictable output.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print PWM values while tuning animations.</span>
            </li>
          </ul>
        </section>

        {usingAnalogWritePwmOutputLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe PWM brightness values during fade cycles.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingAnalogWritePwmOutputLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/analog-io/using-analogwrite-resolution" />
      </div>
    </main>
  );
}
