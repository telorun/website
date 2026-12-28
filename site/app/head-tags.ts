import { ORIGIN, pageAt } from "./site-pages.ts";

export function headTags(path: string) {
  const page = pageAt(path);
  const canonical = `${ORIGIN}${page.path}`;
  return [
    { title: page.title },
    { name: "description", content: page.description },
    { tagName: "link" as const, rel: "canonical", href: canonical },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Telo" },
    { property: "og:title", content: page.title },
    { property: "og:description", content: page.description },
    { property: "og:url", content: canonical },
    { property: "og:image", content: `${ORIGIN}/share.png` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Telo: business applications built right from day one" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
