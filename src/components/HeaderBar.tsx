"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export function HeaderBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div className="header-bar">
      <div className="wrap wrap-wide header-row">
        <Link href="/" className="logo" aria-label={`${site.name}, home`}>
          <Image
            src="/images/logo.webp"
            alt=""
            width={3342}
            height={1200}
            sizes="206px"
            loading="eager"
          />
        </Link>

        <button
          ref={menuButton}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="main-menu"
          className="main-nav"
          aria-label="Main"
          data-open={open}
        >
          <ul>
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="button button-green" href={whatsappLink()}>
            WhatsApp us
          </a>
        </nav>
      </div>
    </div>
  );
}
