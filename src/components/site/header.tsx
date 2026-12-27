import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import logo from "@/assets/logo.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { useLang } from "@/hooks/use-lang";
import { LANGS, whatsappUrl } from "@/lib/site";

export function SiteHeader() {
  const { lang, t } = useLang();
  const links = [
    { to: "/", label: t.nav.home },
    { to: "/products", label: t.nav.products },
    { to: "/contact", label: t.nav.contact },
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b border-night-foreground/10 bg-night text-night-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img src={logo.url} alt="" width={44} height={44} className="size-11 shrink-0 rounded-full" />
          <span className="truncate font-display text-sm font-extrabold sm:text-base">{t.name}</span>
        </Link>

        <nav className="order-last flex w-full justify-center gap-6 text-sm md:order-none md:w-auto">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="py-1 text-night-foreground/70 transition-colors hover:text-night-foreground"
              activeProps={{ className: "text-neon! font-bold" }}
              activeOptions={{ exact: true, includeSearch: false, includeHash: false }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex shrink-0 items-center gap-3">
          <div
            role="group"
            aria-label={t.nav.language}
            className="flex rounded-full border border-night-foreground/20 p-0.5 text-xs"
          >
            {LANGS.map((item) => (
              <Link
                key={item.code}
                to="."
                search={{ lang: item.code }}
                replace
                resetScroll={false}
                lang={item.code === "ku" ? "ckb" : item.code}
                aria-current={lang === item.code ? "true" : undefined}
                className={
                  lang === item.code
                    ? "rounded-full bg-night-foreground px-2.5 py-1 font-bold text-night"
                    : "rounded-full px-2.5 py-1 text-night-foreground/70 hover:text-night-foreground"
                }
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Button asChild variant="neon" className="hidden lg:inline-flex">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              {t.whatsapp}
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
