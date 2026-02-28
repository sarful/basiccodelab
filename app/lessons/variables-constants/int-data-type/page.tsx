import { CodeExplanationPanel } from "@/components/lessons/CodeExplanationPanel";
import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { intDataTypeLesson } from "@/content/lessons";

const codeExample = `int blinkDelay = 1000;
int blinkCount = 0;

void setup() {
  pinMode(2, OUTPUT);
}

void loop() {
  digitalWrite(2, HIGH);
  delay(blinkDelay);

  digitalWrite(2, LOW);
  delay(blinkDelay);

  blinkCount = blinkCount + 1;
}`;

export default function IntDataTypeLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={intDataTypeLesson.title}
          subtitle={intDataTypeLesson.subtitle}
          lessonNumber={intDataTypeLesson.lessonNumber}
          totalLessons={4}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that int stores whole numbers (no decimal point).",
            "Use int variables for counters, delays, and simple sensor values.",
            "Read and update an int value line by line in Arduino code.",
            "Explain how int helps an ESP32 remember changing values while a program runs."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is int in Arduino?</h3>
              <p className="mt-2">
                In Arduino and ESP32 code, <code>int</code> is a data type used to
                store whole numbers such as <code>0</code>, <code>5</code>,{" "}
                <code>100</code>, or <code>-3</code>. It does not store decimal
                values like <code>3.14</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                Why is int useful in ESP32 projects?
              </h3>
              <p className="mt-2">
                ESP32 programs often need whole-number values for things like LED pin
                numbers, delay times, counters, and sensor readings. Using{" "}
                <code>int</code> makes these values easy to store and update.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">Real example: delay time</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>int blinkDelay = 1000;</code> stores 1000 milliseconds so the
                  same value can be reused in multiple <code>delay()</code> calls.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">Real example: counter</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>int blinkCount = 0;</code> can count how many times the LED
                  has blinked by adding 1 each loop.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="code-example" className="edu-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="code-example" className="text-lg font-semibold text-text">
                Code Example
              </h2>
              <p className="mt-1 text-sm text-text/70">
                This example uses <code>int</code> for a delay value and a blink counter.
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

        <CodeExplanationPanel
          points={[
            "int blinkDelay = 1000; creates a whole-number variable that stores the LED wait time in milliseconds.",
            "int blinkCount = 0; creates a counter that starts at zero.",
            "pinMode(2, OUTPUT); prepares pin 2 so it can control an LED.",
            "digitalWrite and delay use blinkDelay so the same timing value can be reused without typing 1000 again.",
            "blinkCount = blinkCount + 1; increases the counter by one after each blink cycle."
          ]}
        />

        <section className="edu-card p-6">
          <h2 className="text-lg font-semibold text-text">Practice Task</h2>
          <p className="mt-2 text-sm leading-6 text-text/80">
            Change <code>blinkDelay</code> from <code>1000</code> to <code>300</code>{" "}
            and explain how the LED behavior changes. Then change{" "}
            <code>blinkCount</code> so it starts at <code>10</code>.
          </p>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and practice changing integer values such as
                <code> blinkDelay </code> and <code> blinkCount</code>.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${intDataTypeLesson.simulatorExampleId}`}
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
