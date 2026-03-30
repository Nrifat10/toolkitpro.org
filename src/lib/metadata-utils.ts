import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";
import type { ToolDef } from "./types";

export function clampMetaTitle(name: string): string {
  const base = `${name} — Free Online | ${SITE_NAME}`;
  return base.length <= 60 ? base : `${name} | ${SITE_NAME}`.slice(0, 60);
}

export function clampMetaDescription(tool: ToolDef): string {
  const base = `${tool.shortDescription} Fast, private ${tool.category} utility on toolkitpro.org. ${tool.keywords.slice(0, 2).join(". ")}.`;
  return base.length <= 155 ? base : `${tool.shortDescription}`.slice(0, 152) + "...";
}

export function toolMetadata(tool: ToolDef): Metadata {
  const title = clampMetaTitle(tool.name);
  const description = clampMetaDescription(tool);
  const url = `${SITE_URL}/tools/${tool.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: { index: true, follow: true },
  };
}
