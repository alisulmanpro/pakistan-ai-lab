import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { courseFaqs, serviceFaqs, visitFaqs } from "@/data/faqs";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: `AI Course and Software Questions | ${site.name}`,
  description:
    "Which AI course suits a beginner, how long each course takes, certificates, registration and how to join the next batch in Narowal.",
  path: "/faqs/",
});

const groups = [
  { id: "choosing", title: "Choosing a course", faqs: courseFaqs },
  { id: "joining", title: "Joining the lab", faqs: visitFaqs },
  { id: "services", title: "Software services", faqs: serviceFaqs },
];

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        title="Questions about our courses and services"
        intro="Courses, certificates, joining the next batch and software projects."
        current="FAQs"
      />
      <div className="section">
        <div className="wrap split">
          <nav className="split-narrow faq-index" aria-label="Question topics">
            <ul>
              {groups.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="split-wide faq-groups">
            {groups.map(({ id, title, faqs }) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`}>{title}</h2>
                <FaqList faqs={faqs} />
              </section>
            ))}
            <p>
              Your question is not here?{" "}
              <a href={whatsappLink()}>Ask us on WhatsApp</a>.
            </p>
          </div>
        </div>
      </div>
      <CtaBand />
      <JsonLd data={faqSchema(groups.flatMap(({ faqs }) => faqs))} />
      <JsonLd data={breadcrumbSchema(["FAQs", "/faqs/"])} />
    </>
  );
}
