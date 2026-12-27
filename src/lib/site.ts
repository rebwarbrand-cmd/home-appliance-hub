import cookers from "@/assets/cookers.jpg.asset.json";
import dishwasher from "@/assets/dishwasher.jpg.asset.json";
import dryer from "@/assets/dryer.jpg.asset.json";
import fridges from "@/assets/fridges.jpg.asset.json";
import ovens from "@/assets/ovens.jpg.asset.json";
import tvWall from "@/assets/tv-wall.jpg.asset.json";

export type Lang = "ku" | "ar" | "en";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "ku", label: "کوردی" },
  { code: "ar", label: "عربي" },
  { code: "en", label: "EN" },
];

export function toLang(value: unknown): Lang {
  return value === "ar" || value === "en" ? value : "ku";
}

export function dirFor(lang: Lang) {
  return lang === "en" ? "ltr" : "rtl";
}

export const WHATSAPP_NUMBER = "9647501740030";

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const PHONES = [
  { display: "0750 174 0030", tel: "+9647501740030" },
  { display: "0770 150 2766", tel: "+9647701502766" },
];

export const VIBER_URL = "viber://chat?number=%2B9647501740030";

export const SOCIAL = {
  facebook: "https://www.facebook.com/brandelectronicranya/",
  instagram: "https://www.instagram.com/brand_electronic_ranya/",
  tiktok: "https://www.tiktok.com/@brand.electronic.ranya",
  snapchat: "https://snapchat.com/t/LdVtK4sT",
};

export const MAPS_URL = "https://maps.app.goo.gl/N6kaseRKRzmcbtyy6";
export const MAPS_EMBED_URL = "https://www.google.com/maps?q=36.2480839,44.8756162&z=16&output=embed";

export const HOUSE_BRANDS = ["SAMSUNG", "LG", "Hisense", "HITACHI", "Monoo", "RED & Via"];

export const CATEGORIES = [
  { id: "tv", image: tvWall.url },
  { id: "fridges", image: fridges.url },
  { id: "laundry", image: dryer.url },
  { id: "cookers", image: cookers.url },
  { id: "ovens", image: ovens.url },
  { id: "dishwashers", image: dishwasher.url },
] as const;
