import { notFound, permanentRedirect } from "next/navigation";
import { isSupportedLanguage } from "@/lib/content/languages";

type Props = {
  params: Promise<{ language: string; sectionId: string }>;
};

export default async function LessonsLanguageSectionLegacyRedirectPage({ params }: Props) {
  const { language, sectionId } = await params;
  if (!isSupportedLanguage(language)) {
    notFound();
  }

  permanentRedirect(`/${language}/lessons/${sectionId}`);
}
