import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingMultiplicationOperatorLesson } from "@/content/lessons";

const codeExample = `int ledPin = 2;
int baseDelay = 200;
int multiplier = 3;
int blinkDelay = 0;
int cycleCount = 4;
int totalBlinkTime = 0;
float voltage = 1.1;
float gain = 2.5;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  blinkDelay = baseDelay * multiplier;
  float amplifiedVoltage = voltage * gain;
  totalBlinkTime = blinkDelay * cycleCount;

  digitalWrite(ledPin, HIGH);
  delay(blinkDelay);
  digitalWrite(ledPin, LOW);
  delay(blinkDelay);

  Serial.print("blinkDelay = ");
  Serial.println(blinkDelay);
  Serial.print("amplifiedVoltage = ");
  Serial.println(amplifiedVoltage);
  Serial.print("totalBlinkTime = ");
  Serial.println(totalBlinkTime);
}`;

export default function UsingMultiplicationOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingMultiplicationOperatorLesson.title}
          subtitle={usingMultiplicationOperatorLesson.subtitle}
          lessonNumber={usingMultiplicationOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the multiplication operator (*) does.",
            "Use * with variables, constants, and expressions.",
            "Use multiplication with int and float data types.",
            "Understand * vs *= and when each is useful.",
            "Avoid overflow, precision loss, and common multiplication mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Multiplication Operator (*)
              </h3>
              <p className="mt-2">
                The <code>*</code> operator multiplies two values and returns one result.
              </p>
              <p className="mt-2">
                It is used in Arduino for scaling values, repeated timing calculations, and gain math.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Multiplication Operator Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = a * b;
scaled = sensor * 2;
total = value * count;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How * Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read the left operand.</li>
                <li>Read the right operand.</li>
                <li>Multiply both operands.</li>
                <li>Store the result into a variable or use it immediately.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Multiplication result type depends on operand types. For example, <code>int * float</code>{" "}
                results in a float value.
              </p>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">Multiplying Variables and Constants</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                You can multiply variable * variable, variable * constant, or constant * variable.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`int pwm = 50;
int scale = 3;
int output = pwm * scale;`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">* with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>int * int</code> gives int (if within range).</li>
                <li><code>long * int</code> usually gives long.</li>
                <li><code>float * int</code> gives float.</li>
                <li>Large products can overflow if destination type is too small.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 pr-3 font-semibold">Output Type</th>
                      <th className="py-2 font-semibold">Example Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>int * int</code></td>
                      <td className="py-2 pr-3">int</td>
                      <td className="py-2"><code>200 * 3 = 600</code></td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>long * int</code></td>
                      <td className="py-2 pr-3">long</td>
                      <td className="py-2"><code>5000L * 4 = 20000</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>float * float</code></td>
                      <td className="py-2 pr-3">float</td>
                      <td className="py-2"><code>1.1 * 2.5 = 2.75</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">* vs *= (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>a = a * b;</code> and <code>a *= b;</code> perform the same update.</li>
                <li><code>*=</code> is shorter when repeatedly scaling one variable.</li>
                <li>Use <code>*</code> for fresh expressions, <code>*=</code> for in-place scaling.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use *</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Scaling sensor values</li>
                <li>Converting units with a factor</li>
                <li>Computing total time (<code>singleCycle * cycleCount</code>)</li>
                <li>Applying gain/amplification values</li>
              </ul>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">Overflow in Multiplication</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Multiplication can exceed type limits faster than addition/subtraction. Use larger types
                when multiplying bigger values.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-error/20 bg-bg p-3 text-xs text-text">
                <code>{`int x = 20000;
int y = 3;
int z = x * y; // may overflow on many boards`}</code>
              </pre>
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
                This sketch uses multiplication to compute blink timing, voltage gain, and total cycle
                time.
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
            <li><code>baseDelay</code> and <code>multiplier</code> define one scaled delay value.</li>
            <li><code>blinkDelay = baseDelay * multiplier</code> sets delay from 200 to 600 ms.</li>
            <li><code>voltage * gain</code> demonstrates float multiplication with decimal precision.</li>
            <li><code>totalBlinkTime = blinkDelay * cycleCount</code> calculates total cycle duration.</li>
            <li>LED uses the multiplied delay for visible ON/OFF timing.</li>
            <li>Serial prints confirm multiplied values for easy debugging.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Think of bus fare: if one ride costs 20 and you ride 5 times, total cost is 20 * 5.
              Multiplication scales one unit by how many times it repeats.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Compiler emits multiplication instructions for operands.</li>
            <li>CPU reads both operands into registers.</li>
            <li>Multiply unit computes product in binary.</li>
            <li>Result is written to destination variable memory.</li>
            <li>Overflow can occur if result is larger than variable range.</li>
            <li>Next lines execute using updated multiplied values.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with *
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using small integer types and getting overflow in large products.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting decimal precision while storing result in int.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>*</code> with pointer syntax from C/C++ contexts.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Writing <code>x =* 2</code> instead of <code>x *= 2</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using very large constants without checking final range.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for *
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Choose data types that safely hold multiplied results.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>*=</code> for repeated scaling updates.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use explicit float values (like <code>2.0</code>) when decimal precision matters.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print intermediate results in Serial while debugging.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use long/unsigned long when products can grow quickly.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>multiplier</code> from 3 to 4 and observe <code>blinkDelay</code>.</li>
            <li>Add <code>int warmupCycles = 2;</code> then compute <code>int warmupTime = blinkDelay * warmupCycles;</code>.</li>
            <li>Create <code>float adjustedVoltage = amplifiedVoltage * 0.9;</code> and print it.</li>
            <li>Replace one multiplication with <code>*=</code> and compare readability.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and inspect multiplied values line by line.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingMultiplicationOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-subtraction-operator"
          nextHref="/lessons/operators/using-division-operator"
        />
      </div>
    </main>
  );
}
