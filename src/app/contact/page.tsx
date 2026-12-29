import { ContactPanel } from "@/components/ContactPanel";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { googleListingUrl, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: `Contact | ${site.name}, Narowal`,
  description:
    "Find the lab in Amin Colony, Narowal on Google Maps, or send us a WhatsApp message about the next batch of any course.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact the lab"
        intro="Message us, follow us or visit us in Amin Colony, Narowal."
        current="Contact"
      />
      <section className="section" aria-label="Ways to reach us">
        <ul className="wrap contact-cards">
          <li data-reveal>
            <h2>WhatsApp</h2>
            <p>The quickest way to ask about a course or the next batch.</p>
            <a className="button button-green" href={whatsappLink()}>
              Start a chat
            </a>
          </li>
          <li data-reveal>
            <h2>Visit us</h2>
            <p>{site.address.full}</p>
            <a className="button button-outline" href={googleListingUrl}>
              Get directions
            </a>
          </li>
          <li data-reveal>
            <h2>Email</h2>
            <p>{site.email}</p>
            <a className="button button-outline" href={`mailto:${site.email}`}>
              Write to us
            </a>
          </li>
        </ul>
      </section>
      <ContactPanel />
      <JsonLd data={breadcrumbSchema("Contact", "/contact/")} />
    </>
  );
}
