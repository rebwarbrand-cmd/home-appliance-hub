import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, MapPin, MessageCircle, Play, Sparkles, Store } from "lucide-react";

import samsung from "@/assets/samsung.jpg.asset.json";
import storefrontSmall from "@/assets/storefront-sm.jpg.asset.json";
import storefront from "@/assets/storefront.jpg.asset.json";
import stoves from "@/assets/stoves.jpg.asset.json";
import tv from "@/assets/tv.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { useLang } from "@/hooks/use-lang";
import { pageHead } from "@/lib/head";
import { CATEGORIES, HOUSE_BRANDS, MAPS_URL, SOCIAL, whatsappUrl } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: ({ match }) => pageHead("home", match.search.lang),
  component: Index,
});

const REELS = [
  { image: tv.url, href: "https://www.instagram.com/brand_electronic_ranya/reel/DhdFUqqoYt-/" },
  { image: samsung.url, href: "https://www.instagram.com/brand_electronic_ranya/reel/DhYlBOtNsHD/" },
  { image: stoves.url, href: "https://www.instagram.com/brand_electronic_ranya/reel/DhLu16shAfP/" },
];

const FOLLOWERS = [
  { count: "20K+", label: "Instagram", href: SOCIAL.instagram },
  { count: "20K+", label: "TikTok", href: SOCIAL.tiktok },
  { count: "14K+", label: "Facebook", href: SOCIAL.facebook },
];

const WHY_ICONS = [BadgeCheck, Sparkles, Store];

function Index() {
  const { t } = useLang();

  return (
    <>
      <section className="bg-night text-night-foreground">
        <div className="mx-auto max-w-4xl px-4 pb-8 pt-12 text-center md:pt-16">
          <div className="led-bar mx-auto" />
          <h1 className="mt-6 text-3xl font-extrabold leading-[1.5] md:text-5xl md:leading-[1.45]">
            {t.hero.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-night-foreground/75 md:text-lg">
            {t.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="neon" size="xl">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                {t.whatsapp}
              </a>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <Link to="/products">{t.hero.browse}</Link>
            </Button>
          </div>
        </div>
        <img
          src={storefront.url}
          srcSet={`${storefrontSmall.url} 1200w, ${storefront.url} 2400w`}
          sizes="(min-width: 1536px) 1536px, 100vw"
          alt={t.hero.photoAlt}
          width={2400}
          height={1064}
          fetchPriority="high"
          className="mx-auto h-auto w-full max-w-screen-2xl"
        />
      </section>

      <section aria-labelledby="brands-title" className="border-b bg-card">
        <div className="mx-auto max-w-6xl px-4 py-7 text-center">
          <h2 id="brands-title" className="text-sm font-semibold text-muted-foreground">
            {t.brandsTitle}
          </h2>
          <ul dir="ltr" className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {HOUSE_BRANDS.map((brand) => (
              <li key={brand} className="text-xl font-extrabold tracking-wide text-foreground/70">
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold leading-relaxed md:text-3xl">
              {t.categoriesTitle}
            </h2>
            <p className="mt-2 text-muted-foreground">{t.categoriesSubtitle}</p>
          </div>
          <Button asChild variant="outline">
            <Link to="/products">{t.allCategories}</Link>
          </Button>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {CATEGORIES.map((category) => (
            <li key={category.id}>
              <Link
                to="/products"
                hash={category.id}
                className="group relative block overflow-hidden rounded-2xl bg-night"
              >
                <img
                  src={category.image}
                  alt=""
                  loading="lazy"
                  className="aspect-3/4 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night via-night/85 to-transparent px-4 pb-4 pt-12 font-display text-sm font-semibold text-night-foreground md:text-lg">
                  {t.categories[category.id].name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="showroom-wall text-forest-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="rounded-3xl bg-forest p-6 shadow-2xl md:p-10">
            <h2 className="text-2xl font-extrabold md:text-3xl">{t.why.title}</h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {t.why.items.map((item, index) => {
                const Icon = WHY_ICONS[index] ?? BadgeCheck;
                return (
                  <li key={item.title}>
                    <Icon className="size-9 text-neon" aria-hidden="true" />
                    <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 leading-7 text-forest-foreground/80">{item.text}</p>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-10 grid grid-cols-3 gap-2 border-t border-forest-foreground/20 pt-8 text-center">
              {FOLLOWERS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="group block">
                    <bdi dir="ltr" className="block text-2xl font-extrabold group-hover:text-neon md:text-4xl">
                      {item.count}
                    </bdi>
                    <span className="mt-1 block text-xs text-forest-foreground/75 md:text-sm">
                      {t.followers} · {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <h2 className="text-2xl font-extrabold md:text-3xl">{t.reels.title}</h2>
        <p className="mt-2 text-muted-foreground">{t.reels.subtitle}</p>
        <ul className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible">
          {REELS.map((reel, index) => (
            <li key={reel.href} className="w-3/4 shrink-0 snap-start sm:w-auto">
              <a
                href={reel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-2xl bg-night"
              >
                <img src={reel.image} alt="" loading="lazy" className="aspect-9/16 w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-14 items-center justify-center rounded-full bg-night/70 text-night-foreground transition-colors group-hover:bg-neon group-hover:text-neon-foreground">
                    <Play className="size-6" aria-hidden="true" />
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 bg-night/80 px-4 py-3 text-night-foreground">
                  <span className="block font-display text-sm font-semibold">
                    {t.reels.items[index]}
                  </span>
                  <span className="block text-xs text-night-foreground/70">{t.reels.watch}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-secondary-foreground">{t.visit.title}</h2>
            <p className="mt-2 flex items-start gap-2 leading-7 text-muted-foreground">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              {t.visit.address}
            </p>
          </div>
          <Button asChild size="xl">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" />
              {t.visit.directions}
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
