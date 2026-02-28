import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { digitalOutputArduinoLesson } from "@/content/lessons";

const codeExample = `const int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(1000);

  digitalWrite(ledPin, LOW);
  delay(1000);
}`;

export default function DigitalOutputArduinoLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Digital I/O"
          title={digitalOutputArduinoLesson.title}
          subtitle={digitalOutputArduinoLesson.subtitle}
          lessonNumber={digitalOutputArduinoLesson.lessonNumber}
          totalLessons={14}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what digital output means in Arduino and ESP32 projects.",
            "Use pinMode() to configure a pin as OUTPUT before controlling it.",
            "Use digitalWrite() to send HIGH and LOW signals.",
            "Control an LED with ON/OFF timing using delay().",
            "Understand how HIGH/LOW behavior depends on wiring and circuit design.",
            "Avoid common digital output mistakes in beginner circuits."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>

          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is Digital Output</h3>
              <p className="mt-2">
                A digital output lets the Arduino or ESP32 control a pin as either{" "}
                <code>HIGH</code> or <code>LOW</code>. This is used to turn devices on or off,
                such as LEDs, buzzers, relays, and signal lines.
              </p>
              <p className="mt-2">
                Think of digital output like a simple electronic switch controlled by code.
                Your program decides when the pin should be ON (HIGH) or OFF (LOW).
              </p>
              <p className="mt-2">
                Digital output is one of the most important Arduino skills because many projects
                start by controlling something visible, such as an LED, before moving to motors,
                relays, or communication signals.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Digital Output Syntax</h3>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-text/10 bg-bg p-3 text-sm text-text">
                <code>{`pinMode(ledPin, OUTPUT);\ndigitalWrite(ledPin, HIGH);\ndelay(1000);\ndigitalWrite(ledPin, LOW);`}</code>
              </pre>
              <p className="mt-3 text-sm leading-6 text-text/75">
                The common pattern is: set the pin mode in <code>setup()</code>, then control
                the pin in <code>loop()</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/75">
                This pattern is beginner-friendly because it clearly separates one-time setup
                from repeated behavior.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">pinMode() for Output</h3>
              <p className="mt-2">
                Before you use <code>digitalWrite()</code>, configure the pin as an output:
                <code> pinMode(pin, OUTPUT)</code>.
              </p>
              <p className="mt-2">
                This tells the microcontroller that the pin will send signals, not read them.
                If you forget this step, your LED or device may not work correctly.
              </p>
              <p className="mt-2">
                A good habit is to configure all pins at the top of <code>setup()</code> so your
                hardware roles are easy to review.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">digitalWrite() Basics</h3>
              <p className="mt-2">
                <code>digitalWrite(pin, HIGH)</code> sets the pin to a high logic level.
                <code> digitalWrite(pin, LOW)</code> sets it to a low logic level.
              </p>
              <p className="mt-2">
                In beginner projects, this usually means turning an LED on and off, but it can
                also be used to control many other digital devices.
              </p>
              <p className="mt-2">
                Even when you are only blinking an LED, you are learning the same basic control
                pattern used in many real embedded systems.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">HIGH vs LOW Meaning</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  <code>HIGH</code> means the pin is outputting a high logic signal.
                  <code>LOW</code> means it is outputting a low logic signal.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  For a basic LED circuit, HIGH often turns the LED on and LOW turns it off
                  (depending on wiring).
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  If your LED behaves in reverse, check the circuit first before assuming the
                  code is wrong.
                </p>
              </div>
              <div className="rounded-xl border border-text/10 bg-bg p-4">
                <h3 className="font-semibold text-text">Controlling an LED</h3>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  LEDs are ideal for learning digital output because you can see the result
                  immediately when the pin changes.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  The code sends HIGH to turn the LED on, waits, then sends LOW to turn it off.
                </p>
                <p className="mt-2 text-sm leading-6 text-text/75">
                  This makes LEDs perfect for testing whether your code and pin number are working.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-accent bg-accent/10 p-4">
              <h3 className="text-lg font-semibold text-text">Output Timing with delay()</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                <code>delay(ms)</code> pauses the program for a number of milliseconds. This is
                a simple way to control blink timing, like keeping an LED on for 1 second and
                off for 1 second.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It is beginner-friendly and easy to understand, though later you will learn
                non-blocking timing with <code>millis()</code>.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                For now, use <code>delay()</code> to build intuition about timing before learning
                more advanced techniques.
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">When to Use Digital Output</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>Turning LEDs on and off</li>
                <li>Controlling buzzers and alarms (ON/OFF)</li>
                <li>Sending simple trigger signals to modules</li>
                <li>Driving relay modules (through proper interfacing hardware)</li>
              </ul>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Real-Life Example</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                A status LED on a Wi-Fi router, a machine warning lamp, or a door access indicator
                is often controlled using digital output logic.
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
                This example blinks an LED by sending HIGH and LOW with a delay in between.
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
              <li>How to configure an LED pin as an output</li>
              <li>How to send HIGH and LOW signals with <code>digitalWrite()</code></li>
              <li>How <code>delay()</code> changes the blink speed</li>
              <li>How <code>loop()</code> repeats the output pattern forever</li>
            </ul>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="example-code-explanation">
          <h2 id="example-code-explanation" className="text-xl font-semibold text-text">
            Example Code Explanation
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              <code>ledPin</code> stores the LED pin number so the code is easier to read.
            </li>
            <li>
              <code>pinMode(ledPin, OUTPUT)</code> prepares the pin to send output signals.
            </li>
            <li>
              <code>digitalWrite(ledPin, HIGH)</code> turns the LED on.
            </li>
            <li>
              <code>delay(1000)</code> keeps the LED on for 1 second.
            </li>
            <li>
              <code>digitalWrite(ledPin, LOW)</code> turns the LED off.
            </li>
            <li>
              Another <code>delay(1000)</code> keeps the LED off for 1 second before the loop repeats.
            </li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent bg-accent/10 p-4">
            <p className="text-sm font-semibold text-text">Real-life example</p>
            <p className="mt-2 text-sm leading-6 text-text/80">
              This is like flashing a warning light: ON for one second, OFF for one second,
              then repeat.
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-text/10 bg-bg p-4">
            <p className="text-sm font-semibold text-text">Beginner reading tip</p>
            <p className="mt-2 text-sm leading-6 text-text/75">
              Read the example in this order: <code>pin setup</code> → <code>turn ON</code> →
              <code> wait</code> → <code>turn OFF</code> → <code>wait</code> → repeat.
            </p>
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with Digital Output
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Forgetting to set <code>pinMode(pin, OUTPUT)</code> before using <code>digitalWrite()</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using the wrong pin number for the LED or output device.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing <code>HIGH</code> and <code>LOW</code> behavior because of circuit wiring.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using long <code>delay()</code> values and wondering why the program feels unresponsive.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Trying to power large loads directly from a microcontroller pin instead of using proper driver hardware.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for Digital Output
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use clear names like <code>ledPin</code>, <code>buzzerPin</code>, or <code>relayPin</code>.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Configure all output pins in <code>setup()</code> first.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Test output logic with an LED before connecting more complex hardware.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use short delays for visible tests, then refine timing later.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use the Serial Monitor or simulator to verify output logic when the LED behavior looks unexpected.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="practice-task">
          <h2 id="practice-task" className="text-xl font-semibold text-text">
            Practice Task
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>
              Change both <code>delay(1000)</code> values to <code>delay(200)</code> and
              describe how the LED behavior changes.
            </li>
            <li>
              Change the code so the LED stays ON for 2 seconds and OFF for 500 ms.
            </li>
            <li>
              Add comments to the code showing which lines control output and which lines control timing.
            </li>
            <li>
              Explain in your own words why <code>pinMode(ledPin, OUTPUT)</code> must be in <code>setup()</code>.
            </li>
          </ol>
        </section>

        <div className="edu-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-text">Try it now</h2>
              <p className="mt-1 text-sm leading-6 text-text/70">
                Open the simulator and practice how <code>digitalWrite()</code> changes the LED state.
              </p>
            </div>
            <PrimaryLinkButton
              href={`/simulator/arduino/workbench?example=${digitalOutputArduinoLesson.simulatorExampleId}`}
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
