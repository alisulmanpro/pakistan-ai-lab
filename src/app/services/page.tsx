import Image from "next/image";
import { CourseGoals } from "@/components/CourseGoals";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JoinSteps } from "@/components/JoinSteps";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { courses } from "@/data/courses";
import { courseFaqs } from "@/data/faqs";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, coursesSchema } from "@/lib/schema";
import { courseMessage, whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "IT Courses in Narowal: SEO, Web Development, Python and AI",
  description: `Compare the eight courses at ${site.shortName}: SEO, web development, Python, machine learning, AI automation, mobile apps and basic computer skills.`,
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        current="Services"
        title="IT courses in Narowal"
        intro="Eight practical courses. Every one teaches you to use AI, and every one ends with a certificate."
      />

      <nav className="course-index" aria-label="Courses on this page">
        <ul className="wrap">
          {courses.map(({ slug, title }) => (
            <li key={slug}>
              <a href={`#${slug}`}>{title}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap course-details">
        {courses.map((course) => (
          <article
            key={course.slug}
            id={course.slug}
            className="course-detail"
            aria-labelledby={`${course.slug}-title`}
          >
            <div className="course-detail-photo" data-reveal>
              <Image
                src={course.image.src}
                alt={course.image.alt}
                width={1200}
                height={675}
                sizes="(min-width: 1080px) 560px, 100vw"
              />
            </div>
            <div>
              <h2 id={`${course.slug}-title`}>{course.title}</h2>
              <p className="course-detail-duration">{course.duration}</p>
              <p>{course.description}</p>
              <h3>What you will learn</h3>
              <ul className="topics">
                {course.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <p>
                <strong>With AI, you will</strong> {course.withAi}.
              </p>
              <p>
                <strong>Choose this course to</strong> {course.goal}.
              </p>
              <a
                className="button button-green"
                href={whatsappLink(courseMessage(course.title))}
                aria-label={`Ask on WhatsApp about ${course.title}`}
              >
                Ask on WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>

      <CourseGoals />
      <JoinSteps />
      <section className="section" aria-labelledby="faqs-title">
        <div className="wrap split">
          <h2 id="faqs-title" className="split-narrow">
            Before you choose
          </h2>
          <div className="split-wide">
            <FaqList faqs={courseFaqs} />
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={coursesSchema} />
      <JsonLd data={breadcrumbSchema("Services", "/services/")} />
    </>
  );
}
