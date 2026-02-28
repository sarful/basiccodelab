import { redirect } from "next/navigation";
import { defaultLanguage, isSupportedLanguage } from "@/lib/content/languages";

type Props = {
  searchParams?: Promise<{ example?: string; language?: string }>;
};

export default async function SimulatorWorkbenchLegacyPage({ searchParams }: Props) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const requestedLanguage = resolvedSearchParams?.language;
  const language =
    requestedLanguage && isSupportedLanguage(requestedLanguage)
      ? requestedLanguage
      : defaultLanguage;
  const example = resolvedSearchParams?.example;

  redirect(
    example
      ? `/simulator/${language}/workbench?example=${encodeURIComponent(example)}`
      : `/simulator/${language}/workbench`
  );
}
