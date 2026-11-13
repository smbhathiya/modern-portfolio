import type { MetadataRoute } from "next";
import { profile } from "./data";

// Fixed date (not `new Date()`) so the sitemap stays cache-friendly under
// cacheComponents. Bump it when the content changes.
const LAST_MODIFIED = new Date("2026-11-13");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profile.siteUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
