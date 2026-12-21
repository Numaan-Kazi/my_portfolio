import { Mail } from "lucide-react";
import { socialIcons } from "./socialIcons";

interface Social {
  platform: string;
  label: string;
  url: string;
}

export default function SocialLinks({ socials }: { socials: Social[] }) {
  return (
    <ul className="flex gap-3">
      {socials.map(({ platform, label, url }) => {
        const Icon = socialIcons[platform] ?? Mail;
        return (
          <li key={platform}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="card card-hover flex h-12 w-12 items-center justify-center text-muted hover:text-accent"
            >
              <Icon size={20} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
