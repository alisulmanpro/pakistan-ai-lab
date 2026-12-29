import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { labPhotos } from "@/data/lab-photos";
import { site } from "@/data/site";
import { trainers } from "@/data/trainers";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: `About Us | AI Institute and Software House in Narowal`,
  description:
    "Pakistan Artificial Intelligence Lab is a training institute in Narowal, registered with NAVTTC and PSDF, teaching AI and IT and building software.",
  path: "/about/",
});

const values = [
  {
    title: "Hands-on training",
    text: "You learn by building your own projects in practical classes, not by copying notes.",
  },
  {
    title: "AI in every course",
    text: "AI is part of everyday work now, so each course teaches you to use it for that field.",
  },
  {
    title: "Practice on client work",
    text: "Students practise on client work, which shows how real requirements differ from exercises.",
  },
  {
    title: "Paid internship opportunity",
    text: "Ask a trainer how the paid internship works for your course.",
  },
  {
    title: "Certificate with every course",
    text: "You receive a certificate at the end of every course.",
  },
  {
    title: "Registered",
    text: "The institute is registered with NAVTTC and PSDF.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title={`About ${site.name}`}
        current="About"
        intro="An AI institute in Narowal that teaches practical computer skills and builds software."
      />

      <section className="section" aria-labelledby="story-title">
        <div className="wrap media-split">
          <div className="prose-block" data-reveal>
            <h2 id="story-title">Why the lab exists</h2>
            <p>
              Students in Narowal should not have to leave the city to learn
              modern computer skills. We bring artificial intelligence,
              programming, web development and SEO into practical classes close
              to home.
            </p>
            <p>
              The work has two sides. We{" "}
              <Link href="/courses/">teach IT courses</Link>, and we take on{" "}
              <Link href="/services/">software projects</Link> such as websites,
              mobile apps and automation.
            </p>
          </div>
          <div className="photo-mosaic">
            {labPhotos.map((photo) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={1280}
                height={960}
                sizes="(min-width: 900px) 360px, 50vw"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="values-title">
        <div className="wrap">
          <h2 id="values-title">What you can expect</h2>
          <ul className="bento">
            {values.map(({ title, text }) => (
              <li key={title} data-reveal>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="trainers-title">
        <div className="wrap">
          <h2 id="trainers-title">Meet your trainers</h2>
          <ul className="profiles">
            {trainers.map(({ name, role, image }) => (
              <li key={name} data-reveal>
                <Image
                  src={image}
                  alt={`${name}, ${role} and trainer at ${site.name}`}
                  width={480}
                  height={480}
                  sizes="240px"
                />
                <h3>{name}</h3>
                <p>{role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-pale" aria-labelledby="visit-title">
        <div className="wrap prose-block" data-reveal>
          <h2 id="visit-title">Visit us in Narowal</h2>
          <p>{site.address.full}.</p>
          <p>
            Come and see the classroom, meet a trainer and ask your questions
            before you join. <Link href="/contact/">Find the map</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbSchema(["About", "/about/"])} />
    </>
  );
}
