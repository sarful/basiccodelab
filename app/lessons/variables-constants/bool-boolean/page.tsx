import { CodeExampleCard } from "@/components/lessons/CodeExampleCard";
import { CodeExplanationPanel } from "@/components/lessons/CodeExplanationPanel";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { boolBooleanLesson } from "@/content/lessons";

const codeExample = `bool ledState = true;

void setup() {
  pinMode(2, OUTPUT);
  digitalWrite(2, ledState);
}`;

export default function BoolBooleanLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={boolBooleanLesson.title}
          subtitle={boolBooleanLesson.subtitle}
          lessonNumber={boolBooleanLesson.lessonNumber}
          totalLessons={4}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what a bool variable is in Arduino and ESP32 sketches.",
            "Learn that bool stores only two values: true and false.",
            "See how bool is used for LED state and button state in real hardware programs.",
            "Read a short Arduino code example and explain what each line does.",
            "Use the simulator to connect code values to visible hardware behavior."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is bool in Arduino?</h3>
              <p className="mt-2">
                In Arduino (and ESP32 Arduino code), <code>bool</code> is a small
                variable type used to store a yes/no or on/off answer. You may also
                see <code>boolean</code> in older examples. In practice, beginners can
                think of both as a true/false type for simple logic.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                What values can bool hold?
              </h3>
              <p className="mt-2">
                A <code>bool</code> can hold only two values:
                <strong> true</strong> or <strong> false</strong>. This makes it very
                easy to represent states like enabled/disabled, pressed/released, or
                LED on/off.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">
                Why is bool useful in embedded systems?
              </h3>
              <p className="mt-2">
                Embedded systems like ESP32 projects often track many simple states.
                Using <code>bool</code> keeps your code readable and helps you avoid
                mistakes when checking conditions.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">Real ESP32 example: LED state</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  A variable like <code>bool ledState</code> can remember whether the
                  LED should be ON (<code>true</code>) or OFF (<code>false</code>).
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">
                  Real ESP32 example: Button state
                </h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  A variable like <code>bool buttonPressed</code> can store if a user
                  is pressing a button right now, which helps control LEDs or menus.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CodeExampleCard code={codeExample} />

        <CodeExplanationPanel
          points={[
            "The first line creates a bool variable named ledState and sets it to true, which means the LED should start ON.",
            "setup() runs one time when the ESP32 starts, so this code prepares the hardware at startup.",
            "pinMode(2, OUTPUT) tells the ESP32 that pin 2 will send a signal to control an LED.",
            "digitalWrite(2, ledState) writes the bool value to pin 2. Because ledState is true, the pin outputs HIGH and the LED turns on.",
            "If you change ledState to false, the LED would stay off when the board starts."
          ]}
        />

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator and test how changing <code>ledState</code> affects
                the LED output.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${boolBooleanLesson.simulatorExampleId}`}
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
