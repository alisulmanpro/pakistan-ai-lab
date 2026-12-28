"use client";

import { useState } from "react";
import { sellingPoints } from "@/data/site";
import { PauseIcon } from "./PauseIcon";

/** Enough copies to fill a wide screen without a gap in the loop. */
const COPIES = [0, 1, 2, 3];

export function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="marquee"
      aria-label="Why study here"
      data-paused={paused}
    >
      <div className="marquee-track">
        {COPIES.map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined}>
            {sellingPoints.map((point) => (
              <li key={point}>
                {point}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
                </svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button
        type="button"
        className="marquee-pause"
        aria-label={paused ? "Play moving text" : "Pause moving text"}
        onClick={() => setPaused(!paused)}
      >
        <PauseIcon paused={paused} />
      </button>
    </section>
  );
}
