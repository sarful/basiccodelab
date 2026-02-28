import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingRemainderOperatorLesson } from "@/content/lessons";

const codeExample = `int ledPin = 2;
int cycle = 0;
int divisor = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int remainder = cycle % divisor;

  if (remainder == 0) {
    digitalWrite(ledPin, HIGH);
    Serial.println("Even cycle -> LED ON");
  } else {
    digitalWrite(ledPin, LOW);
    Serial.println("Odd cycle -> LED OFF");
  }

  Serial.print("cycle = ");
  Serial.println(cycle);
  Serial.print("remainder = ");
  Serial.println(remainder);

  cycle = cycle + 1;
  delay(400);
}`;

export default function UsingRemainderOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingRemainderOperatorLesson.title}
          subtitle={usingRemainderOperatorLesson.subtitle}
          lessonNumber={usingRemainderOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the remainder operator (%) does.",
            "Use % to find remainder after integer division.",
            "Understand % with different integer data types.",
            "Use % for even/odd checks and periodic logic.",
            "Avoid divide-by-zero and common mistakes with % usage."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Remainder Operator (%)
              </h3>
              <p className="mt-2">
                The <code>%</code> operator gives the remainder left after integer division.
              </p>
              <p className="mt-2">
                Example: <code>7 % 3</code> gives <code>1</code> because 7 divided by 3 leaves 1.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Remainder Operator Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`remainder = a % b;
if (value % 2 == 0) { /* even */ }`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How % Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Divide left operand by right operand using integer division.</li>
                <li>Take only the leftover part.</li>
                <li>Return that leftover as the result.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Think of this as "how much is left after equal grouping."
              </p>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">Finding Remainder with %</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>10 % 3 = 1</code></li>
                <li><code>12 % 4 = 0</code></li>
                <li><code>19 % 5 = 4</code></li>
              </ul>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">% with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>int % int</code> is valid.</li>
                <li><code>long % int</code> is valid.</li>
                <li><code>float % float</code> is not supported with normal % operator in Arduino C++.</li>
              </ul>
              <div className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3">
                <table className="w-full min-w-[560px] text-left text-xs text-text/80">
                  <thead>
                    <tr className="border-b border-text/10">
                      <th className="py-2 pr-3 font-semibold">Expression</th>
                      <th className="py-2 pr-3 font-semibold">Valid?</th>
                      <th className="py-2 font-semibold">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>10 % 3</code></td>
                      <td className="py-2 pr-3">Yes</td>
                      <td className="py-2"><code>1</code></td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>25L % 4</code></td>
                      <td className="py-2 pr-3">Yes</td>
                      <td className="py-2"><code>1</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>5.5 % 2.0</code></td>
                      <td className="py-2 pr-3">No</td>
                      <td className="py-2">Use integer logic or dedicated float math functions</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">% vs Modulo Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In beginner Arduino usage, remainder and modulo are often treated similarly. Here,{" "}
                <code>%</code> returns leftover after integer division.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                For positive values in Arduino lessons, this behavior is usually enough to build reliable
                cycle-based logic.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Common Use: Even or Odd Check</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A number is even if <code>number % 2 == 0</code>. Otherwise, it is odd.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use %</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Even/odd detection</li>
                <li>Run task every N cycles</li>
                <li>Circular index wrapping</li>
                <li>Pattern-based blinking logic</li>
              </ul>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">Division by Zero Safety</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Always check divisor before using <code>%</code>. <code>value % 0</code> is invalid.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-error/20 bg-bg p-3 text-xs text-text">
                <code>{`if (divisor != 0) {
  remainder = value % divisor;
} else {
  remainder = 0;
}`}</code>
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
                This sketch uses <code>%</code> to check even/odd cycles and toggle LED state.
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
            <li><code>remainder = cycle % divisor</code> computes leftover after dividing cycle by 2.</li>
            <li>When remainder is <code>0</code>, cycle is even and LED turns ON.</li>
            <li>When remainder is <code>1</code>, cycle is odd and LED turns OFF.</li>
            <li>Serial prints both cycle and remainder values so you can verify logic.</li>
            <li><code>cycle = cycle + 1</code> moves to next iteration and repeats the pattern.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              Imagine arranging students in groups of 2. If one student is left without a pair, remainder
              is 1. If no one is left, remainder is 0.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU performs integer division on operands.</li>
            <li>Quotient is computed but not returned to your variable.</li>
            <li>Leftover value (remainder) is extracted.</li>
            <li>Remainder is stored in destination variable.</li>
            <li>Program uses this remainder in <code>if/else</code> conditions.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with %
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Trying to use <code>%</code> with float values directly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using zero as divisor (<code>value % 0</code> is invalid).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming % returns quotient instead of remainder.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting remainder logic may differ for negative values.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for %
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use integer types with <code>%</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always ensure divisor is not zero.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>remainder</code> for readability.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print remainder in Serial while debugging loop logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer positive divisors in beginner sketches for predictable patterns.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change divisor from <code>2</code> to <code>3</code> and observe new ON/OFF pattern.</li>
            <li>Run LED ON only when <code>cycle % 3 == 0</code>.</li>
            <li>Add safe check for divisor before computing remainder.</li>
            <li>Print <code>cycle % 5</code> and observe repeating sequence <code>0..4</code>.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and observe remainder-based LED behavior step by step.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingRemainderOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-division-operator"
          nextHref="/lessons/operators/using-logical-and-operator"
        />
      </div>
    </main>
  );
}
