import { lessonSections, type LessonSection } from "@/lib/content/lesson-sections";
import { type SupportedLanguage, defaultLanguage } from "@/lib/content/languages";

// Arduino reuses the existing section catalog.
const arduinoSections: LessonSection[] = lessonSections;

// MicroPython scaffold sections are intentionally lightweight for now.
const micropythonSections: LessonSection[] = [
  {
    slug: "getting-started",
    title: "Getting Started",
    description: "Prepare MicroPython firmware, board connection, and first script upload flow.",
    difficulty: "Beginner",
    progressPercent: 0,
    estimatedMinutes: 10,
    learningGoals: ["Firmware flash", "REPL basics", "First print() script"],
    exampleSnippet: `print("Hello MicroPython")`
  },
  {
    slug: "digital-io",
    title: "Digital I/O",
    description: "Read pins and control LEDs using MicroPython Pin APIs.",
    difficulty: "Beginner",
    progressPercent: 0,
    estimatedMinutes: 14,
    learningGoals: ["Pin.OUT", "Pin.IN", "value() read/write"],
    exampleSnippet: `from machine import Pin\nled = Pin(2, Pin.OUT)\nled.value(1)`
  }
];

export const lessonSectionsByLanguage: Record<SupportedLanguage, LessonSection[]> = {
  arduino: arduinoSections,
  micropython: micropythonSections
};

export function getLessonSectionsForLanguage(language: SupportedLanguage): LessonSection[] {
  return lessonSectionsByLanguage[language] ?? lessonSectionsByLanguage[defaultLanguage];
}

export function getLessonsBySlugForLanguage(
  language: SupportedLanguage
): Record<string, LessonSection> {
  const sections = getLessonSectionsForLanguage(language);
  return Object.fromEntries(sections.map((section) => [section.slug, section])) as Record<
    string,
    LessonSection
  >;
}
