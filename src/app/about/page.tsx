import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Trainers } from "@/components/Trainers";
import { VisitLab } from "@/components/VisitLab";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: `About Us | ${site.name}, Narowal`,
  description:
    "A training institute in Narowal, registered with NAVTTC and PSDF. Meet the trainers and see the lab where we teach AI, programming, web development and SEO.",
  path: "/about/",
});

const reasons = [
  {
    title: "Hands-on training",
    text: "You learn by building your own projects in practical classes.",
  },
  {
    title: "Practice on client work",
    text: "Students practise on client work during their course.",
  },
  {
    title: "Paid internship opportunity",
    text: "Ask a trainer how the paid internship works for your course.",
  },
  {
    title: "A certificate every time",
    text: "You receive a certificate at the end of every course.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title={`About ${site.name}`}
        intro="We are a training institute in Narowal, registered with NAVTTC and PSDF. We teach AI, programming, web development and SEO in practical classes."
      />

      <section className="section" aria-labelledby="reasons-title">
        <div className="wrap split">
          <h2 id="reasons-title" className="split-narrow">
            How we teach
          </h2>
          <dl className="split-wide goals" data-reveal>
            {reasons.map(({ title, text }) => (
              <div key={title}>
                <dt className="reason">{title}</dt>
                <dd className="reason-text">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        className="section section-joined"
        aria-labelledby="trainers-title"
      >
        <div className="wrap">
          <h2 id="trainers-title">Meet your trainers</h2>
          <Trainers />
        </div>
      </section>

      <VisitLab />
      <JsonLd data={breadcrumbSchema("About", "/about/")} />
    </>
  );
}
