import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { googleRating } from "@/data/reviews";
import { whatsappLink } from "@/lib/whatsapp";
import { HeroNetwork } from "./HeroNetwork";

/** Splits a line into words so they can rise into place one after another. */
function words(text: string, start: number) {
  return text.split(" ").map((word, index) => (
    <Fragment key={word + index}>
      {index > 0 && " "}
      <span className="word" style={{ "--i": start + index } as CSSProperties}>
        {word}
      </span>
    </Fragment>
  ));
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          {words("AI Course in Narowal.", 0)}{" "}
          <span className="hero-accent">
            {words("Learn", 4)} <br />
            {words("it by building it.", 5)}
          </span>
        </h1>
        <p>
          Pakistan Artificial Intelligence Lab teaches AI, app building, web
          development and SEO in practical classes. Choose a course of 2, 3 or 6
          months, build your own projects and finish with a certificate.
        </p>
        <div className="hero-buttons">
          <a className="button button-white" href="#courses">
            See all courses
          </a>
          <a className="button button-outline-white" href={whatsappLink()}>
            Ask on WhatsApp
          </a>
        </div>
      </div>

      <div className="hero-photo">
        <Image
          src="/images/hero-students.webp"
          alt="Three students working on a laptop together during an AI course"
          width={1448}
          height={1086}
          sizes="(min-width: 900px) 69vw, 110vw"
          priority
        />
        <svg
          className="hero-curve-mobile"
          aria-hidden="true"
          viewBox="0 0 887 240"
          preserveAspectRatio="none"
        >
          <path fill="#7FE0C2" d="M0 0H887V14C600 14 250 70 0 240Z" />
          <path fill="#08695C" d="M0-2H887V0C600 0 250 54 0 222Z" />
        </svg>
      </div>

      <svg
        className="hero-curve-desktop"
        aria-hidden="true"
        viewBox="0 0 1882 836"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="hero-green" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0.3" stopColor="#08695C" />
            <stop offset="1" stopColor="#0D7F6E" />
          </linearGradient>
          <linearGradient id="hero-mint" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7FE0C2" />
            <stop offset="1" stopColor="#3CCB9E" />
          </linearGradient>
        </defs>
        <path
          fill="url(#hero-mint)"
          d="M0 0H1130C985 120 884 330 860 480C837 620 790 740 735 836H0Z"
        />
        <path
          fill="url(#hero-green)"
          d="M0 0H1092C958 120 868 320 848 480C829 620 786 740 733 836H0Z"
        />
      </svg>

      <HeroNetwork />
      <ul className="hero-badges">
        <li>
          <b>★ {googleRating.average}</b> Google rating
        </li>
        <li>
          <b>AI</b> in every course
        </li>
        <li>
          <b>✓</b> Certificate
        </li>
      </ul>
    </section>
  );
}
