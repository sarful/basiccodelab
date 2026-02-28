export type MicroPythonLessonMeta = {
  id: string;
  sectionId: string;
  lessonNumber: number;
  slug: string;
  title: string;
  subtitle: string;
  simulatorExampleId?: string;
  language: "micropython";
};

// Add MicroPython lesson exports here as you create them.
export const micropythonLessons: MicroPythonLessonMeta[] = [];
