import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { arraysInArduinoLesson } from "@/content/lessons";

const codeExample = `int ledPins[3] = {2, 4, 5};
int delaysMs[3] = {200, 400, 600};
int activeIndex = 1;

void setup() {
  Serial.begin(115200);

  pinMode(ledPins[0], OUTPUT);
  pinMode(ledPins[1], OUTPUT);
  pinMode(ledPins[2], OUTPUT);

  delaysMs[1] = 500;  // modify one array value
  Serial.println("Arrays ready");
}

void loop() {
  digitalWrite(ledPins[activeIndex], HIGH);
  delay(delaysMs[activeIndex]);
  digitalWrite(ledPins[activeIndex], LOW);
  delay(delaysMs[activeIndex]);
}`;

const arraySyntaxExamples = `int values[4];
int pins[3] = {2, 4, 5};
float temps[2] = {26.5, 27.1};`;

export default function ArraysInArduinoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Variables & Constants"
          title={arraysInArduinoLesson.title}
          subtitle={arraysInArduinoLesson.subtitle}
          lessonNumber={arraysInArduinoLesson.lessonNumber}
          totalLessons={12}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand that an array stores multiple values of the same data type.",
            "Learn array syntax, declaration, initialization, size, and indexing basics.",
            "Access and modify array elements using indexes.",
            "Compare arrays with using many separate variables.",
            "Use arrays for repeated values like pins, delays, and sensor samples.",
            "Avoid index mistakes and understand why arrays use zero-based indexing."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is an Array</h3>
              <p className="mt-2">
                An <strong>array</strong> is a group of values stored under one variable
                name. All values in the array must be the same type (for example, all{" "}
                <code>int</code> values).
              </p>
              <p className="mt-2">
                Arrays are useful when you have repeated data like multiple LED pins,
                multiple sensor readings, or several timing values.
              </p>
              <p className="mt-2">
                Instead of creating many separate variables, one array lets you manage a
                whole group of related values in a consistent way.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Array Syntax</h3>
              <p className="mt-2">Basic syntax uses square brackets:</p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`int values[4];`}</code>
              </pre>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{arraySyntaxExamples}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                The number inside square brackets is the array size (how many items the
                array can hold).
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Declaring Arrays</h3>
              <p className="mt-2">
                Declaring an array means choosing the data type, the array name, and how
                many elements it can store.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`int sensorValues[5];\nbyte ledLevels[4];`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                All values in one array must use the same type. You cannot mix{" "}
                <code>int</code> and <code>float</code> values in the same array.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Initializing Arrays</h3>
              <p className="mt-2">
                Initializing means giving values when the array is created.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`int pins[3] = {2, 4, 5};\nint delays[3] = {200, 400, 600};`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                Values are written inside curly braces in order.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                The first value becomes index <code>0</code>, the second becomes index{" "}
                <code>1</code>, and so on.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">Array Size and Indexing</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  If an array has size <code>3</code>, it has indexes{" "}
                  <code>0</code>, <code>1</code>, and <code>2</code>. Arrays use{" "}
                  <strong>zero-based indexing</strong>.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  The last valid index is always <code>size - 1</code>.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h4 className="font-semibold text-text">Accessing Array Elements</h4>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  Use square brackets with an index, like <code>ledPins[1]</code>, to read
                  one element.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  You can use that value anywhere the original type is accepted, such as in{" "}
                  <code>pinMode()</code>, <code>digitalWrite()</code>, or <code>delay()</code>.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Modifying Array Values</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                You can update one element by index, for example{" "}
                <code>delaysMs[1] = 500;</code>. This changes only that element, not the
                whole array.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is helpful when you want to update one setting (for example, one LED
                delay) without changing the others.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Array vs Single Variable</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                If you have many related values, arrays are cleaner than making many
                separate variables like <code>ledPin1</code>, <code>ledPin2</code>, and{" "}
                <code>ledPin3</code>.
              </p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-text/10 bg-bg p-3">
                  <p className="text-sm font-semibold text-text">Single variables</p>
                  <p className="mt-1 text-sm leading-6 text-text/75">
                    Easy for 1-2 values, but messy when values repeat.
                  </p>
                </div>
                <div className="rounded-lg border border-text/10 bg-bg p-3">
                  <p className="text-sm font-semibold text-text">Arrays</p>
                  <p className="mt-1 text-sm leading-6 text-text/75">
                    Better for grouped values and index-based access.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use Arrays</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Multiple LED pins</li>
                <li>Lists of delays or timing values</li>
                <li>Sensor sample buffers</li>
                <li>Repeated settings of the same type</li>
              </ul>
              <p className="mt-3 text-sm leading-6 text-text/80">
                Arrays become even more powerful when used with loops (you will learn that
                in control-structure lessons).
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A traffic-light controller may store pin numbers for red, yellow, and green
                LEDs in an array so the program can access them by index.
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
                This example stores LED pins and delay values in arrays, then uses an index
                to control one LED.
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
              <li>How to create and initialize integer arrays</li>
              <li>How to read array elements using indexes</li>
              <li>How to modify one array value</li>
              <li>How arrays reduce repeated variables</li>
            </ul>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Important idea</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              The same index (<code>activeIndex</code>) is used for both arrays, which keeps
              related values (pin and delay) aligned.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>int ledPins[3] = {"{2, 4, 5}"};</code> stores three LED pin numbers in
              one array.
            </li>
            <li>
              <code>int delaysMs[3] = {"{200, 400, 600}"};</code> stores matching delay values.
            </li>
            <li>
              <code>int activeIndex = 1;</code> selects which array position to use.
            </li>
            <li>
              <code>pinMode(ledPins[1], OUTPUT);</code> uses an array element as a pin value.
            </li>
            <li>
              <code>delaysMs[1] = 500;</code> updates one delay value inside the array.
            </li>
            <li>
              <code>digitalWrite(ledPins[activeIndex], ...)</code> and{" "}
              <code>delay(delaysMs[activeIndex])</code> show how one index can control
              related values in multiple arrays.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Read arrays by asking:
              <code> What is stored?</code> (pins or delays),
              <code> What is the size?</code>, and
              <code> Which index is being used right now?</code>
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A lighting controller may store many LED pin numbers and timing settings in
              arrays so it can switch behavior by index instead of hard-coding each one.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with Arrays
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using an invalid index (for example, index 3 in an array of size 3).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting arrays start at index 0.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Mixing unrelated values into one array instead of using separate arrays.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using many separate variables when an array would be cleaner and easier to manage.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using one index for one array and a different index for a related array by mistake.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for Arrays
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use arrays when you have multiple related values of the same type.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>ledPins</code>, <code>delaysMs</code>, and <code>sensorValues</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Keep track of array size and valid indexes.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Group related arrays by matching indexes (for example, pin and delay arrays).</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Comment the meaning of indexes when it helps beginners (for example, 0=Red, 1=Yellow, 2=Green).</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Change <code>activeIndex</code> from <code>1</code> to <code>0</code> and
              explain which LED pin and delay value are used.
            </li>
            <li>
              Update <code>delaysMs[2]</code> to <code>800</code> and explain what changed.
            </li>
            <li>
              Add a fourth LED pin and delay value to both arrays, then update the array size.
            </li>
            <li>
              Explain why arrays are cleaner than separate variables for this example.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace and observe variables while stepping through examples.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${arraysInArduinoLesson.simulatorExampleId}`}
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
