import { CtaBand } from "@/components/CtaBand";
import { JoinSteps } from "@/components/JoinSteps";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Reviews } from "@/components/Reviews";
import { Stats } from "@/components/Stats";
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
        current="About"
        intro="We are a training institute in Narowal, registered with NAVTTC and PSDF. We teach AI, programming, web development and SEO in practical classes."
      />

      <Stats />

      <section className="section" aria-labelledby="mission-title">
        <div className="wrap split">
          <h2 id="mission-title" className="split-narrow">
            Why the lab exists
          </h2>
          <div className="split-wide lead" data-reveal>
            <p>
              Students in Narowal should not have to leave the city to learn
              modern computer skills. We bring AI, programming, web development
              and SEO into practical classes close to home.
            </p>
            <p>
              Every course includes AI, because it is now part of everyday work
              in each of these fields.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section section-joined"
        aria-labelledby="reasons-title"
      >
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

      <JoinSteps />
      <VisitLab />
      <Reviews />
      <CtaBand />
      <JsonLd data={breadcrumbSchema("About", "/about/")} />
    </>
  );
}
