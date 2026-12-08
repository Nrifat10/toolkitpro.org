import type { ToolDef } from "@/lib/types";
import { categoryMap, type CategoryDef } from "@/lib/categories";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function ToolJsonLd({ tool, related }: { tool: ToolDef; related: ToolDef[] }) {
  const pageUrl = `${SITE_URL}/tools/${tool.slug}`;
  const cat = categoryMap[tool.category];

  const faq = tool.faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  }));

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: cat.label, item: `${SITE_URL}/categories/${cat.slug}` },
      { "@type": "ListItem", position: 3, name: tool.name, item: pageUrl },
    ],
  };

  const webApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: pageUrl,
    description: tool.shortDescription,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    ...(related.length
      ? {
          isRelatedTo: related.map((r) => ({
            "@type": "WebApplication",
            name: r.name,
            url: `${SITE_URL}/tools/${r.slug}`,
          })),
        }
      : {}),
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to use ${tool.name}`,
    description: tool.shortDescription,
    step: tool.howToSteps.map((text, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      text,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApp) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}

export function CategoryJsonLd({ category, tools }: { category: CategoryDef; tools: ToolDef[] }) {
  const pageUrl = `${SITE_URL}/categories/${category.slug}`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: category.label, item: pageUrl },
    ],
  };

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.label} — ${SITE_NAME}`,
    description: category.description,
    url: pageUrl,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: tools.length,
      itemListElement: tools.map((t, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: t.name,
        url: `${SITE_URL}/tools/${t.slug}`,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />
    </>
  );
}
