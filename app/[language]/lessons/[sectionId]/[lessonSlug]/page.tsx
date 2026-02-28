import { notFound, permanentRedirect } from "next/navigation";
import { isSupportedLanguage } from "@/lib/content/languages";

type Props = {
  params: Promise<{ language: string; sectionId: string; lessonSlug: string }>;
};

export default async function LanguageLessonRoutePage({ params }: Props) {
  const { language, sectionId, lessonSlug } = await params;
  if (!isSupportedLanguage(language)) {
    notFound();
  }

  // Non-breaking migration:
  // Arduino language route reuses existing lesson pages until full per-language page generation is added.
  if (language === "arduino") {
    permanentRedirect(`/lessons/${sectionId}/${lessonSlug}`);
  }

  notFound();
}
