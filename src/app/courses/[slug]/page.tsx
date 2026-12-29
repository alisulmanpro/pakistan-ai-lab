import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { coursePages } from "@/data/course-pages";
import { courses } from "@/data/courses";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, courseSchema, faqSchema } from "@/lib/schema";
import { courseMessage, whatsappLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = coursePages[slug];
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/courses/${slug}/`,
  });
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  const page = coursePages[slug];
  if (!course || !page) notFound();
  const { title, duration, description, image, withAi, goal } = course;
  const path = `/courses/${slug}/`;
  const message = courseMessage(title);

  return (
    <>
      <PageHeader
        title={page.heading}
        intro={description}
        current={title}
        parent={{ label: "Courses", href: "/courses/" }}
      >
        <div className="button-row">
          <a className="button button-white" href={whatsappLink(message)}>
            Ask on WhatsApp
          </a>
          <a className="button button-outline-white" href="#outline">
            See the course outline
          </a>
        </div>
      </PageHeader>

      <div className="wrap">
        <dl className="facts">
          <div>
            <dt>Duration</dt>
            <dd>{duration}</dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>Our lab in Amin Colony, Narowal</dd>
          </div>
          <div>
            <dt>You receive</dt>
            <dd>A certificate</dd>
          </div>
          <div>
            <dt>AI included</dt>
            <dd>Yes, throughout</dd>
          </div>
        </dl>
      </div>

      <section className="section" aria-labelledby="about-title">
        <div className="wrap media-split">
          <div className="prose-block" data-reveal>
            <h2 id="about-title">About the {title} course</h2>
            {page.intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p>
              <strong>With AI, you will</strong> {withAi}.
            </p>
            <p>
              <strong>Choose this course to</strong> {goal}.
            </p>
          </div>
          <Image
            className="rounded-photo"
            src={image.src}
            alt={image.alt}
            width={1200}
            height={675}
            sizes="(min-width: 900px) 520px, 100vw"
            priority
          />
        </div>
      </section>

      <section
        id="outline"
        className="section section-pale"
        aria-labelledby="outline-title"
      >
        <div className="wrap split">
          <h2 id="outline-title" className="split-narrow">
            Course outline
          </h2>
          <ol className="split-wide outline">
            {page.modules.map((module) => (
              <li key={module.title} data-reveal>
                <h3>{module.title}</h3>
                <p>{module.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="who-title">
        <div className="wrap two-lists">
          <div data-reveal>
            <h2 id="who-title">Who this course is for</h2>
            <ul className="ticks">
              {page.audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2>What you will build</h2>
            <ul className="ticks">
              {page.projects.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-joined" aria-labelledby="faqs-title">
        <div className="wrap split">
          <h2 id="faqs-title" className="split-narrow">
            Questions about this course
          </h2>
          <div className="split-wide">
            <FaqList faqs={page.faqs} />
          </div>
        </div>
      </section>

      <nav className="more-links" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title">Other courses in Narowal</h2>
          <ul>
            {courses
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link href={`/courses/${item.slug}/`}>{item.title}</Link>
                </li>
              ))}
          </ul>
        </div>
      </nav>

      <CtaBand message={message} />
      <JsonLd data={courseSchema(course)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd
        data={breadcrumbSchema(["Courses", "/courses/"], [title, path])}
      />
    </>
  );
}
