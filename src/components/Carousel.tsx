"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { labPhotos } from "@/data/lab-photos";
import { PauseIcon } from "./PauseIcon";

const DELAY = 4500;
const SWIPE_DISTANCE = 40;

export function Carousel() {
  const [current, setCurrent] = useState(0);
  // Off until the browser confirms that the visitor is fine with movement.
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const touchStart = useRef(0);

  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const timer = setInterval(
      () => setCurrent((index) => (index + 1) % labPhotos.length),
      DELAY,
    );
    return () => clearInterval(timer);
  }, [playing, held]);

  /** Once a visitor picks a picture, the carousel stops moving by itself. */
  function show(index: number) {
    setPlaying(false);
    setCurrent((index + labPhotos.length) % labPhotos.length);
  }

  function endSwipe(x: number) {
    const distance = x - touchStart.current;
    if (Math.abs(distance) > SWIPE_DISTANCE) {
      show(current + (distance < 0 ? 1 : -1));
    }
  }

  return (
    <div
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="Pictures of the lab"
      data-testid="lab-carousel"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => endSwipe(event.changedTouches[0].clientX)}
    >
      <div className="carousel-frame">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {labPhotos.map(({ src, alt }, index) => (
            <Image
              key={src}
              src={src}
              alt={alt}
              width={1280}
              height={801}
              sizes="(min-width: 1080px) 640px, 100vw"
              draggable={false}
              aria-hidden={index !== current}
            />
          ))}
        </div>
        <button
          type="button"
          className="carousel-arrow carousel-previous"
          aria-label="Previous picture"
          onClick={() => show(current - 1)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          className="carousel-arrow carousel-next"
          aria-label="Next picture"
          onClick={() => show(current + 1)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="carousel-controls">
        {labPhotos.map(({ src }, index) => (
          <button
            key={src}
            type="button"
            className="carousel-dot"
            aria-label={`Show picture ${index + 1} of ${labPhotos.length}`}
            aria-current={index === current}
            onClick={() => show(index)}
          />
        ))}
        <button
          type="button"
          className="carousel-pause"
          aria-label={playing ? "Pause pictures" : "Play pictures"}
          onClick={() => setPlaying(!playing)}
        >
          <PauseIcon paused={!playing} />
        </button>
      </div>
    </div>
  );
}
