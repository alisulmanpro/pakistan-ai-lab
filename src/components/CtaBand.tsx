import Link from "next/link";
import { whatsappLink } from "@/lib/whatsapp";

/** Closing invitation at the foot of the inner pages. */
export function CtaBand() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap" data-reveal>
        <h2 id="cta-title">Ready to start your course in Narowal?</h2>
        <p>
          Send us a message with the course you like. We will tell you when the
          next batch starts.
        </p>
        <div className="button-row">
          <a
            className="button button-white"
            href={whatsappLink(
              "Assalam o alaikum, when does the next batch start?",
            )}
          >
            Ask about the next batch
          </a>
          <Link className="button button-outline-white" href="/services/">
            Compare the courses
          </Link>
        </div>
      </div>
    </section>
  );
}
