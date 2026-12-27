import { Facebook, Ghost, Instagram, Music2 } from "lucide-react";

import { SOCIAL } from "@/lib/site";

const ITEMS = [
  { href: SOCIAL.instagram, label: "Instagram", Icon: Instagram },
  { href: SOCIAL.tiktok, label: "TikTok", Icon: Music2 },
  { href: SOCIAL.facebook, label: "Facebook", Icon: Facebook },
  { href: SOCIAL.snapchat, label: "Snapchat", Icon: Ghost },
];

export function SocialLinks({ className }: { className: string }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {ITEMS.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`flex size-11 items-center justify-center rounded-full border transition-colors ${className}`}
          >
            <Icon className="size-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
