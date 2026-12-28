import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { GoogleMap } from "./GoogleMap";

/** The Contact page passes "h1"; other pages use it as a normal section. */
export function ContactPanel({
  heading: Heading = "h2",
}: {
  heading?: "h1" | "h2";
}) {
  return (
    <section
      id="contact"
      className="section section-dark"
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <Heading id="contact-title" className="section-title">
          Visit the lab or ask about the next batch
        </Heading>
        <address className="contact-address">{site.address.full}</address>
        <div className="contact-columns">
          <GoogleMap />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
