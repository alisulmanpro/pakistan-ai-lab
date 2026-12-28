"use client";

import { useEffect, useRef, useState } from "react";
import { reviews } from "@/data/reviews";
import { googleListingUrl } from "@/data/site";
import { PauseIcon } from "./PauseIcon";

const DELAY = 5000;
const STARS = [1, 2, 3, 4, 5];
/** Longer reviews are cut off on the card and finish on Google. */
const LONG_REVIEW = 230;

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function Stars({ rating }: { rating: number }) {
  return (
    <div className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {STARS.map((star) => (
        <svg
          key={star}
          width="22"
          height="22"
          viewBox="0 0 22 22"
          data-filled={star <= Math.round(rating)}
        >
          <path d="M11 2l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L11 16l-5.6 3 1.2-6.2L2 8.5l6.3-.8z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * A row that scrolls by itself. Swiping and trackpads work natively, and it
 * stops as soon as the visitor touches it.
 */
export function ReviewCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  /** Moves one card along and wraps round at either end. */
  function step(direction: 1 | -1) {
    const row = track.current;
    const card = row?.firstElementChild;
    if (!row || !card) return;
    const distance =
      card.getBoundingClientRect().width +
      parseFloat(getComputedStyle(row).columnGap);
    const end = row.scrollWidth - row.clientWidth;
    let left = row.scrollLeft + direction * distance;
    if (direction === 1 && row.scrollLeft >= end - 2) left = 0;
    if (direction === -1 && row.scrollLeft <= 2) left = end;
    row.scrollTo({ left });
  }

  useEffect(() => {
    if (!playing || held) return;
    const timer = setInterval(() => step(1), DELAY);
    return () => clearInterval(timer);
  }, [playing, held]);

  function choose(direction: 1 | -1) {
    setPlaying(false);
    step(direction);
  }

  return (
    <div
      className="review-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="Student reviews"
      data-testid="review-carousel"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={() => setPlaying(false)}
      onWheel={(event) => {
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) setPlaying(false);
      }}
    >
      <ul ref={track} className="reviews" tabIndex={0} aria-label="Reviews">
        {reviews.map(({ author, date, rating, text }) => (
          <li key={author}>
            <figure className="review">
              <Stars rating={rating} />
              <blockquote>{text}</blockquote>
              {text.length > LONG_REVIEW && (
                <a
                  className="review-more"
                  href={googleListingUrl}
                  aria-label={`Read the full review by ${author} on Google`}
                >
                  Read the full review
                </a>
              )}
              <figcaption>
                <span className="review-initial" aria-hidden="true">
                  {author.charAt(0).toUpperCase()}
                </span>
                <span>
                  <strong>{author}</strong>
                  <span>
                    Google review, {monthFormat.format(new Date(date))}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="carousel-controls">
        <button
          type="button"
          className="review-arrow"
          aria-label="Previous review"
          onClick={() => choose(-1)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause reviews" : "Play reviews"}
          onClick={() => setPlaying(!playing)}
        >
          <PauseIcon paused={!playing} />
        </button>
        <button
          type="button"
          className="review-arrow"
          aria-label="Next review"
          onClick={() => choose(1)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
