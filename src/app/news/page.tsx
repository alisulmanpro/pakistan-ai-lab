import { PageHeader } from "@/components/PageHeader";
import { newsPosts } from "@/data/news";
import { site, socialLinks } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: `News | ${site.name}, Narowal`,
  description:
    "New batches, course guides and updates from the lab in Narowal.",
  path: "/news/",
  index: newsPosts.length > 0,
});

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

export default function NewsPage() {
  const facebook = socialLinks.find(({ name }) => name === "Facebook")!;

  return (
    <>
      <PageHeader
        title="News from the lab"
        intro="New batches, course guides and updates."
      />
      <div className="section">
        <div className="wrap news" data-testid="news">
          {newsPosts.length === 0 ? (
            <>
              <h2>The first post is on its way</h2>
              <p className="muted">
                Until then, follow us on <a href={facebook.href}>Facebook</a> or{" "}
                <a href={whatsappLink()}>ask on WhatsApp</a> when the next batch
                starts.
              </p>
            </>
          ) : (
            newsPosts.map(({ title, date, summary, href }) => (
              <article key={title}>
                <h2>{href ? <a href={href}>{title}</a> : title}</h2>
                <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                <p>{summary}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </>
  );
}
