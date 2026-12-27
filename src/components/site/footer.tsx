import { MessageCircle } from "lucide-react";

import logo from "@/assets/logo.jpg.asset.json";
import { SocialLinks } from "@/components/site/social-links";
import { useLang } from "@/hooks/use-lang";
import { PHONES, whatsappUrl } from "@/lib/site";

export function SiteFooter() {
  const { t } = useLang();

  return (
    <>
      <footer className="bg-night text-night-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          <div className="flex items-start gap-4">
            <img src={logo.url} alt="" loading="lazy" width={56} height={56} className="size-14 rounded-full" />
            <div>
              <p className="font-display font-extrabold">{t.name}</p>
              <p className="mt-1 text-sm text-night-foreground/70">{t.tagline}</p>
            </div>
          </div>
          <div className="text-sm text-night-foreground/80">
            <p className="leading-7">{t.visit.address}</p>
            {PHONES.map((phone) => (
              <a key={phone.tel} href={`tel:${phone.tel}`} className="mt-2 block w-fit hover:text-neon">
                <bdi dir="ltr">{phone.display}</bdi>
              </a>
            ))}
          </div>
          <div className="md:justify-self-end">
            <SocialLinks className="border-night-foreground/25 hover:border-neon hover:text-neon" />
          </div>
        </div>
        <p className="border-t border-night-foreground/10 px-4 py-4 pb-20 text-center text-xs text-night-foreground/60 lg:pb-4">
          © 2026 {t.name} — {t.rights}
        </p>
      </footer>

      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsapp}
        className="fixed bottom-4 end-4 z-50 flex size-14 items-center justify-center rounded-full bg-neon text-neon-foreground shadow-lg lg:hidden"
      >
        <MessageCircle className="size-7" aria-hidden="true" />
      </a>
    </>
  );
}
