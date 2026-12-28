import { ContactPanel } from "@/components/ContactPanel";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: `Contact | ${site.name}, Narowal`,
  description:
    "Find the lab in Amin Colony, Narowal on Google Maps, or send us a WhatsApp message about the next batch of any course.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <ContactPanel heading="h1" />
      <JsonLd data={breadcrumbSchema("Contact", "/contact/")} />
    </>
  );
}
