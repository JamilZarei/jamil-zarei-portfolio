import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getDirection,
  isLocale,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/locale";
import { LocaleDocumentSync } from "@/components/LocaleDocumentSync";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolved: Locale = isLocale(locale) ? locale : "en";

  if (resolved === "fa") {
    return {
      title: "جمیل زارعی | مهندس نفت و AI Software Engineering",
      description:
        "پورتفولیوی سه‌بعدی جمیل زارعی — مهندس نفت (ارشد دانشگاه صنعتی شریف)، استعداد برتر بنیاد ملی نخبگان و توسعه‌دهنده نرم‌افزار در حوزه AI Software Engineering.",
    };
  }

  return {
    title: "Jamil Zarei | Petroleum Engineer & AI Software Engineering",
    description:
      "Interactive 3D portfolio of Jamil Zarei — Petroleum Engineer (MSc, Sharif University), National Elites Foundation talent, building engineering and AI software.",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);

  return (
    <div dir={dir} lang={locale} className="min-h-screen">
      <LocaleDocumentSync locale={locale} dir={dir} />
      {children}
    </div>
  );
}
