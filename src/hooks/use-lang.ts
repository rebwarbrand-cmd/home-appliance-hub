import { useSearch } from "@tanstack/react-router";

import { CONTENT } from "@/lib/content";
import { toLang } from "@/lib/site";

export function useLang() {
  const search = useSearch({ strict: false });
  const lang = toLang(search.lang);
  return { lang, t: CONTENT[lang] };
}
