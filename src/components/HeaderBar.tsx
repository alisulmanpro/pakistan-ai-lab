"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

/** Width at which the links fit in the header; matches globals.css. */
const DESKTOP = "(min-width: 1001px)";

export function HeaderBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);

  // A modal <dialog> keeps focus inside, closes on Escape and returns focus.
  function openMenu() {
    drawer.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    drawer.current?.close();
  }

  useEffect(() => {
    const desktop = matchMedia(DESKTOP);
    const closeOnDesktop = () => desktop.matches && drawer.current?.close();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const links = (
    <ul>
      {navigation.map(({ label, href }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            onClick={closeMenu}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );

  const whatsapp = (
    <a className="button button-green" href={whatsappLink()}>
      WhatsApp us
    </a>
  );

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
          type="button"
          className="menu-button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="menu-drawer"
          onClick={openMenu}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        <nav className="main-nav" aria-label="Main">
          {links}
          {whatsapp}
        </nav>
      </div>

      <dialog
        ref={drawer}
        id="menu-drawer"
        className="drawer"
        aria-label="Menu"
        onClose={() => setOpen(false)}
        // Only a click on the dimmed backdrop lands on the dialog itself.
        onClick={(event) => event.target === drawer.current && closeMenu()}
      >
        <div className="drawer-panel">
          <button
            type="button"
            className="drawer-close"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <nav aria-label="Mobile">
            {links}
            {whatsapp}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
