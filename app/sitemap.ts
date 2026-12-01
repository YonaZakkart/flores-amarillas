import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://yonazakkart.github.io/flores-amarillas/",
      lastModified: "2026-11-30",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
