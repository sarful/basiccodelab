export type LessonSection = {
  slug: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Beginner+" | "Intermediate";
  progressPercent: number;
  estimatedMinutes: number;
  learningGoals: string[];
  exampleSnippet: string;
  lessons?: Array<{
    slug: string;
    title: string;
    description: string;
  }>;
};

// Beginner-focused lesson catalog used by the home page and lessons section.
export const lessonSections: LessonSection[] = [
  {
    slug: "structure-basics",
    title: "Structure Basics",
    description: "Understand setup(), loop(), and how an Arduino sketch runs.",
    difficulty: "Beginner",
    progressPercent: 10,
    estimatedMinutes: 12,
    learningGoals: ["Sketch lifecycle", "setup() vs loop()", "First upload flow"],
    exampleSnippet: `void setup() {\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  Serial.println("Hello ESP32");\n  delay(1000);\n}`
  },
  {
    slug: "variables-constants",
    title: "Variables & Constants",
    description: "Store values safely with clear names and const pins.",
    difficulty: "Beginner",
    progressPercent: 18,
    estimatedMinutes: 15,
    learningGoals: ["int and bool", "const for pin numbers", "Updating values"],
    exampleSnippet: `const int ledPin = 2;\nint blinkDelay = 500;\nbool isEnabled = true;`,
    lessons: [
      {
        slug: "bool-boolean",
        title: "Lesson 1 — Understanding bool and boolean in Arduino",
        description:
          "Learn how true/false values work and how they control LED and button states."
      },
      {
        slug: "int-data-type",
        title: "Lesson 2 - Understanding int Data Type",
        description:
          "Learn how int stores whole numbers for counters, sensor readings, and timing values."
      },
      {
        slug: "long-data-type",
        title: "Lesson 3 - Understanding long Data Type",
        description:
          "Learn how long stores larger whole numbers like millis() time values and larger counters."
      },
      {
        slug: "unsigned-int-data-type",
        title: "Lesson 4 - Understanding unsigned int Data Type",
        description:
          "Learn how unsigned int stores only positive whole numbers for counters and values that never go below zero."
      },
      {
        slug: "unsigned-long-data-type",
        title: "Lesson 5 - Understanding unsigned long Data Type",
        description:
          "Learn how unsigned long stores larger non-negative numbers for millis() timing and long-running counters."
      },
      {
        slug: "char-data-type",
        title: "Lesson 6 - Understanding char Data Type",
        description:
          "Learn how char stores single characters like letters, numbers, and symbols in Arduino/ESP32 sketches."
      },
      {
        slug: "working-with-string-string-constructor",
        title: "Lesson 7 - Working with String and String()",
        description:
          "Learn how to store text with String, create text using String(), and combine messages for Serial output."
      },
      {
        slug: "float-data-type",
        title: "Lesson 8 - Understanding float Data Type",
        description:
          "Learn how float stores decimal numbers for sensor measurements, percentages, and calculations."
      },
      {
        slug: "double-data-type",
        title: "Lesson 9 - Understanding double Data Type",
        description:
          "Learn how double stores decimal numbers and how it compares with float for precision-focused calculations."
      },
      {
        slug: "short-data-type",
        title: "Lesson 10 - Understanding short Data Type",
        description:
          "Learn how short stores smaller whole numbers, when it can save memory, and how it compares with int."
      },
      {
        slug: "word-data-type",
        title: "Lesson 11 - Understanding word Data Type",
        description:
          "Learn how word stores non-negative values, how it compares with unsigned int, and when it is useful for compact positive data."
      },
      {
        slug: "arrays-in-arduino",
        title: "Lesson 12 - Understanding Arrays in Arduino",
        description:
          "Learn how arrays store multiple values of the same type and how indexing helps manage repeated data."
      }
    ]
  },
  {
    slug: "digital-io",
    title: "Digital I/O",
    description: "Read buttons and control LEDs using digital pins.",
    difficulty: "Beginner",
    progressPercent: 24,
    estimatedMinutes: 18,
    learningGoals: ["pinMode()", "digitalWrite()", "digitalRead()"],
    exampleSnippet: `pinMode(2, OUTPUT);\ndigitalWrite(2, HIGH);\ndelay(500);\ndigitalWrite(2, LOW);`,
    lessons: [
      {
        slug: "digital-input-arduino",
        title: "Lesson 13 - Understanding Digital Input in Arduino",
        description:
          "Learn how to read buttons and switches using pinMode(), INPUT/INPUT_PULLUP, and digitalRead()."
      },
      {
        slug: "digital-output-arduino",
        title: "Lesson 14 - Understanding Digital Output in Arduino",
        description:
          "Learn how to control LEDs and other ON/OFF devices using pinMode(), digitalWrite(), and delay()."
      }
    ]
  },
  {
    slug: "time-functions",
    title: "Time Functions",
    description: "Learn delay(), millis(), and timing without blocking.",
    difficulty: "Beginner+",
    progressPercent: 8,
    estimatedMinutes: 20,
    learningGoals: ["delay()", "millis()", "Simple timers"],
    exampleSnippet: `unsigned long now = millis();\nif (now - lastBlink >= 500) {\n  lastBlink = now;\n}`,
    lessons: [
      {
        slug: "using-delay-basic-timing",
        title: "Lesson 15 - Using delay() for Basic Timing",
        description:
          "Learn what delay() does, how millisecond timing works, and when delay() is useful for beginner sketches."
      },
      {
        slug: "using-delaymicroseconds-precise-delays",
        title: "Lesson 16 - Using delayMicroseconds() for Precise Delays",
        description:
          "Learn microsecond-level delay timing for short pulses, fast signals, and precision-focused beginner examples."
      },
      {
        slug: "using-millis-non-blocking-timing",
        title: "Lesson 17 - Using millis() for Non-Blocking Timing",
        description:
          "Learn non-blocking timing with millis(), including elapsed-time checks, responsive loops, and overflow-safe patterns."
      },
      {
        slug: "using-micros-microsecond-timing",
        title: "Lesson 18 - Using micros() for Microsecond Timing",
        description:
          "Learn micros()-based non-blocking microsecond timing, interval checks, and overflow-safe timing patterns."
      }
    ]
  },
  {
    slug: "control-structure",
    title: "Control Structure",
    description: "Use if, else, and loops to control program behavior.",
    difficulty: "Beginner",
    progressPercent: 15,
    estimatedMinutes: 16,
    learningGoals: ["if/else", "for loop", "while loop basics"],
    exampleSnippet: `if (buttonState == HIGH) {\n  digitalWrite(2, HIGH);\n} else {\n  digitalWrite(2, LOW);\n}`,
    lessons: [
      {
        slug: "using-if-statement",
        title: "Lesson 19 - Using if Statement",
        description:
          "Learn how if conditions control decisions using relational and logical operators in beginner-friendly flow logic."
      },
      {
        slug: "using-else-statement",
        title: "Lesson 20 - Using else Statement",
        description:
          "Learn how else handles the false path, compare if vs if-else, and write cleaner decision logic."
      },
      {
        slug: "using-for-loop",
        title: "Lesson 21 - Using for Loop",
        description:
          "Learn for loop syntax, flow, and best practices for controlled repetition in Arduino sketches."
      },
      {
        slug: "using-while-loop",
        title: "Lesson 22 - Using while Loop",
        description:
          "Learn while loop syntax, condition behavior, and safe patterns to avoid infinite loop issues."
      },
      {
        slug: "using-do-while-loop",
        title: "Lesson 23 - Using do...while Loop",
        description:
          "Learn post-condition loop flow with do...while, including safe exit patterns and common mistakes."
      },
      {
        slug: "using-break-statement",
        title: "Lesson 24 - Using break Statement",
        description:
          "Learn how break exits loops and switch blocks early to stop execution at the right moment."
      },
      {
        slug: "using-continue-statement",
        title: "Lesson 25 - Using continue Statement",
        description:
          "Learn how continue skips the current loop cycle and moves directly to the next iteration."
      },
      {
        slug: "using-switch-case-statement",
        title: "Lesson 26 - Using switch...case Statement",
        description:
          "Learn multi-option branching with switch...case, default handling, and correct break usage."
      },
      {
        slug: "using-return-statement",
        title: "Lesson 27 - Using return Statement",
        description:
          "Learn function-level exit flow with return, including value-return and early-return patterns."
      },
      {
        slug: "understanding-goto-avoid-it",
        title: "Lesson 28 - Understanding goto (and Why to Avoid It)",
        description:
          "Learn how goto labels work, why jump-based flow is risky, and safer structured alternatives."
      }
    ]
  },
  {
    slug: "operators",
    title: "Operators",
    description: "Practice arithmetic, comparison, and logical operators.",
    difficulty: "Beginner",
    progressPercent: 6,
    estimatedMinutes: 14,
    learningGoals: ["+", "-", "*", "/", "== and !=", "&& and ||"],
    exampleSnippet: `int pwm = sensorValue / 16;\nif (pwm > 128 && enabled) {\n  // ...\n}`,
    lessons: [
      {
        slug: "using-assignment-operator",
        title: "Lesson 29: Using = Assignment Arithmetic Operator",
        description:
          "Learn how = assigns values, updates variables, and how it differs from == comparison."
      },
      {
        slug: "using-addition-operator",
        title: "Lesson 30: Using + Addition Arithmetic Operator",
        description:
          "Learn how + adds values, works with different data types, and how it differs from += updates."
      },
      {
        slug: "using-subtraction-operator",
        title: "Lesson 31: Using - Subtraction Arithmetic Operator",
        description:
          "Learn how - subtracts values, works with multiple data types, and how it differs from -= updates."
      },
      {
        slug: "using-multiplication-operator",
        title: "Lesson 32: Using * Multiplication Arithmetic Operator",
        description:
          "Learn how * multiplies values, works with multiple data types, and how it differs from *= updates."
      },
      {
        slug: "using-division-operator",
        title: "Lesson 33: Using / Division Arithmetic Operator",
        description:
          "Learn how / divides values, including integer vs float division, and how it differs from /= updates."
      },
      {
        slug: "using-remainder-operator",
        title: "Lesson 34: Using % Remainder Arithmetic Operator",
        description:
          "Learn how % returns division remainder and how to use it for even/odd and periodic logic."
      },
      {
        slug: "using-logical-and-operator",
        title: "Lesson 35: Using && Logical AND Boolean Operator",
        description:
          "Learn how && combines multiple conditions so code runs only when every required check is true."
      },
      {
        slug: "using-logical-not-operator",
        title: "Lesson 36: Using ! Logical NOT Boolean Operator",
        description:
          "Learn how ! inverts boolean results, simplifies conditions, and improves active-low logic clarity."
      },
      {
        slug: "using-logical-or-operator",
        title: "Lesson 37: Using || Logical OR Boolean Operator",
        description:
          "Learn how || returns true when any condition is true and helps build flexible trigger logic."
      },
      {
        slug: "using-equal-to-operator",
        title: "Lesson 38: Using == Equal To Comparison Operator",
        description:
          "Learn how == compares values, returns true/false, and controls decision branches."
      },
      {
        slug: "using-greater-than-operator",
        title: "Lesson 39: Using > Greater Than Comparison Operator",
        description:
          "Learn how > evaluates thresholds and triggers logic when values exceed limits."
      },
      {
        slug: "using-greater-than-or-equal-operator",
        title: "Lesson 40: Using >= Greater Than or Equal To Comparison Operator",
        description:
          "Learn how >= handles inclusive thresholds so equal values also pass comparison checks."
      },
      {
        slug: "using-less-than-operator",
        title: "Lesson 41: Using < Less Than Comparison Operator",
        description:
          "Learn how < checks strict lower-than conditions and how it differs from <= in threshold logic."
      },
      {
        slug: "using-less-than-or-equal-operator",
        title: "Lesson 42: Using <= Less Than or Equal To Comparison Operator",
        description:
          "Learn how <= includes boundary values so equal and lower values pass in threshold checks."
      },
      {
        slug: "using-not-equal-to-operator",
        title: "Lesson 43: Using != Not Equal To Comparison Operator",
        description:
          "Learn how != detects mismatched values and helps build state-change logic."
      },
      {
        slug: "using-compound-addition-operator",
        title: "Lesson 44: Using += Compound Addition Operator",
        description:
          "Learn how += updates variables in one step for counters, totals, and loop-based increments."
      },
      {
        slug: "using-compound-subtraction-operator",
        title: "Lesson 45: Using -= Compound Subtraction Operator",
        description:
          "Learn how -= updates variables in one step for countdowns, reducing delays, and step-down loops."
      },
      {
        slug: "using-compound-multiplication-operator",
        title: "Lesson 46: Using *= Compound Multiplication Operator",
        description:
          "Learn how *= updates variables in one step for scaling values and growth patterns in loops."
      },
      {
        slug: "using-compound-division-operator",
        title: "Lesson 47: Using /= Compound Division Operator",
        description:
          "Learn how /= updates variables in one step for reducing values and scaling down loop behavior."
      },
      {
        slug: "using-compound-remainder-operator",
        title: "Lesson 48: Using %= Compound Remainder Operator",
        description:
          "Learn how %= updates variables in one step using remainder logic for wrap-around counters and repeating patterns."
      },
      {
        slug: "using-compound-bitwise-and-operator",
        title: "Lesson 49: Using &= Compound Bitwise AND Operator",
        description:
          "Learn how &= keeps selected bits and clears others using masks for safe flag handling."
      },
      {
        slug: "using-compound-bitwise-or-operator",
        title: "Lesson 50: Using |= Compound Bitwise OR Operator",
        description:
          "Learn how |= sets selected bits with masks while preserving existing bits in flag variables."
      },
      {
        slug: "using-compound-bitwise-xor-operator",
        title: "Lesson 51: Using ^= Compound Bitwise XOR Operator",
        description:
          "Learn how ^= toggles selected bits using masks for alternating states and flag flipping logic."
      },
      {
        slug: "using-increment-operator",
        title: "Lesson 52: Using ++ Increment Operator",
        description:
          "Learn how ++ increments values by one, including pre/post increment behavior in loops and counters."
      },
      {
        slug: "using-decrement-operator",
        title: "Lesson 53: Using -- Decrement Operator",
        description:
          "Learn how -- decrements values by one, including pre/post decrement behavior in loops and countdowns."
      },
      {
        slug: "using-bitshift-left-operator",
        title: "Lesson 54: Using << Bitshift Left Operator",
        description:
          "Learn how << shifts bits left, multiplies by powers of two, and supports mask-based embedded logic."
      },
      {
        slug: "using-bitshift-right-operator",
        title: "Lesson 55: Using >> Bitshift Right Operator",
        description:
          "Learn how >> shifts bits right, divides by powers of two, and supports bit-mask style embedded logic."
      },
      {
        slug: "using-bitwise-and-operator",
        title: "Lesson 56: Using & Bitwise AND Operator",
        description:
          "Learn how & compares bits, filters with masks, and extracts useful flags from packed values."
      },
      {
        slug: "using-bitwise-or-operator",
        title: "Lesson 57: Using | Bitwise OR Operator",
        description:
          "Learn how | combines bits with masks, sets flags, and supports low-level embedded control."
      },
      {
        slug: "using-bitwise-xor-operator",
        title: "Lesson 58: Using ^ Bitwise XOR Operator",
        description:
          "Learn how ^ compares bit differences, toggles selected bits, and supports efficient state flipping."
      },
      {
        slug: "using-bitwise-not-operator",
        title: "Lesson 59: Using ~ Bitwise NOT Operator",
        description:
          "Learn how ~ flips every bit, how inversion affects values, and when to use it safely with masks."
      }
    ]
  },
  {
    slug: "conversion",
    title: "Conversion",
    description: "Convert values safely between data types and text formats.",
    difficulty: "Beginner+",
    progressPercent: 0,
    estimatedMinutes: 18,
    learningGoals: ["Type casting", "String to number", "Number to String"],
    exampleSnippet:
      `int raw = 1023;\nfloat voltage = (float)raw * 3.3 / 4095.0;\nString text = String(voltage, 2);`,
    lessons: [
      {
        slug: "using-byte-conversion",
        title: "Lesson 60: Using byte() Conversion",
        description:
          "Learn how byte() converts values to 8-bit range, how casting behaves, and how to avoid overflow wrap-around."
      },
      {
        slug: "using-char-conversion",
        title: "Lesson 61: Using char() Conversion",
        description:
          "Learn how char() converts numeric values into character codes for text, symbols, and lightweight serial protocols."
      },
      {
        slug: "using-float-conversion",
        title: "Lesson 62: Using float() Conversion",
        description:
          "Learn how float() converts values into decimal-capable form for precise division, scaling, and sensor calculations."
      },
      {
        slug: "using-int-conversion",
        title: "Lesson 63: Using int() Conversion",
        description:
          "Learn how int() converts values into whole numbers, removes decimal part, and supports safe numeric casting."
      },
      {
        slug: "using-long-conversion",
        title: "Lesson 64: Using long() Conversion",
        description:
          "Learn how long() converts values to a larger integer type for millis timing, counters, and overflow-safe arithmetic."
      },
      {
        slug: "using-unsigned-int-conversion",
        title: "Lesson 65: Using (unsigned int) Conversion",
        description:
          "Learn how (unsigned int) casting creates non-negative integer values and how wrap behavior affects conversions from negative inputs."
      },
      {
        slug: "using-unsigned-long-conversion",
        title: "Lesson 66: Using (unsigned long) Conversion",
        description:
          "Learn how (unsigned long) casting creates large non-negative integer values and how wrap behavior affects conversions from signed inputs."
      }
    ]
  },
  {
    slug: "analog-io",
    title: "Analog I/O",
    description: "Read sensors and control brightness with PWM output.",
    difficulty: "Beginner+",
    progressPercent: 12,
    estimatedMinutes: 22,
    learningGoals: ["analogRead()", "PWM", "Mapping ranges"],
    exampleSnippet: `int sensor = analogRead(A0);\nint pwm = map(sensor, 0, 4095, 0, 255);\nanalogWrite(2, pwm);`,
    lessons: [
      {
        slug: "using-analogreference",
        title: "Lesson 70: Using analogReference()",
        description:
          "Learn how analogReference() selects ADC reference mode and influences analogRead() scaling."
      },
      {
        slug: "using-analogwrite-pwm-output",
        title: "Lesson 71: Using analogWrite() for PWM Output",
        description:
          "Learn how analogWrite() controls PWM duty cycle, LED brightness, and variable-output behavior."
      },
      {
        slug: "using-analogwrite-resolution",
        title: "Lesson 72: Using analogWriteResolution()",
        description:
          "Learn how analogWriteResolution() changes PWM numeric range and improves control precision on supported boards."
      }
    ]
  },
  {
    slug: "serial-communication",
    title: "Serial Communication",
    description: "Use the Serial Monitor to debug and inspect values.",
    difficulty: "Beginner",
    progressPercent: 20,
    estimatedMinutes: 13,
    learningGoals: ["Serial.begin()", "Serial.print()", "Debug habits"],
    exampleSnippet: `Serial.begin(115200);\nSerial.print("Sensor: ");\nSerial.println(sensorValue);`,
    lessons: [
      {
        slug: "using-print-class-arduino",
        title: "Lesson 74: Using Print Class in Arduino",
        description:
          "Learn how Print class drives print()/println(), supports multiple data types, and helps format debug output."
      },
      {
        slug: "using-serial-communication",
        title: "Lesson 75: Using Serial Communication",
        description:
          "Learn Serial.begin(), baud rate, print/println output, and basic input handling with Serial.read() and Serial.available()."
      },
      {
        slug: "understanding-stream-class",
        title: "Lesson 76: Understanding Stream Class",
        description:
          "Learn Stream class basics, read/available usage, parseInt()/parseFloat(), and how Stream differs from Print."
      }
    ]
  },
  {
    slug: "math-functions",
    title: "Math Functions",
    description: "Use map(), constrain(), and rounding for sensor logic.",
    difficulty: "Beginner+",
    progressPercent: 5,
    estimatedMinutes: 17,
    learningGoals: ["map()", "constrain()", "min/max"],
    exampleSnippet: `int pwm = map(sensor, 0, 4095, 0, 255);\npwm = constrain(pwm, 0, 255);`,
    lessons: [
      {
        slug: "using-abs-math-function",
        title: "Lesson 78: Using abs() Math Function",
        description:
          "Learn how abs() returns absolute value and helps compare distance/error without sign confusion."
      },
      {
        slug: "using-constrain-function",
        title: "Lesson 79: Using constrain() Function",
        description:
          "Learn how constrain() keeps values inside min/max limits for safer sensor and output logic."
      },
      {
        slug: "using-map-function",
        title: "Lesson 80: Using map() Function",
        description:
          "Learn how map() scales values between ranges for sensor conversion and output control."
      },
      {
        slug: "using-max-function",
        title: "Lesson 81: Using max() Function",
        description:
          "Learn how max() compares two values and returns the larger value for robust decision logic."
      },
      {
        slug: "using-min-function",
        title: "Lesson 82: Using min() Function",
        description:
          "Learn how min() compares two values and returns the smaller value for protective control rules."
      },
      {
        slug: "using-pow-function",
        title: "Lesson 83: Using pow() Function",
        description:
          "Learn how pow() raises a base value to an exponent for scaling and formula-based calculations."
      },
      {
        slug: "using-sq-function",
        title: "Lesson 84: Using sq() Function",
        description:
          "Learn how sq() squares values quickly and how it compares with pow(x, 2)."
      },
      {
        slug: "using-sqrt-function",
        title: "Lesson 85: Using sqrt() Function",
        description:
          "Learn how sqrt() finds square roots for distance formulas and math-driven control calculations."
      },
      {
        slug: "using-cos-function",
        title: "Lesson 86: Using cos() Function",
        description:
          "Learn how cos() generates periodic values from angles for wave-style and cyclic control behavior."
      },
      {
        slug: "using-sin-function",
        title: "Lesson 87: Using sin() Function",
        description:
          "Learn how sin() generates smooth periodic values from angles for wave-style output and cyclic motion logic."
      },
      {
        slug: "using-tan-function",
        title: "Lesson 88: Using tan() Function",
        description:
          "Learn how tan() represents sine/cosine ratio, where its range can grow quickly, and when to use it safely."
      },
      {
        slug: "using-random-function",
        title: "Lesson 89: Using random() Function",
        description:
          "Learn how random() generates pseudo-random values, define safe ranges, and improve variability with randomSeed()."
      },
      {
        slug: "using-randomseed-function",
        title: "Lesson 90: Using randomSeed() Function",
        description:
          "Learn how randomSeed() sets generator start state, improves variation after reset, and works with random()."
      }
    ]
  },
  {
    slug: "interrupts",
    title: "Interrupts",
    description: "Understand event-driven input handling on ESP32.",
    difficulty: "Intermediate",
    progressPercent: 0,
    estimatedMinutes: 28,
    learningGoals: ["Interrupt concept", "attachInterrupt()", "Shared state safety"],
    exampleSnippet: `attachInterrupt(digitalPinToInterrupt(0), onPress, RISING);`,
    lessons: [
      {
        slug: "using-interrupts-function",
        title: "Lesson 91: Using interrupts() Function",
        description:
          "Learn how interrupts() globally re-enables interrupt handling and how it pairs with noInterrupts() in safe critical sections."
      },
      {
        slug: "using-nointerrupts-function",
        title: "Lesson 92: Using noInterrupts() Function",
        description:
          "Learn how noInterrupts() temporarily pauses global interrupt handling and protects shared data during short critical sections."
      },
      {
        slug: "using-attachinterrupt-external-interrupts",
        title: "Lesson 93: Using attachInterrupt() External Interrupts",
        description:
          "Learn how attachInterrupt() connects pin events to ISR callbacks, trigger modes, and event-driven input handling."
      },
      {
        slug: "using-detachinterrupt-external-interrupts",
        title: "Lesson 94: Using detachInterrupt() External Interrupts",
        description:
          "Learn how detachInterrupt() disables registered interrupt callbacks and when to pause/resume external interrupt handling."
      },
      {
        slug: "using-digitalpintointerrupt-external-interrupts",
        title: "Lesson 95: Using digitalPinToInterrupt() External Interrupts",
        description:
          "Learn how digitalPinToInterrupt() maps pin numbers safely for attachInterrupt() across supported boards."
      }
    ]
  },
  {
    slug: "advanced-io",
    title: "Advanced I/O",
    description: "Explore debouncing, pull-ups, and stable input design.",
    difficulty: "Intermediate",
    progressPercent: 0,
    estimatedMinutes: 26,
    learningGoals: ["INPUT_PULLUP", "Debouncing", "Reliable signals"],
    exampleSnippet: `pinMode(buttonPin, INPUT_PULLUP);\nint pressed = digitalRead(buttonPin) == LOW;`,
    lessons: [
      {
        slug: "using-notone-advanced-io",
        title: "Lesson 96: Using noTone() Advanced I/O",
        description:
          "Learn how noTone() stops active tone() output cleanly and when to use controlled sound shutdown in advanced I/O behavior."
      },
      {
        slug: "using-tone-advanced-io",
        title: "Lesson 97: Using tone() Advanced I/O",
        description:
          "Learn how tone() starts square-wave buzzer output with frequency and duration control in advanced I/O workflows."
      },
      {
        slug: "using-pulsein",
        title: "Lesson 98: Using pulseIn()",
        description:
          "Learn how pulseIn() measures signal pulse width with timeout control for distance sensors and digital timing analysis."
      },
      {
        slug: "using-pulseinlong",
        title: "Lesson 99: Using pulseInLong()",
        description:
          "Learn how pulseInLong() handles longer pulse timing with timeout safeguards and compare it with pulseIn()."
      },
      {
        slug: "using-shiftin",
        title: "Lesson 100: Using shiftIn()",
        description:
          "Learn how shiftIn() reads serial bit streams from shift registers with selectable bit order and stable clocking."
      },
      {
        slug: "using-shiftout",
        title: "Lesson 101: Using shiftOut()",
        description:
          "Learn how shiftOut() sends serial bit streams to shift registers with controlled latch/clock timing and bit order."
      }
    ]
  },
  {
    slug: "communication-protocols",
    title: "Communication Protocols (SPI, Wire, WiFi)",
    description: "Get introduced to peripherals and network communication basics.",
    difficulty: "Intermediate",
    progressPercent: 0,
    estimatedMinutes: 35,
    learningGoals: ["SPI overview", "I2C/Wire basics", "WiFi connection flow"],
    exampleSnippet: `#include <WiFi.h>\nWiFi.begin(ssid, password);`,
    lessons: [
      {
        slug: "spi-communication",
        title: "Lesson 73: SPI Communication",
        description:
          "Learn SPI basics, signal lines, master/slave behavior, and clock-driven transfer flow."
      },
      {
        slug: "using-wire-i2c-communication",
        title: "Lesson 77: Using Wire (I2C) Communication",
        description:
          "Learn I2C basics with Wire library, SDA/SCL lines, addressing, and master-slave data exchange."
      }
    ]
  }
];

export const lessonsBySlug = Object.fromEntries(
  lessonSections.map((lesson) => [lesson.slug, lesson])
) as Record<string, LessonSection>;
