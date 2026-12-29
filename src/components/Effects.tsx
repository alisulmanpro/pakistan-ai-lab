"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Largest lean of a card, in degrees from edge to edge. */
const TILT = 9;

/** How quickly the ring catches up with the mouse, from 0 to 1. */
const FOLLOW_SPEED = 0.2;

/**
 * Scroll and mouse effects for the whole site. The page is complete without
 * them: they add nothing to the content and stay off for visitors who ask
 * their device for less movement.
 */
export function Effects() {
  const pathname = usePathname();
  const ring = useRef<HTMLDivElement>(null);

  // Sections marked data-reveal rise into place the first time they are seen.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.classList.remove("before-reveal");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    // Anything already on screen is left alone, so nothing flashes on load.
    const hidden = [...document.querySelectorAll("[data-reveal]")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    for (const element of hidden) {
      element.classList.add("before-reveal");
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of hidden) element.classList.remove("before-reveal");
    };
  }, [pathname]);

  // A ring follows the mouse, and cards glow under it.
  useEffect(() => {
    const element = ring.current;
    const wanted = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!element || !wanted.matches) return;

    const mouse = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let frame = 0;
    let shown = false;
    let tilted: HTMLElement | null = null;

    function untilt() {
      tilted?.style.removeProperty("--tilt-x");
      tilted?.style.removeProperty("--tilt-y");
      tilted = null;
    }

    function draw() {
      position.x += (mouse.x - position.x) * FOLLOW_SPEED;
      position.y += (mouse.y - position.y) * FOLLOW_SPEED;
      element!.style.translate = `${position.x}px ${position.y}px`;

      const distance = Math.hypot(mouse.x - position.x, mouse.y - position.y);
      frame = distance > 0.1 ? requestAnimationFrame(draw) : 0;
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!shown) {
        Object.assign(position, mouse);
        shown = true;
        element!.dataset.shown = "true";
      }

      const target = event.target as Element;
      element!.dataset.active = String(
        Boolean(target.closest("a, button, summary, .card, .trainer")),
      );

      const card = target.closest<HTMLElement>("[data-glow]");
      if (tilted && tilted !== card) untilt();
      if (card) {
        const box = card.getBoundingClientRect();
        const x = (mouse.x - box.left) / box.width;
        const y = (mouse.y - box.top) / box.height;
        card.style.setProperty("--mouse-x", `${mouse.x - box.left}px`);
        card.style.setProperty("--mouse-y", `${mouse.y - box.top}px`);
        // The card leans towards the mouse.
        card.style.setProperty("--tilt-x", `${(0.5 - y) * TILT}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * TILT}deg`);
        tilted = card;
      }

      frame ||= requestAnimationFrame(draw);
    }

    function leave() {
      untilt();
      shown = false;
      element!.dataset.shown = "false";
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div ref={ring} className="mouse-ring" aria-hidden="true" />
    </>
  );
}
