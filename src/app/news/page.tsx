import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { NewsList } from "@/components/NewsList";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: `News and Course Guides | ${site.name}, Narowal`,
  description:
    "Course guides and updates from the lab in Narowal: choosing a first course, the path to machine learning, and SEO with WordPress or Shopify.",
  path: "/news/",
});

export default function NewsPage() {
  return (
    <>
      <PageHeader
        title="News from the lab"
        intro="Course guides and updates to help you choose."
        current="News"
      />
      <section className="section" aria-labelledby="latest-title">
        <div className="wrap" data-testid="news">
          <h2 id="latest-title">Latest guides</h2>
          <NewsList />
        </div>
      </section>
      <CtaBand />
      <JsonLd data={breadcrumbSchema(["News", "/news/"])} />
    </>
  );
}
