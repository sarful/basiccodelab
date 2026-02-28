import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingDivisionOperatorLesson } from "@/content/lessons";

const codeExample = `int ledPin = 2;
int totalMs = 1200;
int cycles = 4;
int delayPerCycleInt = 0;
float voltageSum = 3.3;
float parts = 2.0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  delayPerCycleInt = totalMs / cycles;

  int intDivision = 5 / 2;
  float floatDivisionA = 5.0 / 2.0;
  float floatDivisionB = voltageSum / parts;

  digitalWrite(ledPin, HIGH);
  delay(delayPerCycleInt);
  digitalWrite(ledPin, LOW);
  delay(delayPerCycleInt);

  Serial.print("delayPerCycleInt = ");
  Serial.println(delayPerCycleInt);
  Serial.print("intDivision (5/2) = ");
  Serial.println(intDivision);
  Serial.print("floatDivisionA (5.0/2.0) = ");
  Serial.println(floatDivisionA);
  Serial.print("floatDivisionB = ");
  Serial.println(floatDivisionB);
}`;

export default function UsingDivisionOperatorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Operators"
          title={usingDivisionOperatorLesson.title}
          subtitle={usingDivisionOperatorLesson.subtitle}
          lessonNumber={usingDivisionOperatorLesson.lessonNumber}
          totalLessons={57}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what the division operator (/) does.",
            "Use / with variables, constants, and expressions.",
            "Understand integer vs float division behavior.",
            "Understand / vs /= and when to use each.",
            "Avoid divide-by-zero, truncation confusion, and precision mistakes."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">
                What is the Division Operator (/)
              </h3>
              <p className="mt-2">
                The <code>/</code> operator divides the left value by the right value.
              </p>
              <p className="mt-2">
                In Arduino, division is used for averages, scaling down values, and timing splits.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Division Operator Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`result = a / b;
average = total / count;
half = value / 2;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How / Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Read numerator (left operand).</li>
                <li>Read denominator (right operand).</li>
                <li>Perform division.</li>
                <li>Store result in destination variable.</li>
              </ol>
              <p className="mt-3 text-sm leading-6 text-text/75">
                The result type depends on input types. If both sides are integers, Arduino performs
                integer division.
              </p>
            </div>

            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">Dividing Variables and Constants</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                You can divide variable by variable, variable by constant, or expression by expression.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                <code>{`int total = 1000;
int parts = 4;
int each = total / parts;`}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">/ with Different Data Types</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>int / int</code> returns int (fraction removed).</li>
                <li><code>long / int</code> usually returns long.</li>
                <li><code>float / float</code> keeps decimal part.</li>
                <li>Choose type based on required precision.</li>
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
                      <td className="py-2 pr-3"><code>int / int</code></td>
                      <td className="py-2 pr-3">int</td>
                      <td className="py-2"><code>5 / 2 = 2</code></td>
                    </tr>
                    <tr className="border-b border-text/10">
                      <td className="py-2 pr-3"><code>long / int</code></td>
                      <td className="py-2 pr-3">long</td>
                      <td className="py-2"><code>1200L / 4 = 300</code></td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3"><code>float / float</code></td>
                      <td className="py-2 pr-3">float</td>
                      <td className="py-2"><code>5.0 / 2.0 = 2.5</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">/ vs /= (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>a = a / b;</code> and <code>a /= b;</code> perform same update.</li>
                <li><code>/=</code> is shorter when repeatedly reducing one value.</li>
                <li>Use <code>/</code> for fresh expressions and <code>/=</code> for in-place updates.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">Integer Division vs Float Division</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li><code>5 / 2</code> gives <code>2</code> (integer division).</li>
                <li><code>5.0 / 2.0</code> gives <code>2.5</code> (float division).</li>
                <li>Use float literals or float variables when decimals matter.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-error/20 bg-error/10 p-4">
              <h3 className="text-lg font-semibold text-text">Divide by Zero Safety</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Always validate denominator before division to prevent invalid behavior.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-error/20 bg-bg p-3 text-xs text-text">
                <code>{`if (cycles != 0) {
  delayPerCycleInt = totalMs / cycles;
} else {
  delayPerCycleInt = 0;
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use /</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Average calculations</li>
                <li>Scaling down sensor values</li>
                <li>Dividing total delay into equal parts</li>
                <li>Rate and ratio calculations</li>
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
                This example shows integer division and float division side by side.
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
            <li><code>totalMs / cycles</code> computes delay per cycle as an integer result.</li>
            <li><code>5 / 2</code> shows integer truncation (result is <code>2</code>, not 2.5).</li>
            <li><code>5.0 / 2.0</code> shows float division with decimal result (2.5).</li>
            <li><code>voltageSum / parts</code> divides float values, preserving decimals.</li>
            <li>LED timing uses calculated <code>delayPerCycleInt</code> in both ON/OFF phases.</li>
            <li>Serial lines print all divisions so behavior is easy to compare.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life analogy</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              If you have 1200 ms total and 4 equal phases, each phase gets 300 ms. Division splits a
              total into equal parts.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Compiler emits division instructions.</li>
            <li>CPU loads numerator and denominator into registers.</li>
            <li>Division unit calculates quotient.</li>
            <li>Integer mode truncates fraction; float mode keeps decimals.</li>
            <li>Result is written into destination variable.</li>
            <li>Execution continues with updated value on next line.</li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with /
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting integer division truncates decimals (<code>5 / 2 = 2</code>).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Dividing by zero due to missing safety checks.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using int type when decimal precision is required.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Writing <code>x =/ 2</code> instead of <code>x /= 2</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not guarding user/sensor denominator input before dividing.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for /
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Check denominator before division to avoid divide-by-zero.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use float types/literals when decimal results are needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>/=</code> for repeated in-place reduction.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Print results in Serial while learning integer vs float behavior.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use explicit cast or float literals when precision is required.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change <code>cycles</code> from 4 to 3 and observe new <code>delayPerCycleInt</code>.</li>
            <li>Add a denominator safety check before every division line.</li>
            <li>Compare <code>7 / 2</code> and <code>7.0 / 2.0</code> in Serial output.</li>
            <li>Replace one division expression with <code>/=</code> and compare readability.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and compare integer division and float division step by step.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingDivisionOperatorLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter
          prevHref="/lessons/operators/using-multiplication-operator"
          nextHref="/lessons/operators/using-remainder-operator"
        />
      </div>
    </main>
  );
}
