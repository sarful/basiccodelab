import { notFound, permanentRedirect } from "next/navigation";
import { isSupportedLanguage } from "@/lib/content/languages";

type Props = {
  params: Promise<{ language: string }>;
};

export default async function LessonsLanguageLegacyRedirectPage({ params }: Props) {
  const { language } = await params;
  if (!isSupportedLanguage(language)) {
    notFound();
  }

  permanentRedirect(`/${language}/lessons`);
}
