import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/data/courses";
import { courseMessage, whatsappLink } from "@/lib/whatsapp";

type Props = { course: Course; featured?: boolean };

export function CourseCard({ course, featured = false }: Props) {
  const { slug, title, description, duration, topics, withAi, image } = course;

  return (
    <article
      className={featured ? "card card-featured" : "card"}
      data-testid={`course-card-${slug}`}
      data-reveal
      data-glow
    >
      <div className="card-photo">
        <Image
          src={image.src}
          alt={image.alt}
          width={1200}
          height={675}
          sizes={
            featured
              ? "(min-width: 1080px) 790px, (min-width: 621px) 50vw, 100vw"
              : "(min-width: 1080px) 387px, (min-width: 621px) 50vw, 100vw"
          }
        />
      </div>
      <div className="card-body">
        <div className="card-column">
          <h3>{title}</h3>
          <p className="card-duration">{duration}</p>
          <p className="card-description">{description}</p>
        </div>
        <div className="card-column">
          <p>
            <strong>Topics:</strong> {topics.join(", ")}
          </p>
          <p>
            <strong className="card-ai">With AI, you will:</strong> {withAi}
          </p>
          <div className="card-actions">
            <Link className="button card-more" href={`/services/#${slug}`}>
              Read more<span className="sr-only"> about {title}</span>
            </Link>
            <a
              className="card-whatsapp"
              href={whatsappLink(courseMessage(title))}
              aria-label={`Ask on WhatsApp about ${title}`}
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
