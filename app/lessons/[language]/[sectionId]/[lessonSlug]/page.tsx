import { notFound, permanentRedirect } from "next/navigation";
import { isSupportedLanguage } from "@/lib/content/languages";

type Props = {
  params: Promise<{ language: string; sectionId: string; lessonSlug: string }>;
};

export default async function LessonsLanguageLessonLegacyRedirectPage({ params }: Props) {
  const { language, sectionId, lessonSlug } = await params;
  if (!isSupportedLanguage(language)) {
    notFound();
  }

  permanentRedirect(`/${language}/lessons/${sectionId}/${lessonSlug}`);
}
