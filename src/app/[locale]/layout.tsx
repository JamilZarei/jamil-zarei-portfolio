import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getDirection,
  isLocale,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/locale";
import { portfolioContent } from "@/data/portfolio";
import { LocaleDocumentSync } from "@/components/LocaleDocumentSync";

const SITE_URL = "https://jamil-zarei.vercel.app";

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
  const resolved: Locale = isLocale(locale) ? locale : "fa";

  const alternates = {
    canonical: `${SITE_URL}/${resolved}`,
    languages: {
      fa: `${SITE_URL}/fa`,
      en: `${SITE_URL}/en`,
      "x-default": `${SITE_URL}/fa`,
    },
  };

  if (resolved === "fa") {
    const title = "جمیل زارعی | مهندس نفت و توسعه‌دهنده نرم‌افزار";
    const description =
      "پورتفولیوی جمیل زارعی — مهندس نفت (ارشد دانشگاه صنعتی شریف)، استعداد برتر بنیاد ملی نخبگان و توسعه‌دهنده نرم‌افزارهای مهندسی و وب.";
    return {
      title,
      description,
      alternates,
      openGraph: {
        type: "profile",
        locale: "fa_IR",
        alternateLocale: ["en_US"],
        url: `${SITE_URL}/fa`,
        title,
        description,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  const title = "Jamil Zarei | Petroleum Engineer & Software Developer";
  const description =
    "Interactive 3D portfolio of Jamil Zarei — Petroleum Engineer (MSc, Sharif University), National Elites Foundation talent, and Software Developer.";
  return {
    title,
    description,
    alternates,
    openGraph: {
      type: "profile",
      locale: "en_US",
      alternateLocale: ["fa_IR"],
      url: `${SITE_URL}/en`,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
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
  const { profile } = portfolioContent;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name[locale],
    alternateName: locale === "fa" ? profile.name.en : profile.name.fa,
    jobTitle:
      locale === "fa"
        ? "مهندس نفت و توسعه‌دهنده نرم‌افزار"
        : "Petroleum Engineer & Software Developer",
    url: `${SITE_URL}/${locale}`,
    image: `${SITE_URL}${profile.portraitPath}`,
    email: `mailto:${profile.email}`,
    sameAs: [profile.linkedinUrl, profile.githubUrl],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Sharif University of Technology",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Petroleum University of Technology",
      },
    ],
    knowsAbout: [
      "Petroleum Engineering",
      "Reservoir Simulation",
      "Nodal Analysis",
      "OpenFOAM",
      "Python",
      "Next.js",
      "FastAPI",
    ],
  };

  return (
    <div dir={dir} lang={locale} className="min-h-screen">
      <LocaleDocumentSync locale={locale} dir={dir} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {children}
    </div>
  );
}
