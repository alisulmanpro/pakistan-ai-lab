import Image from "next/image";
import Link from "next/link";
import { newsPosts } from "@/data/news";

export const newsDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function NewsList({ except }: { except?: string }) {
  return (
    <ul className={except ? "news-grid" : "news-grid news-featured"}>
      {newsPosts
        .filter(({ slug }) => slug !== except)
        .map(({ slug, title, date, summary, image }) => (
          <li key={slug} data-reveal>
            <article className="card news-card" data-glow>
              <div className="card-photo">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={675}
                  sizes="(min-width: 1080px) 387px, (min-width: 621px) 50vw, 100vw"
                />
              </div>
              <div className="card-body">
                <time dateTime={date}>{newsDate.format(new Date(date))}</time>
                <h3>{title}</h3>
                <p>{summary}</p>
                <Link className="button card-more" href={`/news/${slug}/`}>
                  Read more<span className="sr-only">: {title}</span>
                </Link>
              </div>
            </article>
          </li>
        ))}
    </ul>
  );
}
