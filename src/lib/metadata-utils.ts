import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";
import type { ToolDef } from "./types";
import { categoryMap } from "./categories";

export function clampMetaTitle(name: string): string {
  const full = `${name} — Free Online Tool`;
  if (full.length <= 58) return full;
  return name.slice(0, 58);
}

export function clampMetaDescription(tool: ToolDef): string {
  const cat = categoryMap[tool.category];
  const base = `${tool.shortDescription} Free, private ${cat.navLabel.toLowerCase()} tool that runs directly in your browser on ${SITE_NAME}—no sign-up or upload required.`;
  if (base.length <= 158) return base;
  const shorter = `${tool.shortDescription} Free and private browser tool on ${SITE_NAME}.`;
  return shorter.length <= 158 ? shorter : `${tool.shortDescription.slice(0, 154)}…`;
}

export function toolMetadata(tool: ToolDef): Metadata {
  const title = clampMetaTitle(tool.name);
  const description = clampMetaDescription(tool);
  const url = `${SITE_URL}/tools/${tool.slug}`;

  return {
    title,
    description,
    keywords: tool.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: `${tool.name} on ${SITE_NAME}`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/opengraph-image.jpg"],
    },
    robots: { index: true, follow: true },
  };
}
