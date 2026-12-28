import type { ReactNode } from "react";
import { socialLinks } from "@/data/site";

const icons: Record<(typeof socialLinks)[number]["name"], ReactNode> = {
  Facebook: (
    <path
      fill="currentColor"
      d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.6 1.6-1.6h1.7V3.3c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3V13h2.8v8z"
    />
  ),
  Instagram: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
      </g>
      <circle cx="17" cy="7" r="1.3" fill="currentColor" />
    </>
  ),
  LinkedIn: (
    <path
      fill="currentColor"
      d="M4 9h3.5v11.5H4zM5.75 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h3.35v1.6c.5-.9 1.7-1.9 3.45-1.9 3.6 0 4.2 2.3 4.2 5.4v6.4h-3.5v-5.7c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3v5.8H10z"
    />
  ),
};

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`social ${className}`}>
      {socialLinks.map(({ name, href }) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener" aria-label={name}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              {icons[name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
