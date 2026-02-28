export const supportedLanguages = ["arduino", "micropython"] as const;

export type SupportedLanguage = (typeof supportedLanguages)[number];

export const defaultLanguage: SupportedLanguage = "arduino";

export const languageMeta: Record<
  SupportedLanguage,
  { title: string; subtitle: string; status: "active" | "coming-soon" }
> = {
  arduino: {
    title: "Arduino (C/C++)",
    subtitle: "Production lessons and simulator are currently built for Arduino syntax.",
    status: "active"
  },
  micropython: {
    title: "MicroPython",
    subtitle: "Scaffold is ready. Lesson content and simulator engine will be added incrementally.",
    status: "coming-soon"
  }
};

export function isSupportedLanguage(value: string): value is SupportedLanguage {
  return supportedLanguages.includes(value as SupportedLanguage);
}
