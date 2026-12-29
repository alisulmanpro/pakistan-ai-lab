import Image from "next/image";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { newsDate, NewsList } from "@/components/NewsList";
import { PageHeader } from "@/components/PageHeader";
import { newsPosts } from "@/data/news";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return newsPosts.map(({ slug }) => ({ slug }));
}

const find = (slug: string) => newsPosts.find((post) => post.slug === slug);

export async function generateMetadata({ params }: Props) {
  const post = find((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: `${post.title} | ${site.shortName}`,
    description: post.summary,
    path: `/news/${post.slug}/`,
  });
}

export default async function NewsArticlePage({ params }: Props) {
  const post = find((await params).slug);
  if (!post) notFound();
  const { slug, title, date, summary, image, sections } = post;

  return (
    <>
      <PageHeader title={title} intro={summary} current="News" />
      <article className="section">
        <div className="wrap prose">
          <time dateTime={date}>{newsDate.format(new Date(date))}</time>
          <Image
            className="article-photo"
            src={image.src}
            alt={image.alt}
            width={1200}
            height={675}
            sizes="(min-width: 800px) 760px, 100vw"
            priority
          />
          {sections.map(({ heading, paragraphs }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
          ))}
        </div>
      </article>
      <section className="section section-pale" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title">More guides</h2>
          <NewsList except={slug} />
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: title,
          description: summary,
          datePublished: date,
          image: `${site.url}${image.src.replace(".webp", "-1080.webp")}`,
          author: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/news/${slug}/`,
        }}
      />
      <JsonLd data={breadcrumbSchema(["News", "/news/"])} />
    </>
  );
}
