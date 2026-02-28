import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingElseStatementLesson } from "@/content/lessons";

const codeExample = `const int buttonPin = 0;
const int ledPin = 2;
int buttonState = HIGH;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(buttonPin);

  if (buttonState == LOW) {
    digitalWrite(ledPin, HIGH);
    Serial.println("Button pressed -> LED ON");
  } else {
    digitalWrite(ledPin, LOW);
    Serial.println("Button not pressed -> LED OFF");
  }

  delay(100);
}`;

export default function UsingElseStatementLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Control Structure"
          title={usingElseStatementLesson.title}
          subtitle={usingElseStatementLesson.subtitle}
          lessonNumber={usingElseStatementLesson.lessonNumber}
          totalLessons={28}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what else means in an if-else decision.",
            "Write correct else syntax with matching braces.",
            "Compare if-only and if-else behavior clearly.",
            "Use beginner-friendly else if chains for multiple conditions.",
            "Avoid common logic mistakes in true/false branches."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is else Statement</h3>
              <p className="mt-2">
                <code>else</code> is the fallback branch of a decision. It runs when the
                <code>if</code> condition is false.
              </p>
              <p className="mt-2">
                In beginner Arduino projects, <code>else</code> helps you define what should happen
                when the main condition is not met.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">else Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`if (condition) {
  // true path
} else {
  // false path
}`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How else Works</h3>
              <p className="mt-2">
                A single <code>if-else</code> chooses exactly one path each time it is checked.
              </p>
              <p className="mt-2">
                If <code>if</code> is true, <code>else</code> is skipped. If <code>if</code> is false,
                <code>else</code> runs.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">if vs if-else</h3>
                <ul className="mt-2 space-y-1 text-sm leading-6 text-text/75">
                  <li>
                    <code>if</code> only: do something when condition is true.
                  </li>
                  <li>
                    <code>if-else</code>: define behavior for both true and false.
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">else if Chain Basics</h3>
                <pre className="mt-2 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-xs text-text">
                  <code>{`if (score > 90) {
  grade = 'A';
} else if (score > 75) {
  grade = 'B';
} else {
  grade = 'C';
}`}</code>
                </pre>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use else</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Turn an LED OFF when a button is not pressed</li>
                <li>Show an error message when input is invalid</li>
                <li>Handle the default state in control systems</li>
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
                This example turns LED ON when button is pressed, otherwise it turns LED OFF.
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
            <li>
              <code>setup()</code> configures button input and LED output.
            </li>
            <li>
              <code>digitalRead(buttonPin)</code> gets the current button value.
            </li>
            <li>
              <code>if (buttonState == LOW)</code> checks pressed state with INPUT_PULLUP logic.
            </li>
            <li>
              In the true path, LED turns ON and Serial prints pressed status.
            </li>
            <li>
              In the <code>else</code> path, LED turns OFF and Serial prints release status.
            </li>
            <li>
              The loop repeats forever, so this decision runs continuously.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with else
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Placing a semicolon right after <code>if (condition);</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting braces, which can connect <code>else</code> to the wrong <code>if</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using <code>=</code> instead of <code>==</code> in conditions.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring INPUT_PULLUP logic where LOW often means button pressed.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for else
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Always write both branches clearly when outcomes differ.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use meaningful variable names so condition logic is readable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Prefer simple if-else blocks before creating long else-if chains.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Test both true and false paths in simulator or hardware.</span>
            </li>
          </ul>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and test both branches by toggling button state.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${usingElseStatementLesson.simulatorExampleId}`}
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







