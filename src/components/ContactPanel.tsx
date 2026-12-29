import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { GoogleMap } from "./GoogleMap";

export function ContactPanel() {
  return (
    <section
      id="contact"
      className="section section-dark"
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <h2 id="contact-title">Visit the lab or ask about the next batch</h2>
        <address className="contact-address">{site.address.full}</address>
        <div className="contact-columns">
          <GoogleMap />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
