import React from "react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { SOCIAL_LINKS } from "../../data/site";

const ICONS = { github: FaGithub, linkedin: FaLinkedinIn, instagram: FaInstagram };

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {SOCIAL_LINKS.map(({ id, label, href, tooltip }) => {
        const Icon = ICONS[id];
        return (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={tooltip ? label : undefined}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-lg text-ink transition duration-300 hover:border-accent hover:text-accent motion-safe:hover:-translate-y-0.5"
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
