import Link from "next/link";
import { ContactPanel } from "@/components/ContactPanel";
import { CourseCard } from "@/components/CourseCard";
import { CourseGoals } from "@/components/CourseGoals";
import { FaqList } from "@/components/FaqList";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Marquee } from "@/components/Marquee";
import { Reviews } from "@/components/Reviews";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Stats } from "@/components/Stats";
import { Trainers } from "@/components/Trainers";
import { VisitLab } from "@/components/VisitLab";
import { courses } from "@/data/courses";
import { courseFaqs } from "@/data/faqs";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { coursesSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: `AI Course in Narowal | ${site.name}`,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />

      <section
        id="courses"
        className="section section-pale"
        aria-labelledby="courses-title"
      >
        <div className="wrap">
          <h2 id="courses-title">AI and IT courses you can start in Narowal</h2>
          <p className="muted intro">
            Eight courses, and every one of them teaches you to use AI. Where
            two lengths are listed, the 3-month short course covers the core
            skills and the 6-month course adds larger projects.
          </p>
          <div className="course-grid">
            {courses.map((course, index) => (
              <CourseCard
                key={course.slug}
                course={course}
                featured={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <CourseGoals />

      <section className="section section-joined" aria-labelledby="about-title">
        <div className="wrap">
          <h2 id="about-title">About Pakistan Artificial Intelligence Lab</h2>
          <p className="muted intro">
            We are a training institute in Narowal, registered with NAVTTC and
            PSDF. We teach AI, programming, web development and SEO in practical
            classes, and students practise on client work.
          </p>
          <h2 className="trainers-title">Meet your trainers</h2>
          <Trainers />
        </div>
      </section>

      <section
        className="section section-pale"
        aria-labelledby="software-title"
      >
        <div className="wrap">
          <h2 id="software-title">Software development services</h2>
          <p className="muted intro">
            We also build and fix software for businesses.{" "}
            <Link href="/services/">See all software services</Link>.
          </p>
          <ServiceGrid />
        </div>
      </section>

      <VisitLab />
      <Reviews />

      <section className="section section-pale" aria-labelledby="faqs-title">
        <div className="wrap split">
          <h2 id="faqs-title" className="split-narrow">
            Questions about our AI courses
          </h2>
          <div className="split-wide">
            <FaqList faqs={courseFaqs} />
          </div>
        </div>
      </section>

      <ContactPanel />
      <JsonLd data={coursesSchema} />
    </>
  );
}
