import type { MetadataRoute } from "next";
import { ALL_TOOLS } from "@/data/tools";
import { CATEGORIES } from "@/lib/categories";
import { SITE_LAST_MODIFIED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastMod = new Date(SITE_LAST_MODIFIED);

  const staticPages: MetadataRoute.Sitemap = [
    { path: "", freq: "daily" as const, priority: 1.0 },
    { path: "/tools", freq: "weekly" as const, priority: 0.9 },
    ...CATEGORIES.map((c) => ({
      path: `/categories/${c.slug}`,
      freq: "weekly" as const,
      priority: 0.85,
    })),
    { path: "/about", freq: "monthly" as const, priority: 0.5 },
    { path: "/contact", freq: "monthly" as const, priority: 0.5 },
    { path: "/releases", freq: "monthly" as const, priority: 0.5 },
    { path: "/privacy", freq: "yearly" as const, priority: 0.3 },
    { path: "/terms", freq: "yearly" as const, priority: 0.3 },
    { path: "/disclaimer", freq: "yearly" as const, priority: 0.3 },
  ].map(({ path, freq, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: lastMod,
    changeFrequency: freq,
    priority,
  }));

  const toolPages: MetadataRoute.Sitemap = ALL_TOOLS.map((t) => ({
    url: `${SITE_URL}/tools/${t.slug}`,
    lastModified: t.addedAt ? new Date(t.addedAt) : lastMod,
    changeFrequency: "weekly",
    priority: t.popular ? 0.85 : 0.75,
  }));

  return [...staticPages, ...toolPages];
}
