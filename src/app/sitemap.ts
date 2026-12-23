import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n-types";

const BASE_URL = "https://adspulse.eu";
const ROUTES = [
  "",
  "/services",
  "/about",
  "/markets",
  "/cases",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const route of ROUTES) {
    for (const locale of LOCALES) {
      const languages: Record<string, string> = {};
      for (const l of LOCALES) {
        languages[l] = `${BASE_URL}/${l}${route}`;
      }

      entries.push({
        url: `${BASE_URL}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1 : 0.8,
        alternates: { languages },
      });
    }
  }

  return entries;
}
