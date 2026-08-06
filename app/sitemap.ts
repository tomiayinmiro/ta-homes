import type { MetadataRoute } from "next";
import { getProperties, getJournalPosts } from "@/lib/content";

const BASE_URL = "https://tahomes.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/properties",
    "/for-diaspora",
    "/about",
    "/journal",
    "/contact",
    "/legal/privacy",
    "/legal/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const propertyRoutes = getProperties().map((p) => ({
    url: `${BASE_URL}/properties/${p.slug}`,
    lastModified: new Date(),
  }));

  const journalRoutes = getJournalPosts().map((p) => ({
    url: `${BASE_URL}/journal/${p.slug}`,
    lastModified: new Date(p.publishDate),
  }));

  return [...staticRoutes, ...propertyRoutes, ...journalRoutes];
}
