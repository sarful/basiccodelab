import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { stringAndStringConstructorLesson } from "@/content/lessons";

const codeExample = `String boardName = "ESP32";
String statusText = String("Ready");
int blinkCount = 3;

void setup() {
  Serial.begin(115200);

  String message = String("Board: ") + boardName;
  String countText = String("Blink count = ") + String(blinkCount);

  Serial.println(message);
  Serial.println(statusText);
  Serial.println(countText);
}

void loop() {
  // Lesson focus is text creation in setup()
}`;

const stringSyntaxExamples = `String name;
String mode = "Auto";
String text = String(123);`;

const commonStringFunctionsExample = `text.length()
text.toUpperCase()
text.toLowerCase()
text.substring(0, 3)
text.indexOf("A")`;

export default function StringAndStringConstructorLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={stringAndStringConstructorLesson.title}
          subtitle={stringAndStringConstructorLesson.subtitle}
          lessonNumber={stringAndStringConstructorLesson.lessonNumber}
          totalLessons={7}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what String means in Arduino and how it stores text.",
            "Learn what the String() constructor does and when to use it.",
            "Compare String with char arrays in beginner-friendly language.",
            "Practice String declaration, initialization, and concatenation.",
            "Use common String functions to inspect or modify text values.",
            "Build readable Serial messages by combining labels and converted number values."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is String in Arduino</h3>
              <p className="mt-2">
                <code>String</code> in Arduino is a data type used to store text, such as
                words, sentences, or messages you want to print to Serial.
              </p>
              <p className="mt-2">
                Example text values include <code>"Hello"</code>, <code>"ESP32"</code>, and{" "}
                <code>"Sensor OK"</code>.
              </p>
              <p className="mt-2">
                Beginners often use <code>String</code> first because it makes Serial
                messages easier to read and write compared to lower-level text handling.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">What is String() Constructor</h3>
              <p className="mt-2">
                <code>String()</code> is a constructor that creates a <code>String</code>{" "}
                object from another value, such as a number, character, or text literal.
              </p>
              <p className="mt-2">
                It is commonly used when you want to convert values into text before
                combining them into a message.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`String countText = String(123);\nString label = String("LED");`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                This is especially helpful when printing mixed data like numbers + words,
                such as <code>"Count: 5"</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">String vs char Array</h3>
              <p className="mt-2">
                A <code>String</code> is easier for beginners because it gives helpful text
                features like concatenation and functions. A <code>char</code> array is a
                lower-level way to store text and is more manual to manage.
              </p>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-text/10 bg-bg p-4">
                  <p className="font-semibold text-text">String</p>
                  <p className="mt-2 text-sm leading-6 text-text/75">
                    Beginner-friendly, easier to read and combine text.
                  </p>
                </div>
                <div className="rounded-xl border border-text/10 bg-bg p-4">
                  <p className="font-semibold text-text">char Array</p>
                  <p className="mt-2 text-sm leading-6 text-text/75">
                    More manual, useful later when learning C-style strings and memory control.
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Beginner rule: use <code>String</code> first for learning and readability.
                Learn <code>char</code> arrays later when you want deeper memory control.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">String Syntax</h3>
              <p className="mt-2">Basic syntax:</p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>String variableName;</code>
              </pre>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{stringSyntaxExamples}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                <code>String</code> (capital S) is the Arduino text class. Writing{" "}
                <code>string</code> (lowercase s) is a common beginner mistake.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Declaring String Variables</h3>
              <p className="mt-2">
                Declaring means creating a variable and choosing <code>String</code> as the
                type so it can hold text.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`String deviceName;\nString statusMessage;`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Initializing String</h3>
              <p className="mt-2">
                Initializing means giving a starting text value.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`String boardName = "ESP32";\nString mode = "Ready";`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Initializing text clearly makes debugging easier because you know what the
                program should print before any updates happen.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Creating String with String()</h3>
              <p className="mt-2">
                Use <code>String()</code> when you want to turn numbers or other values into
                text. This is very useful for Serial messages.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`int count = 5;\nString text = String(count);   // "5"`}</code>
              </pre>
              <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
                <p className="text-sm font-semibold text-text">Important idea</p>
                <p className="mt-2 text-sm leading-6 text-text/80">
                  <code>5</code> is a number, but <code>"5"</code> is text.{" "}
                  <code>String(5)</code> converts the number into text so it can be joined
                  with other words.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">String Concatenation</h3>
              <p className="mt-2">
                Concatenation means joining text together. In Arduino <code>String</code>,
                the <code>+</code> operator is commonly used.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`String name = "ESP32";\nString msg = "Board: " + name;`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                When combining numbers and text, <code>String(number)</code> helps convert
                the number to text first.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                This is called building a message dynamically, which is very common in
                sensor projects and Serial debugging.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Common String Functions</h3>
              <p className="mt-2">
                Arduino <code>String</code> has useful functions for checking and modifying text.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{commonStringFunctionsExample}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Example uses: checking message length, converting case, or finding characters.
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-text/10 bg-bg p-4">
                  <p className="text-sm font-semibold text-text">length()</p>
                  <p className="mt-2 text-sm leading-6 text-text/75">
                    Counts how many characters are in the text.
                  </p>
                </div>
                <div className="rounded-xl border border-text/10 bg-bg p-4">
                  <p className="text-sm font-semibold text-text">substring()</p>
                  <p className="mt-2 text-sm leading-6 text-text/75">
                    Extracts part of the text (useful for parsing).
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use String</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Serial debug messages and labels</li>
                <li>UI/menu text on displays</li>
                <li>Combining text with sensor values for readable output</li>
                <li>Beginner learning projects where readability matters most</li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-text/80">
                For larger advanced projects, you may later learn more memory-efficient
                text strategies. For beginner lessons, <code>String</code> is a practical
                and readable choice.
              </p>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A temperature monitor may build and print text like{" "}
                <code>"Room Temp: 28 C"</code> by joining a label and a converted number
                using <code>String()</code>.
              </p>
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
                This example shows how to create text with <code>String</code> and{" "}
                <code>String()</code> before printing messages.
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
              <li>How to declare and initialize String variables</li>
              <li>How to create Strings using <code>String()</code></li>
              <li>How to concatenate text and converted numbers</li>
              <li>How to print readable messages to Serial</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>String boardName = "ESP32";</code> creates a text variable containing the board name.
            </li>
            <li>
              <code>String statusText = String("Ready");</code> creates a String using the constructor.
            </li>
            <li>
              <code>int blinkCount = 3;</code> stores a number that we later convert to text.
            </li>
            <li>
              <code>String message = String("Board: ") + boardName;</code> joins two text values.
            </li>
            <li>
              <code>String countText = String("Blink count = ") + String(blinkCount);</code>{" "}
              converts the number to text, then joins it into one readable sentence.
            </li>
            <li>
              <code>Serial.println(...)</code> prints the final messages to the Serial Monitor.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              When reading String code, find these 3 things first:
              <code> source values</code> (like <code>boardName</code>),{" "}
              <code>converted values</code> (like <code>String(blinkCount)</code>), and{" "}
              <code>final message variables</code> (like <code>message</code> or{" "}
              <code>countText</code>).
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A sensor dashboard might build text like <code>"Temp: 28 C"</code> by joining
              labels and converted number values using <code>String()</code>.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with String
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing up <code>String</code> (type) and <code>string</code> (wrong lowercase spelling).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Trying to concatenate numbers and text without converting numbers when needed.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>String</code> objects with single characters (<code>char</code>).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using too many temporary Strings in larger projects without thinking about memory usage.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Expecting String text values to work like numbers in math operations.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for String
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>String</code> for beginner-friendly readable messages and labels.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>String()</code> to convert numbers to text before concatenation.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear variable names like <code>statusText</code>, <code>message</code>, and <code>countText</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>For advanced memory control later, learn char arrays/C-style strings step by step.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Build messages in small readable steps (create label, convert value, combine text).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Change <code>boardName</code> from <code>"ESP32"</code> to your own board label.
            </li>
            <li>
              Add a new <code>String</code> message like <code>"Status: " + statusText</code>.
            </li>
            <li>
              Change <code>blinkCount</code> and observe how <code>String(blinkCount)</code>{" "}
              changes the printed text.
            </li>
            <li>
              Try one String function like <code>toUpperCase()</code> on a message and
              explain what changes.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and practice reading Serial output while stepping through examples.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${stringAndStringConstructorLesson.simulatorExampleId}`}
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
