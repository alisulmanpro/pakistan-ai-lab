import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { courseFaqs, visitFaqs } from "@/data/faqs";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: `AI Course Questions and Answers | ${site.name}`,
  description:
    "Which AI course suits a beginner, how long each course takes, certificates, registration and how to join the next batch in Narowal.",
  path: "/faqs/",
});

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        title="Questions about our AI courses"
        intro="Courses, certificates, registration and joining the next batch."
        current="FAQs"
      />
      <div className="section">
        <div className="wrap faq-groups">
          <section aria-labelledby="course-questions">
            <h2 id="course-questions">Choosing a course</h2>
            <FaqList faqs={courseFaqs} />
          </section>
          <section aria-labelledby="visit-questions">
            <h2 id="visit-questions">Joining the lab</h2>
            <FaqList faqs={visitFaqs} />
          </section>
          <p>
            Your question is not here?{" "}
            <a href={whatsappLink()}>Ask us on WhatsApp</a>.
          </p>
        </div>
      </div>
      <CtaBand />
      <JsonLd data={faqSchema([...courseFaqs, ...visitFaqs])} />
      <JsonLd data={breadcrumbSchema("FAQs", "/faqs/")} />
    </>
  );
}
