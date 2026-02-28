import { CopyCodeButton } from "@/components/lessons/CopyCodeButton";
import { LearningObjectivesBox } from "@/components/lessons/LearningObjectivesBox";
import { LessonHeaderCard } from "@/components/lessons/LessonHeaderCard";
import { LessonNavFooter } from "@/components/lessons/LessonNavFooter";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import { usingRandomSeedFunctionLesson } from "@/content/lessons";

const codeExample = `const int LED_PIN = 2;
int blinkDelay = 500;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  // Use analog noise to set a changing seed.
  int seedValue = analogRead(34);
  randomSeed(seedValue);

  Serial.print("Seed used: ");
  Serial.println(seedValue);
}

void loop() {
  blinkDelay = random(200, 1001); // 200..1000

  digitalWrite(LED_PIN, HIGH);
  delay(120);
  digitalWrite(LED_PIN, LOW);
  delay(blinkDelay);

  Serial.print("Next random delay(ms): ");
  Serial.println(blinkDelay);
}`;

export default function UsingRandomSeedFunctionLessonPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <LessonHeaderCard
          sectionLabel="Math Functions"
          title={usingRandomSeedFunctionLesson.title}
          subtitle={usingRandomSeedFunctionLesson.subtitle}
          lessonNumber={usingRandomSeedFunctionLesson.lessonNumber}
          totalLessons={90}
        />

        <LearningObjectivesBox
          objectives={[
            "Understand what randomSeed() does and how it affects pseudo-random sequences.",
            "Use randomSeed() syntax correctly in setup() for repeatable or variable behavior.",
            "Learn the pseudo-random concept and why seed values matter after reset.",
            "Compare randomSeed() and random() roles clearly.",
            "Avoid common seeding mistakes that reduce randomness quality.",
            "Debug seed-related behavior by checking serial logs and reboot sequence patterns."
          ]}
        />

        <section aria-labelledby="concept-explanation" className="edu-card p-6 sm:p-8">
          <h2 id="concept-explanation" className="text-xl font-semibold text-text">
            Concept Explanation
          </h2>
          <div className="mt-5 space-y-5 text-base leading-7 text-text/80">
            <div>
              <h3 className="text-lg font-semibold text-text">What is randomSeed()</h3>
              <p className="mt-2">
                <code>randomSeed()</code> sets the starting state (seed) for Arduino&apos;s pseudo-random
                generator.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                It does not generate random numbers itself. It only decides where the random sequence starts.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Think of seed as the starting page of a number sequence. Same page, same sequence.
                Different page, different sequence.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">randomSeed() Syntax</h3>
              <p className="mt-2">
                Basic syntax: <code>randomSeed(seedValue)</code>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-text/80">
                <li>
                  <code>randomSeed(1234)</code>: fixed sequence on every reset.
                </li>
                <li>
                  <code>randomSeed(analogRead(34))</code>: usually different sequence after reset.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                In most projects, call randomSeed() once in <code>setup()</code>.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">How randomSeed() Works</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-text/80">
                <li>Take integer seed input.</li>
                <li>Initialize internal pseudo-random state with that seed.</li>
                <li>random() calls then produce a sequence based on that state.</li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Same seed + same call order equals same sequence. Different seed gives different sequence.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                This is useful for both testing (fixed behavior) and demos (variable behavior).
              </p>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
              <h3 className="text-lg font-semibold text-text">Pseudo-Random Concept</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Pseudo-random means algorithm-generated but random-looking. It is deterministic from seed.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Great for blinking patterns, simple games, and simulation effects. Not suitable for
                cryptographic security.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">Seeding vs True Random</h3>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Seeding chooses the starting point of a deterministic generator. True random comes from
                unpredictable physical events.
              </p>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Practical embedded pattern: seed from noise once, then use pseudo-random values quickly in
                loop execution.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">randomSeed() vs random() (Comparison)</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>
                  <code>randomSeed()</code>: initializes random engine state.
                </li>
                <li>
                  <code>random()</code>: returns next value from current engine state.
                </li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                You usually call randomSeed() once in setup(), then random() repeatedly in loop().
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text">When to Use randomSeed()</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-text/80">
                <li>When you want different random behavior after each reset.</li>
                <li>When demo patterns should not look repeated every boot.</li>
                <li>When testing requires reproducible sequences using a fixed seed.</li>
                <li>When game-like behavior needs controlled variation.</li>
              </ul>
              <p className="mt-2 text-sm leading-6 text-text/80">
                Real-life example: startup LED pattern can feel unique each reboot by seeding from analog
                noise instead of a fixed number.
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
                This example seeds random once, then generates changing blink delays in loop().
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
            <li>Read analog noise once and store it in <code>seedValue</code>.</li>
            <li>Call <code>randomSeed(seedValue)</code> in setup() to set generator start state.</li>
            <li>Generate random delay values using <code>random(200, 1001)</code> in loop().</li>
            <li>Blink LED with fixed ON time and variable OFF time.</li>
            <li>Print seed and generated delays to Serial monitor for easy debugging.</li>
            <li>
              With changing seed, rebooting the board usually gives a different delay sequence.
            </li>
            <li>
              With fixed seed, rebooting gives the same sequence, useful for testing.
            </li>
          </ol>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="what-happens-inside">
          <h2 id="what-happens-inside" className="text-xl font-semibold text-text">
            What Happens Inside
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-text/80">
            <li>CPU reads analog pin and gets seed input value.</li>
            <li>randomSeed() initializes pseudo-random internal state.</li>
            <li>Each random() call advances generator state.</li>
            <li>Generated value is bounded to requested range before returning.</li>
            <li>Loop uses returned value to create timing variation.</li>
            <li>Serial output shows exact runtime values for verification.</li>
          </ol>
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm leading-6 text-text/80">
            Internal flow model: startup seed input -&gt; PRNG state initialization -&gt; repeated random() state
            advancement -&gt; bounded outputs -&gt; application behavior changes.
          </div>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="common-mistakes">
          <h2 id="common-mistakes" className="text-xl font-semibold text-text">
            Common Mistakes with randomSeed()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Calling randomSeed() repeatedly inside loop(), reducing useful variation.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Using a constant seed unintentionally and expecting new behavior each boot.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Confusing randomSeed() with random() and expecting output values directly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Choosing a very stable seed source with little noise variation.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-error" aria-hidden="true" />
              <span>Not printing seed and outputs during debugging sessions.</span>
            </li>
          </ul>
        </section>

        <section className="edu-card p-6 sm:p-8" aria-labelledby="best-practices">
          <h2 id="best-practices" className="text-xl font-semibold text-text">
            Best Practices for randomSeed()
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Seed once in setup() unless you intentionally need reseeding.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use noisy analog sources for more variable startup sequences.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Use fixed seed for reproducible debugging and automated tests.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Log seed and sample outputs to validate runtime behavior quickly.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Combine good seeding with safe random(min, max) ranges for stable hardware behavior.</span>
            </li>
          </ul>
        </section>

        {usingRandomSeedFunctionLesson.simulatorExampleId ? (
          <section className="edu-card p-6 sm:p-8" aria-labelledby="run-simulator">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="run-simulator" className="text-2xl font-semibold text-text">
                  Try it now
                </h2>
                <p className="mt-2 text-base leading-7 text-text/80">
                  Open the simulator workspace and observe seed-driven random delay sequences in the
                  timeline and serial monitor.
                </p>
              </div>
              <PrimaryLinkButton
                href={`/simulator/arduino/workbench?example=${usingRandomSeedFunctionLesson.simulatorExampleId}`}
                prefetch={false}
              >
                Run in Simulator
              </PrimaryLinkButton>
            </div>
          </section>
        ) : null}

        <LessonNavFooter nextHref="/lessons/math-functions" />
      </div>
    </main>
  );
}

