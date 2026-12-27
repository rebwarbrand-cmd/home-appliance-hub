import { CONTENT, type Content } from "./content";
import { toLang } from "./site";

export function pageHead(page: keyof Content["meta"], lang: unknown) {
  const { title, description } = CONTENT[toLang(lang)].meta[page];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
