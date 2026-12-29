import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JoinSteps } from "@/components/JoinSteps";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { courseGoals, courses } from "@/data/courses";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, coursesSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "IT Courses in Narowal: AI, SEO, Web, Python and Computer",
  description:
    "Compare eight IT courses in Narowal: AI automation, SEO, web and mobile app development, Python, machine learning and a basic computer course.",
  path: "/courses/",
});

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        variant="pale"
        current="Courses"
        title="IT courses in Narowal"
        intro="Eight practical courses, from a basic computer course to machine learning. Every one teaches you to use AI and ends with a certificate."
      />

      <section className="section" aria-labelledby="all-title">
        <div className="wrap">
          <h2 id="all-title">All AI and computer courses</h2>
          <ul className="course-rows">
            {courses.map(({ slug, title, duration, description, image }) => (
              <li key={slug} data-reveal>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={675}
                  sizes="(min-width: 800px) 240px, 100vw"
                />
                <div>
                  <h3>
                    <Link href={`/courses/${slug}/`}>{title}</Link>
                  </h3>
                  <p>{description}</p>
                </div>
                <p className="course-rows-duration">{duration}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="goal-title">
        <div className="wrap">
          <h2 id="goal-title">Choose a course by your goal</h2>
          <ul className="goal-tiles">
            {courseGoals.map(({ goal, course }) => (
              <li key={goal} data-reveal>
                <span>I want to</span>
                <strong>{goal}</strong>
                <p>{course}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JoinSteps />
      <CtaBand link={{ label: "Read the questions", href: "/faqs/" }} />
      <JsonLd data={coursesSchema} />
      <JsonLd data={breadcrumbSchema(["Courses", "/courses/"])} />
    </>
  );
}
