import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone } from "lucide-react";

import { SocialLinks } from "@/components/site/social-links";
import { Button } from "@/components/ui/button";
import { useLang } from "@/hooks/use-lang";
import { pageHead } from "@/lib/head";
import { MAPS_EMBED_URL, MAPS_URL, PHONES, VIBER_URL, whatsappUrl } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: ({ match }) => pageHead("contact", match.search.lang),
  component: Contact,
});

function Contact() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="led-bar bg-primary! shadow-none!" />
      <h1 className="mt-5 text-3xl font-extrabold leading-relaxed md:text-4xl">{t.contact.title}</h1>
      <p className="mt-2 max-w-xl leading-8 text-muted-foreground">{t.contact.subtitle}</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_3fr]">
        <div className="space-y-8 rounded-3xl border bg-card p-6 md:p-8">
          <div className="grid gap-3">
            <Button asChild size="xl">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                {t.whatsapp}
              </a>
            </Button>
            <Button asChild size="xl" variant="outline">
              <a href={VIBER_URL}>
                <Phone aria-hidden="true" />
                {t.contact.viber}
              </a>
            </Button>
          </div>

          <section>
            <h2 className="text-base font-semibold">{t.contact.phones}</h2>
            <ul className="mt-3 space-y-2">
              {PHONES.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="flex w-fit items-center gap-3 text-xl font-bold hover:text-primary"
                  >
                    <Phone className="size-5 text-primary" aria-hidden="true" />
                    <bdi dir="ltr">{phone.display}</bdi>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold">{t.contact.social}</h2>
            <div className="mt-3">
              <SocialLinks className="border-border hover:border-primary hover:text-primary" />
            </div>
          </section>
        </div>

        <div className="flex flex-col overflow-hidden rounded-3xl border bg-card">
          <iframe
            title={t.visit.map}
            src={MAPS_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="min-h-80 w-full flex-1 border-0"
          />
          <div className="flex flex-wrap items-center justify-between gap-4 p-6">
            <div className="min-w-0">
              <h2 className="text-base font-semibold">{t.contact.address}</h2>
              <p className="mt-1 leading-7 text-muted-foreground">{t.visit.address}</p>
            </div>
            <Button asChild>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                <MapPin aria-hidden="true" />
                {t.visit.directions}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
