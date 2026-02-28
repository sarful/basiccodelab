import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingIfStatementLesson } from "@/content/lessons";

const codeExample = `const int buttonPin = 0;
const int ledPin = 2;
int buttonState = LOW;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
}

void loop() {
  buttonState = digitalRead(buttonPin);

  if (buttonState == LOW) {
    digitalWrite(ledPin, HIGH);
  } else {
    digitalWrite(ledPin, LOW);
  }
}`;

export default function UsingIfStatementLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={usingIfStatementLesson.title}
          subtitle={usingIfStatementLesson.subtitle}
          lessonNumber={usingIfStatementLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what an if statement does.",
            "Write correct if syntax with conditions.",
            "Use relational and logical operators inside if conditions.",
            "Compare if-only and if-else structures.",
            "Avoid common mistakes when writing conditional logic.",
            "Use nested if blocks in a readable, beginner-safe way."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is if Statement</h3>
              <p className="mt-2">
                An <code>if</code> statement lets your program choose what to do based on a condition.
              </p>
              <p className="mt-2">
                It is the core of decision-making in Arduino code: read a value, check a condition,
                then run the correct action.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text">if Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (condition) {
  // run this block
}`}</code>
              </pre>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text">How if Works</h3>
              <p className="mt-2">
                If the condition is true, code inside the block runs. If false, it is skipped.
              </p>
              <p className="mt-2">
                In loop-based programs, this decision can happen thousands of times per second.
                That is why clean condition logic matters.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Relational Operators in if</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Common operators: <code>==</code>, <code>!=</code>, <code>&gt;</code>,{" "}
                  <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>.
                </p>
                <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                  <code>{`if (temp > 30) { ... }\nif (count == 0) { ... }`}</code>
                </pre>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Logical Operators in if</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Combine conditions using <code>&amp;&amp;</code> (AND), <code>||</code> (OR), and{" "}
                  <code>!</code> (NOT).
                </p>
                <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                  <code>{`if (isEnabled && sensor > 100) { ... }\nif (!buttonPressed) { ... }`}</code>
                </pre>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text">if vs if-else</h3>
              <p className="mt-2">
                Use <code>if</code> for single-branch checks. Use <code>if-else</code> when both
                true and false paths need explicit behavior.
              </p>
              <p className="mt-2">
                If you only care about one case, use <code>if</code> alone. If both outcomes matter,
                <code>if-else</code> keeps behavior predictable.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text">Nested if Statements</h3>
              <p className="mt-2">
                You can place one <code>if</code> inside another for multi-step decisions, but keep
                nesting shallow for readability.
              </p>
              <p className="mt-2">
                For beginners, prefer 1-2 levels of nesting. If logic gets deeper, split checks
                into helper variables.
              </p>
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use if</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>React to button press/release</li>
                <li>Turn outputs on/off by conditions</li>
                <li>Validate ranges and thresholds</li>
              </ul>
            </div>
            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A water tank controller can use <code>if</code>: if level is low, turn pump ON;
                else turn pump OFF.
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
                This example uses if-else to control LED state from a button input.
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
              <li>How to read a digital input before decision logic</li>
              <li>How if-else maps two input states into two output actions</li>
              <li>How INPUT_PULLUP changes button interpretation (LOW often means pressed)</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Read button state into <code>buttonState</code>.</li>
            <li>Check if pressed condition is true (<code>buttonState == LOW</code> with INPUT_PULLUP).</li>
            <li>If true, turn LED ON.</li>
            <li>Else, turn LED OFF.</li>
            <li>Loop repeats and checks continuously.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Read this pattern as: <code>input -&gt; condition -&gt; action</code>. Most control
              programs follow this exact flow.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with if
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using assignment <code>=</code> instead of comparison <code>==</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Missing braces in multi-line if blocks.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring active-low logic when using INPUT_PULLUP.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Writing complex nested if blocks without clear grouping.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for if
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Write clear condition expressions and names.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer early checks and shallow nesting when possible.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use comments for non-obvious condition logic.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use intermediate boolean flags when conditions get long.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>Change logic so LED turns ON only when button is released.</li>
            <li>Add one more condition: if a second flag is false, always keep LED OFF.</li>
            <li>Write one nested if version and one combined logical-operator version.</li>
            <li>Explain which version is easier to read and why.</li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open simulator workspace and practice condition-based control flow.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingIfStatementLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter nextHref="/lessons/control-structure" />
      </div>
    </main>
  );
}







