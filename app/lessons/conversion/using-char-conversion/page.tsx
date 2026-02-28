import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingCharConversionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;

int asciiA = 65;
int asciiZ = 90;
int digitCode = 51;
int symbolCode = 35;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  char letterA = char(asciiA);
  char letterZ = char(asciiZ);
  char digit = char(digitCode);
  char symbol = char(symbolCode);

  if (letterA == 'A') {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("char(65)=");
  Serial.print(letterA);
  Serial.print(", char(90)=");
  Serial.print(letterZ);
  Serial.print(", char(51)=");
  Serial.print(digit);
  Serial.print(", char(35)=");
  Serial.println(symbol);

  delay(800);
}`;

export default function UsingCharConversionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Conversion"
          title={usingCharConversionLesson.title}
          subtitle={usingCharConversionLesson.subtitle}
          lessonNumber={usingCharConversionLesson.lessonNumber}
          totalLessons={61}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what char() conversion does in Arduino.",
            "Learn how numbers map to characters using ASCII-style codes.",
            "Differentiate char() conversion from declaring a char variable.",
            "Use char() safely when building Serial text or protocol bytes.",
            "Avoid mistakes when converting out-of-range or unintended values.",
            "Handle printable vs non-printable char codes correctly in Serial output."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is char() Conversion</h3>
              <p className="mt-2">
                <code>char()</code> converts a numeric value into <code>char</code> type.
              </p>
              <p className="mt-2">
                In practice, the resulting character is interpreted by its code value (commonly ASCII for
                printable text).
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">char() Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`char c = char(value);
char startByte = char(2);`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How char() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Evaluate source number/expression.</li>
                <li>Take low 8-bit character value.</li>
                <li>Store value in char variable.</li>
                <li>When printed, display mapped character if printable.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If code is non-printable (for example control characters), Serial output may look blank or
                behave unexpectedly. In those cases, also print numeric code for debugging clarity.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Type Casting Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Casting means explicitly forcing one type into another.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-primary/20 bg-bg p-3 text-xs text-text">
                <code>{`int code = 65;
char letter = char(code); // 'A'`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">char() vs char Variable</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  <code>char x;</code> declares a variable type.
                </li>
                <li>
                  <code>char(expr)</code> converts an expression result to char.
                </li>
                <li>
                  You can combine both: <code>char x = char(value);</code>
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Quick rule: left side defines storage type, right side controls conversion behavior.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use char()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Converting numeric codes to readable characters in Serial Monitor.</li>
                <li>Building lightweight text/packet protocol markers.</li>
                <li>Generating symbol/digit/letter output from computed values.</li>
                <li>Converting keypad/button numeric codes into character commands.</li>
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
                This sketch converts numeric codes to characters and prints them in Serial output.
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
            <li><code>char(65)</code> becomes <code>'A'</code>.</li>
            <li><code>char(90)</code> becomes <code>'Z'</code>.</li>
            <li><code>char(51)</code> becomes <code>'3'</code> (digit character).</li>
            <li><code>char(35)</code> becomes <code>'#'</code> symbol.</li>
            <li>LED turns ON only if converted value matches <code>'A'</code>.</li>
            <li>Serial prints converted characters so mapping is visible clearly.</li>
            <li>
              This is useful when incoming numeric code should be interpreted as command letters or symbols.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Numeric value is evaluated first.</li>
            <li>Conversion turns it into char code value.</li>
            <li>Program uses char in comparison and output.</li>
            <li>Serial displays printable character if code maps to printable range.</li>
            <li>For non-printable codes, numeric debug prints are safer than direct char prints.</li>
          </ol>
          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <table className="w-full min-w-[560px] text-left text-xs text-text/80">
              <thead>
                <tr className="border-b border-text/10">
                  <th className="py-2 pr-3 font-semibold">Input</th>
                  <th className="py-2 pr-3 font-semibold">char(input)</th>
                  <th className="py-2 font-semibold">Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">65</td>
                  <td className="py-2 pr-3">A</td>
                  <td className="py-2">Uppercase letter A</td>
                </tr>
                <tr className="border-b border-text/10">
                  <td className="py-2 pr-3">51</td>
                  <td className="py-2 pr-3">3</td>
                  <td className="py-2">Digit character 3</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">35</td>
                  <td className="py-2 pr-3">#</td>
                  <td className="py-2">Symbol hash</td>
                </tr>
                <tr className="border-t border-text/10">
                  <td className="py-2 pr-3">10</td>
                  <td className="py-2 pr-3">(control)</td>
                  <td className="py-2">Line-feed/newline control code</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with char()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming numeric value prints as number after converting to char.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using non-printable control codes and expecting readable text.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>'3'</code> character with numeric value <code>3</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Comparing char codes incorrectly without quotes (e.g., <code>A</code> instead of <code>'A'</code>).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Assuming <code>char(3)</code> means digit <code>'3'</code>; it is actually control code 3.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for char()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear comments when converting protocol byte values to characters.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep printable range checks if output should remain human-readable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use single quotes for char literals: <code>'A'</code>, <code>'#'</code>, <code>'0'</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Verify conversion behavior with Serial logs while building logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>When unsure, print both char and integer code to avoid interpretation mistakes.</span>
            </li>
          </ul>
        </section>

        {usingCharConversionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and inspect char() conversion outputs step-by-step.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingCharConversionLesson.simulatorExampleId}`}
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
