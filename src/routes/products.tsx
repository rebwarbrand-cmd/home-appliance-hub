import { createFileRoute } from "@tanstack/react-router";
import { AirVent, CookingPot, Heater, MessageCircle, Wind, Zap } from "lucide-react";

import banner from "@/assets/showroom-banner.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { useLang } from "@/hooks/use-lang";
import { pageHead } from "@/lib/head";
import { CATEGORIES, whatsappUrl } from "@/lib/site";

export const Route = createFileRoute("/products")({
  head: ({ match }) => pageHead("products", match.search.lang),
  component: Products,
});

const EXTRAS = [
  { id: "ac", Icon: AirVent },
  { id: "heater", Icon: Heater },
  { id: "hood", Icon: Wind },
  { id: "vacuum", Icon: Zap },
  { id: "small", Icon: CookingPot },
] as const;

function Products() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="led-bar bg-primary! shadow-none!" />
      <h1 className="mt-5 text-3xl font-extrabold leading-relaxed md:text-4xl">{t.products.title}</h1>
      <p className="mt-2 max-w-xl leading-8 text-muted-foreground">{t.products.subtitle}</p>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category) => {
          const info = t.categories[category.id];
          return (
            <li
              key={category.id}
              id={category.id}
              className="flex scroll-mt-32 flex-col overflow-hidden rounded-2xl border bg-card"
            >
              <img
                src={category.image}
                alt={info.name}
                loading="lazy"
                className="aspect-4/5 w-full object-cover object-top"
              />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-semibold">{info.name}</h2>
                <p className="mt-2 flex-1 leading-7 text-muted-foreground">{info.description}</p>
                <Button asChild className="mt-4">
                  <a
                    href={whatsappUrl(t.products.message(info.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle aria-hidden="true" />
                    {t.products.ask}
                  </a>
                </Button>
              </div>
            </li>
          );
        })}
      </ul>

      <section className="mt-16 overflow-hidden rounded-3xl bg-forest text-forest-foreground">
        <img
          src={banner.url}
          alt={t.extrasAlt}
          loading="lazy"
          width={735}
          height={378}
          className="h-auto w-full"
        />
        <div className="p-6 md:p-10">
          <h2 className="text-2xl font-extrabold">{t.extrasTitle}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EXTRAS.map(({ id, Icon }) => (
              <li key={id}>
                <a
                  href={whatsappUrl(t.products.message(t.extras[id]))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-forest-foreground/20 p-4 transition-colors hover:border-neon"
                >
                  <Icon className="size-6 shrink-0 text-neon" aria-hidden="true" />
                  <span className="min-w-0 flex-1 font-semibold">{t.extras[id]}</span>
                  <MessageCircle className="size-4 shrink-0" aria-label={t.products.ask} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
