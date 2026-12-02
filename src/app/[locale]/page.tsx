import { notFound } from "next/navigation";
import { isLocale } from "@/lib/locale";
import { PortfolioExperience } from "@/components/PortfolioExperience";

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <PortfolioExperience locale={locale} />;
}
