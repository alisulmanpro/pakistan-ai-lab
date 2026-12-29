"use client";

import { useEffect, useRef } from "react";
import { courses } from "@/data/courses";
import { googleRating } from "@/data/reviews";
import { trainers } from "@/data/trainers";

const stats = [
  { value: courses.length, decimals: 0, label: "Courses, all with AI" },
  { value: googleRating.average, decimals: 1, label: "Google rating out of 5" },
  { value: googleRating.count, decimals: 0, label: "Google reviews" },
  { value: trainers.length, decimals: 0, label: "Expert trainers" },
];

const DURATION = 1600;

/** The real numbers are in the HTML; they count up when first seen. */
export function Stats() {
  const list = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    const numbers = [...element.querySelectorAll<HTMLElement>("[data-count]")];
    const show = (progress: number) =>
      numbers.forEach((number, index) => {
        const { value, decimals } = stats[index];
        number.textContent = (value * progress).toFixed(decimals);
      });

    let frame = 0;
    show(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const begin = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - begin) / DURATION);
          show(1 - (1 - t) ** 3);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(1);
    };
  }, []);

  return (
    <section className="stats" aria-label="The lab in numbers">
      <dl ref={list} className="wrap">
        {stats.map(({ value, decimals, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd data-count>{value.toFixed(decimals)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
