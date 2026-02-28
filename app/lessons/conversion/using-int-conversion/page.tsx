import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { usingIntConversionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

float temperatureC = 27.85;
float voltage = 3.92;
float sensorAverage = 512.67;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int tempWhole = int(temperatureC);
  int voltageWhole = int(voltage);
  int avgWhole = int(sensorAverage);
  int pwmLevel = int(voltage * 64.0);

  if (tempWhole >= 28) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("temperatureC=");
  Serial.print(temperatureC, 2);
  Serial.print(", int(temperatureC)=");
  Serial.print(tempWhole);
  Serial.print(", int(voltage)=");
  Serial.print(voltageWhole);
  Serial.print(", int(sensorAverage)=");
  Serial.print(avgWhole);
  Serial.print(", pwmLevel=");
  Serial.println(pwmLevel);

  delay(800);
}`;

export default function UsingIntConversionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Conversion"
          title={usingIntConversionLesson.title}
          subtitle={usingIntConversionLesson.subtitle}
          lessonNumber={usingIntConversionLesson.lessonNumber}
          totalLessons={63}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what int() conversion does in Arduino.",
            "Learn how decimal values become whole numbers.",
            "Differentiate int() casting from int variable declaration.",
            "Know when int() conversion is useful in embedded logic.",
            "Avoid common precision-loss mistakes with int()."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is int() Conversion</h3>
              <p className="mt-2">
                <code>int()</code> converts a value into an integer (whole number).
              </p>
              <p className="mt-2">
                For decimal values, the fractional part is removed during conversion.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">int() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`int result = int(value);
int sensorLevel = int(analogAverage);`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How int() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate source expression first.</li>
                <li>Take numeric result.</li>
                <li>Drop decimal fraction part.</li>
                <li>Store final whole number in int.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Type Casting Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Casting means explicitly forcing a value into another data type.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`float x = 12.98;
int y = int(x); // y becomes 12`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">int() vs int Variable</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>int value;</code> declares an int variable type.</li>
                <li><code>int(expr)</code> converts expression result to int.</li>
                <li>Both can appear together in one line: <code>int v = int(expr);</code></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use int()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>When logic needs whole-number thresholds.</li>
                <li>When serial output should show rounded-down integer values.</li>
                <li>When converting float sensor values for integer-only APIs.</li>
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
                This sketch converts float values using int() and compares whole-number results in logic.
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
            <li><code>int(temperatureC)</code> removes decimal part and stores whole number.</li>
            <li><code>int(voltage)</code> converts voltage to integer for simplified display.</li>
            <li><code>int(sensorAverage)</code> converts averaged reading for integer checks.</li>
            <li><code>pwmLevel</code> shows conversion after expression multiplication.</li>
            <li>LED threshold uses integer value to decide ON/OFF state.</li>
            <li>Serial output compares original float values with converted int values.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Expression computes in source type (often float).</li>
            <li>Cast converts final numeric value to int.</li>
            <li>Fractional part is discarded.</li>
            <li>Converted whole number is used for logic/output.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with int()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming int() rounds values instead of truncating decimals.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Converting too early and losing precision needed later.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using int cast in code that still needs decimal behavior.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for int()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep calculations in float until final conversion point.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document when truncation is intentional.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use Serial prints while learning conversion behavior.</span>
            </li>
          </ul>
        </section>

        <LessonNavFooter nextHref="/lessons/conversion" />
      </div>
    </main>
  );
}
