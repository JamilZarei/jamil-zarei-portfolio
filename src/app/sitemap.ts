import type { MetadataRoute } from "next";

const SITE_URL = "https://jamil-zarei.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${SITE_URL}/fa`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          fa: `${SITE_URL}/fa`,
          en: `${SITE_URL}/en`,
        },
      },
    },
    {
      url: `${SITE_URL}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          fa: `${SITE_URL}/fa`,
          en: `${SITE_URL}/en`,
        },
      },
    },
  ];
}
