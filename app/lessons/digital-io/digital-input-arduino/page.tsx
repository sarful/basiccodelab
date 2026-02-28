import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { digitalInputArduinoLesson } from "@/content/lessons";

const codeExample = `const int buttonPin = 0;
const int ledPin = 2;
int buttonState = LOW;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(buttonPin);

  if (buttonState == LOW) {
    digitalWrite(ledPin, HIGH);
    Serial.println("Button pressed");
  } else {
    digitalWrite(ledPin, LOW);
    Serial.println("Button released");
  }

  delay(50); // simple debounce delay
}`;

export default function DigitalInputArduinoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Digital I/O"
          title={digitalInputArduinoLesson.title}
          subtitle={digitalInputArduinoLesson.subtitle}
          lessonNumber={digitalInputArduinoLesson.lessonNumber}
          totalLessons={13}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what digital input means in Arduino and ESP32 projects.",
            "Use pinMode() to configure a pin as INPUT or INPUT_PULLUP.",
            "Read a button state using digitalRead() and understand HIGH/LOW values.",
            "Learn beginner debouncing basics to reduce noisy button readings.",
            "Avoid common mistakes when wiring and reading digital inputs.",
            "Recognize active-low behavior in common INPUT_PULLUP button circuits."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is Digital Input</h3>
              <p className="mt-2">
                A digital input reads a pin as one of two states: <code>HIGH</code> or{" "}
                <code>LOW</code>. This is commonly used for buttons, switches, and simple
                on/off sensors.
              </p>
              <p className="mt-2">
                In beginner projects, digital input is often the first step to making a
                program react to user actions.
              </p>
              <p className="mt-2">
                A digital input does not measure a full analog range. It only answers a
                simple yes/no style question: “Is this signal HIGH or LOW right now?”
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Digital Input Syntax</h3>
              <p className="mt-2">
                Digital input usually involves three steps:
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`pinMode(buttonPin, INPUT_PULLUP);\nint state = digitalRead(buttonPin);\nif (state == LOW) { /* pressed */ }`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                The pin setup happens once in <code>setup()</code>, and the reading usually
                happens repeatedly in <code>loop()</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">pinMode() for Input</h3>
              <p className="mt-2">
                Use <code>pinMode(pin, INPUT)</code> or <code>pinMode(pin, INPUT_PULLUP)</code>{" "}
                to configure a pin for reading a signal.
              </p>
              <p className="mt-2">
                If a pin is not configured correctly, <code>digitalRead()</code> may return
                unreliable values.
              </p>
              <p className="mt-2">
                Always think of <code>pinMode()</code> as telling the microcontroller what
                role the pin should play before you use it.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">INPUT vs INPUT_PULLUP</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>INPUT</code> reads an external signal directly and usually needs an
                  external resistor for stable readings.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>INPUT_PULLUP</code> uses an internal pull-up resistor, which is very
                  common for beginner button circuits.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  With <code>INPUT_PULLUP</code>, the pin is normally held HIGH until the
                  button connects it to GND (which makes it LOW).
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">digitalRead() Basics</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>digitalRead(pin)</code> returns either <code>HIGH</code> or{" "}
                  <code>LOW</code> based on the current signal level on the pin.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  You usually store this result in a variable first, then check it with{" "}
                  <code>if</code> conditions.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Reading Button State</h3>
              <p className="mt-2">
                A button is usually read by calling <code>digitalRead(buttonPin)</code> and
                storing the result in a variable like <code>buttonState</code>.
              </p>
              <p className="mt-2">
                Your code then checks if the button is pressed or released and reacts (for
                example, turning on an LED).
              </p>
              <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
                <p className="text-sm font-semibold text-text">Beginner reading pattern</p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  1) Read the button into <code>buttonState</code>, 2) compare with{" "}
                  <code>HIGH</code> or <code>LOW</code>, 3) run the action.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">HIGH vs LOW Meaning</h3>
              <p className="mt-2">
                <code>HIGH</code> means the pin is reading a high voltage logic level.
                <code> LOW</code> means the pin is reading a low voltage logic level.
              </p>
              <p className="mt-2">
                With <code>INPUT_PULLUP</code>, many button circuits read{" "}
                <code>LOW</code> when pressed and <code>HIGH</code> when released (the logic
                looks reversed at first, but this is normal).
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-text/10 bg-bg p-4">
                  <p className="text-sm font-semibold text-text">Active-high logic</p>
                  <p className="mt-2 text-sm leading-6 text-text/75">
                    Pressed = <code>HIGH</code> (common with some external resistor circuits).
                  </p>
                </div>
                <div className="rounded-xl border border-text/10 bg-bg p-4">
                  <p className="text-sm font-semibold text-text">Active-low logic</p>
                  <p className="mt-2 text-sm leading-6 text-text/75">
                    Pressed = <code>LOW</code> (very common with <code>INPUT_PULLUP</code>).
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Debouncing Basics</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real buttons can bounce (rapidly switch between HIGH/LOW briefly) when
                pressed or released. A simple beginner approach is adding a short delay
                (for example, <code>delay(20)</code> to <code>delay(50)</code>) after
                reading or handling a press.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is not the most advanced method, but it is a good first step before
                learning non-blocking debounce techniques.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use Digital Input</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Push buttons and switches</li>
                <li>Limit switches</li>
                <li>Simple digital sensors (ON/OFF output)</li>
                <li>User controls that trigger actions in code</li>
              </ul>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A lift button, door switch, machine start button, or menu-select button all
                behave like digital inputs: pressed/released or ON/OFF.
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
                This example reads a button using <code>INPUT_PULLUP</code> and turns an LED
                on when the button is pressed.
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
              <li>How to configure a button pin with <code>INPUT_PULLUP</code></li>
              <li>How to read a button state with <code>digitalRead()</code></li>
              <li>How to handle active-low button logic</li>
              <li>How a simple debounce delay reduces noisy reads</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>buttonPin</code> and <code>ledPin</code> store the pin numbers.
            </li>
            <li>
              <code>pinMode(buttonPin, INPUT_PULLUP)</code> configures the button pin as a
              digital input with an internal pull-up resistor.
            </li>
            <li>
              <code>buttonState = digitalRead(buttonPin)</code> reads the current button signal.
            </li>
            <li>
              The code checks <code>if (buttonState == LOW)</code> because the button press
              is active-low when using <code>INPUT_PULLUP</code>.
            </li>
            <li>
              When pressed, the LED turns on and a Serial message is printed.
            </li>
            <li>
              When released, the LED turns off and a different Serial message is printed.
            </li>
            <li>
              <code>delay(50)</code> adds a simple debounce delay to reduce noisy reads.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Focus on 3 parts first:
              <code> setup</code> (pin modes),
              <code> read</code> (<code>digitalRead</code>),
              <code> react</code> (turn LED on/off).
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              A doorbell button, machine start button, or menu button on a device is a
              common digital input use case.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with Digital Input
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to set <code>pinMode()</code> for the input pin.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>HIGH</code>/<code>LOW</code> logic when using <code>INPUT_PULLUP</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Ignoring button bounce and seeing multiple false triggers.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using floating inputs (unstable readings) with <code>INPUT</code> and no proper resistor setup.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Reading the button correctly but forgetting that INPUT_PULLUP often means pressed = LOW.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for Digital Input
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use <code>INPUT_PULLUP</code> for beginner button circuits when appropriate.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>buttonPin</code> and <code>buttonState</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Document whether your logic is active-high or active-low.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Start with simple debounce handling, then learn non-blocking debounce later.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Test and print the raw button state in Serial when debugging input logic.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Change the code so the LED toggles only while the button is pressed.
            </li>
            <li>
              Print the raw <code>buttonState</code> value to Serial for debugging.
            </li>
            <li>
              Change the debounce delay from <code>50</code> to <code>20</code> and explain
              what might happen.
            </li>
            <li>
              Explain why <code>INPUT_PULLUP</code> often makes button circuits easier for beginners.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator workspace to practice button input and see how digitalRead()
                changes LED behavior.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${digitalInputArduinoLesson.simulatorExampleId}`}
              prefetch={false}
            >
              Run in Simulator
            </PrimaryLinkButton>
          </div>
        </div>

        <LessonNavFooter nextHref="/lessons/digital-io" />
      </div>
    </main>
  );
}
