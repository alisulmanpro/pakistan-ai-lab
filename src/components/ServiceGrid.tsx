import Link from "next/link";
import { services } from "@/data/services";

export function ServiceGrid({ except }: { except?: string }) {
  return (
    <ul className="service-grid">
      {services
        .filter(({ slug }) => slug !== except)
        .map(({ slug, title, summary }) => (
          <li key={slug} data-reveal>
            <article data-glow>
              <h3>
                <Link href={`/services/${slug}/`}>{title}</Link>
              </h3>
              <p>{summary}</p>
              <span aria-hidden="true">Details →</span>
            </article>
          </li>
        ))}
    </ul>
  );
}
