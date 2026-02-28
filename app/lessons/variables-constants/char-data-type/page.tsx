import { CodeExplanationPanel } from "@/components/lessons/CodeExplanationPanel";
import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { charDataTypeLesson } from "@/content/lessons";

const codeExample = `char ledLabel = 'A';
char statusChar = 'O';   // O = ON, F = OFF
char newlineChar = '\\n';

void setup() {
  Serial.begin(115200);
  pinMode(2, OUTPUT);
}

void loop() {
  digitalWrite(2, HIGH);
  statusChar = 'O';
  Serial.println("LED ON");
  delay(500);

  digitalWrite(2, LOW);
  statusChar = 'F';
  Serial.println("LED OFF");
  delay(500);
}`;

const charSyntaxExamples = `char letter;
char grade = 'A';
char symbol = '#';`;

export default function CharDataTypeLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={charDataTypeLesson.title}
          subtitle={charDataTypeLesson.subtitle}
          lessonNumber={charDataTypeLesson.lessonNumber}
          totalLessons={6}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that char stores a single character such as a letter, digit, or symbol.",
            "Learn char syntax, declaration, initialization, range, and memory size basics.",
            "Compare char with byte and understand signed vs unsigned char in beginner-friendly language.",
            "Use char values to represent simple states or labels in Arduino/ESP32 code.",
            "Avoid common mistakes when working with quotes and single-character values.",
            "Explain the difference between a character like '7' and a number like 7."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is char</h3>
              <p className="mt-2">
                <code>char</code> is a data type used to store a single character, such as
                a letter (<code>'A'</code>), a digit character (<code>'7'</code>), or a
                symbol (<code>'#'</code>).
              </p>
              <p className="mt-2">
                In Arduino and ESP32 code, <code>char</code> is often used for simple
                labels, command letters, menu choices, and small status markers.
              </p>
              <p className="mt-2">
                Think of <code>char</code> as a tiny box for one symbol only. If you need
                a full word like <code>"START"</code>, then you need a string (text), not
                a single <code>char</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">char Syntax</h3>
              <p className="mt-2">Basic syntax:</p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>char variableName;</code>
              </pre>
              <p className="mt-3">
                You can also declare and initialize the value in one line using single
                quotes.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{charSyntaxExamples}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Important: <code>'A'</code> is a single character (<code>char</code>), but{" "}
                <code>"A"</code> is a text string (even though it looks short).
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Declaring char Variables</h3>
              <p className="mt-2">
                Declaring means creating a variable name and choosing <code>char</code> as
                the type so it can store one character value.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`char command;\nchar ledStateChar;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Initializing char</h3>
              <p className="mt-2">
                Initializing means giving a starting value. A <code>char</code> value is
                usually written inside single quotes like <code>'A'</code>.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`char grade = 'A';\nchar mode = 'M';`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Use single quotes for one character. Double quotes are used for strings
                (text with multiple characters).
              </p>
              <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
                <p className="text-sm font-semibold text-text">Beginner tip</p>
                <p className="mt-2 text-sm leading-6 text-text/80">
                  A digit character like <code>'5'</code> is not the same as the number{" "}
                  <code>5</code>. The first is a symbol used in text, the second is a
                  numeric value used in math.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">char Range</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>char</code> stores a small numeric value internally, which can also
                  represent a character. The exact numeric range can depend on whether
                  <code>char</code> is treated as signed or unsigned on the platform.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Beginner rule: think of <code>char</code> mainly as a single character
                  container unless you are learning ASCII numbers in more depth.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">char Memory Size</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  A <code>char</code> usually uses <strong>1 byte</strong> of memory.
                  That is one reason it is useful for compact single-character storage.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  When you need only one symbol, using <code>char</code> is simpler and
                  lighter than using a full string.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Imagine a machine display that shows one mode letter: <code>'A'</code> for
                Auto, <code>'M'</code> for Manual. A single <code>char</code> is enough to
                store that mode marker.
              </p>
            </div>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="char-vs-byte">
          <h2 id="char-vs-byte" className="text-xl font-semibold text-text">
            char vs byte (Comparison)
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-text/10">
            <table className="min-w-full divide-y divide-text/10 text-sm">
              <thead className="bg-primary/5 text-left text-xs uppercase tracking-wide text-text/70">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3">char</th>
                  <th className="px-4 py-3">byte</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-text/10">
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Main use</td>
                  <td className="px-4 py-3 text-text/80">Single characters / labels</td>
                  <td className="px-4 py-3 text-text/80">Raw small numeric values (0-255)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Memory size</td>
                  <td className="px-4 py-3 text-text/80">Usually 1 byte</td>
                  <td className="px-4 py-3 text-text/80">1 byte</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-text">Readability</td>
                  <td className="px-4 py-3 text-text/80">Good for 'A', 'B', '#'</td>
                  <td className="px-4 py-3 text-text/80">Good for numeric bytes</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            Use <code>char</code> when you want to represent a character meaningfully.
            Use <code>byte</code> when the value is mainly a small raw number.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="text-sm font-semibold text-text">Example for char</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                <code>char command = 'R';</code> (R = Run)
              </p>
            </div>
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <p className="text-sm font-semibold text-text">Example for byte</p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                <code>byte brightness = 180;</code> (numeric PWM value)
              </p>
            </div>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="signed-vs-unsigned-char">
          <h2 id="signed-vs-unsigned-char" className="text-xl font-semibold text-text">
            Signed vs Unsigned char
          </h2>
          <p className="mt-3 text-base leading-7 text-text/80">
            <code>char</code> may be signed or unsigned depending on platform/compiler
            behavior. You can also explicitly use <code>signed char</code> or{" "}
            <code>unsigned char</code> when numeric behavior matters.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">signed char</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Can represent negative and positive small numbers.
              </p>
            </div>
            <div className="rounded-xl border border-text/10 bg-bg p-4">
              <h3 className="font-semibold text-text">unsigned char</h3>
              <p className="mt-2 text-sm leading-6 text-text/75">
                Represents only non-negative values and is often used for raw byte-style
                data.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-text/75">
            If you are storing letters and symbols, you usually write <code>char</code> and
            focus on readability. If you are doing numeric operations on raw 1-byte values,
            explicitly using <code>unsigned char</code> or <code>byte</code> may be clearer.
          </p>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="why-single-char">
          <h2 id="why-single-char" className="text-xl font-semibold text-text">
            Why char Stores Single Characters
          </h2>
          <p className="mt-3 text-base leading-7 text-text/80">
            A <code>char</code> stores one small value (usually 1 byte). Character
            encoding systems (like ASCII) map letters and symbols to numeric values, so
            one byte can represent one character.
          </p>
          <p className="mt-3 text-sm leading-6 text-text/75">
            That is why <code>'A'</code> is stored as a numeric code internally, but we
            write it as a character in code for readability.
          </p>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">ASCII idea (beginner)</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Computers often use character tables (like ASCII) where each character has a
              numeric code. For example, <code>'A'</code> has a numeric code, but writing
              <code>'A'</code> in code is easier for humans to understand.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="when-to-use-char">
          <h2 id="when-to-use-char" className="text-xl font-semibold text-text">
            When to Use char
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-text/80">
            <li>Store a command letter like <code>'A'</code>, <code>'B'</code>, or <code>'R'</code></li>
            <li>Store a simple status marker like <code>'O'</code> (ON) or <code>'F'</code> (OFF)</li>
            <li>Store menu choices entered from Serial input</li>
            <li>Work with single symbols or characters in text processing</li>
          </ul>
          <p className="mt-4 text-sm leading-6 text-text/75">
            If you need words, messages, or multiple letters together, move to strings.
            <code>char</code> is best when exactly one character is enough.
          </p>
        </section>

        <section aria-labelledby="example-code" className="edu-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="example-code" className="text-lg font-semibold text-text">
                Example Code
              </h2>
              <p className="mt-1 text-sm text-text/70">
                This example uses <code>char</code> variables to label and track a simple
                LED state marker.
              </p>
            </div>
            <CopyCodeButton code={codeExample} />
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4">
            <pre className="text-sm leading-7 text-text">
              <code>{codeExample}</code>
            </pre>
          </div>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">What this example teaches</p>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-text/75">
              <li>How to declare and initialize char variables</li>
              <li>How to update a char variable during program execution</li>
              <li>How a char can be used as a readable state marker</li>
            </ul>
          </div>
        </section>

        <CodeExplanationPanel
          points={[
            "char ledLabel = 'A'; stores a single character label for the LED or channel.",
            "char statusChar = 'O'; stores a single-character status marker (O for ON, F for OFF).",
            "char newlineChar = '\\n'; shows that char can also store special characters (escape characters).",
            "setup() starts Serial and configures the LED output pin.",
            "When the LED turns ON, statusChar is updated to 'O'.",
            "When the LED turns OFF, statusChar is updated to 'F'.",
            "The char variables are small and readable for simple status tracking.",
            "This pattern is useful when you want a compact readable state without using a full string."
          ]}
        />

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-line-by-line">
          <h2 id="example-code-line-by-line" className="text-xl font-semibold text-text">
            Example Code Explanation (Line by Line)
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>char ledLabel = 'A';</code> creates a single-character label. This is
              useful when you want a short readable tag.
            </li>
            <li>
              <code>char statusChar = 'O';</code> stores a one-letter status marker for ON.
            </li>
            <li>
              <code>char newlineChar = '\\n';</code> shows that special characters can also
              be stored in a char variable.
            </li>
            <li>
              <code>Serial.begin(115200);</code> starts the Serial Monitor connection.
            </li>
            <li>
              <code>pinMode(2, OUTPUT);</code> prepares GPIO 2 so the code can control the LED.
            </li>
            <li>
              <code>statusChar = 'O';</code> updates the status marker when the LED is ON.
            </li>
            <li>
              <code>statusChar = 'F';</code> updates the status marker when the LED is OFF.
            </li>
            <li>
              The program uses simple chars as readable markers instead of longer words.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A device menu may store the current mode as one letter: <code>'S'</code> for
              Settings, <code>'R'</code> for Run, <code>'T'</code> for Test.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with char
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using double quotes (<code>"A"</code>) instead of single quotes (<code>'A'</code>) for a char.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Trying to store multiple characters like <code>'AB'</code> in one char variable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing a digit character (<code>'7'</code>) with the number <code>7</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting that char is stored as a small numeric code internally.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using char when you actually need a full word or message (use a string instead).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for char
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>char</code> for one-character labels, commands, and markers.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use single quotes for char values, like <code>'A'</code> or <code>'#'</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use descriptive names like <code>commandChar</code> or <code>statusChar</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use comments when a character has special meaning (for example, <code>'O'</code> = ON).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Pick char only when one character is enough; use strings for multi-character text.</span>
            </li>
          </ul>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and practice reading variable changes while
                stepping through LED examples.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${charDataTypeLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter nextHref="/lessons/variables-constants" />
      </div>
    </main>
  );
}
