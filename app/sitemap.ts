import type { MetadataRoute } from "next";
import { profile, projects } from "./data";
import { servicePageList } from "./service-pages";

// Fixed date (not `new Date()`) so the sitemap stays cache-friendly under
// cacheComponents. Bump it when the content changes.
const LAST_MODIFIED = new Date("2026-12-28");

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (path: string) => `${profile.siteUrl}${path}`;
  return [
    {
      url: profile.siteUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        abs(profile.photo),
        abs("/opengraph-image"),
        ...projects.flatMap((p) => (p.image ? [abs(p.image)] : [])),
      ],
    },
    ...servicePageList.map((p) => ({
      url: abs(p.path),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
