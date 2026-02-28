import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingUnsignedIntConversionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

int rawButtonCount = -12;
int adcValue = 1023;
int delayMs = 500;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  unsigned int safeCount = (unsigned int)rawButtonCount;
  unsigned int pwmLevel = (unsigned int)(adcValue / 4);
  unsigned int blinkWindow = (unsigned int)(delayMs * 2);

  if (pwmLevel > 180) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("rawButtonCount=");
  Serial.print(rawButtonCount);
  Serial.print(", (unsigned int)rawButtonCount=");
  Serial.print(safeCount);
  Serial.print(", pwmLevel=");
  Serial.print(pwmLevel);
  Serial.print(", blinkWindow=");
  Serial.println(blinkWindow);

  delay(800);
}`;

export default function UsingUnsignedIntConversionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Conversion"
          title={usingUnsignedIntConversionLesson.title}
          subtitle={usingUnsignedIntConversionLesson.subtitle}
          lessonNumber={usingUnsignedIntConversionLesson.lessonNumber}
          totalLessons={65}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what (unsigned int) conversion does in Arduino.",
            "Learn syntax and how explicit casting changes type behavior.",
            "Differentiate (unsigned int) casting from declaring unsigned int variables.",
            "Use (unsigned int) in non-negative counters and hardware-oriented math.",
            "Avoid wrap-around mistakes when converting negative values.",
            "Handle signed-vs-unsigned comparisons safely in real code."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is (unsigned int) Conversion</h3>
              <p className="mt-2">
                <code>(unsigned int)</code> conversion casts a value into unsigned integer type.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Unsigned int stores non-negative whole numbers. If source value is negative, conversion wraps
                into unsigned range.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">(unsigned int) Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`unsigned int count = (unsigned int)value;
unsigned int level = (unsigned int)(sensor / 4);`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How (unsigned int) Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate source value/expression.</li>
                <li>Convert numeric bits into unsigned int interpretation.</li>
                <li>Store resulting non-negative representation.</li>
                <li>Use result in later logic/output operations.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Negative inputs do not stay negative after conversion; they map to large positive values.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Cast timing matters: converting early can change comparison outcomes and branch behavior.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Type Casting Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Type casting explicitly forces a value into another type.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`int x = -12;
unsigned int y = (unsigned int)x;`}</code>
              </pre>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Here, <code>y</code> becomes a large positive value due to wrap-around interpretation.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is not an error in compiler behavior; it is expected unsigned conversion logic.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                (unsigned int) vs unsigned int Variable
              </h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>unsigned int v;</code> declares a variable type.</li>
                <li><code>(unsigned int)expr</code> converts expression result to unsigned int.</li>
                <li>
                  Combined usage: <code>unsigned int v = (unsigned int)expr;</code>
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Declaration defines container type; cast defines expression conversion right now.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use (unsigned int)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Non-negative counters and index-like values.</li>
                <li>Hardware APIs expecting unsigned integer inputs.</li>
                <li>Range-limited positive math in PWM/timing-style logic.</li>
                <li>Compact storage for values that should never be below zero.</li>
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
                This sketch converts signed values to unsigned int and shows conversion effects in Serial output.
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
            <li><code>(unsigned int)rawButtonCount</code> converts negative source into unsigned form.</li>
            <li><code>pwmLevel</code> uses cast after scaling expression.</li>
            <li><code>blinkWindow</code> creates positive timing window from integer math.</li>
            <li>LED logic uses converted positive threshold comparison.</li>
            <li>Serial output prints source and converted values for clarity.</li>
            <li>
              This helps beginners see why negative-to-unsigned conversion can produce unexpectedly large
              numbers.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Expression is evaluated first.</li>
            <li>Cast reinterprets result as unsigned int domain.</li>
            <li>Negative source values wrap to high positive values.</li>
            <li>Converted values drive comparisons and Serial logs.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4 text-sm leading-6 text-text/80">
            Key idea: unsigned types cannot represent negative values, so conversion wraps instead.
          </div>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[620px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Source int</th>
                  <th className="py-2 pr-3 font-semibold">(unsigned int) result</th>
                  <th className="py-2 font-semibold">Reason</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">25</td>
                  <td className="py-2 pr-3">25</td>
                  <td className="py-2">Already non-negative.</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">-1</td>
                  <td className="py-2 pr-3">Large max-like value</td>
                  <td className="py-2">Wraps in unsigned domain.</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">-12</td>
                  <td className="py-2 pr-3">Large positive value</td>
                  <td className="py-2">Two's complement reinterpretation.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with (unsigned int)
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting negative values to stay negative after unsigned conversion.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting wrap-around behavior when debugging large converted numbers.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing signed/unsigned comparisons without clear type intent.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using unsigned type where negative sentinel values are required.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing signed int and unsigned int directly without explicit cast strategy.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming converted value represents a clamped zero instead of wrapped value.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for (unsigned int)
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use unsigned conversion only when value should truly be non-negative.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log source and converted values during development for visibility.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep signed/unsigned boundary handling explicit in conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document wrap behavior when conversion is intentional in project logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer explicit range validation before casting negative-prone inputs.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use consistent signed/unsigned policy across related variables.</span>
            </li>
          </ul>
        </section>

        {usingUnsignedIntConversionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe how signed values convert into unsigned results.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingUnsignedIntConversionLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/conversion" />
      </div>
    </main>
  );
}
