import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ServiceGrid } from "@/components/ServiceGrid";
import { serviceSteps, services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { serviceMessage, whatsappLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

const find = (slug: string) => services.find((item) => item.slug === slug);

export async function generateMetadata({ params }: Props) {
  const service = find((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = find((await params).slug);
  if (!service) notFound();
  const { slug, title, heading, summary, intro, includes, goodFor, faqs } =
    service;
  const message = serviceMessage(title);

  return (
    <>
      <PageHeader
        variant="dark"
        title={heading}
        intro={summary}
        current={title}
        parent={{ label: "Services", href: "/services/" }}
      >
        <div className="button-row">
          <a className="button button-white" href={whatsappLink(message)}>
            Discuss your project
          </a>
        </div>
      </PageHeader>

      <section className="section" aria-labelledby="overview-title">
        <div className="wrap split">
          <h2 id="overview-title" className="split-narrow">
            Overview
          </h2>
          <div className="split-wide lead" data-reveal>
            {intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section-pale"
        aria-labelledby="includes-title"
      >
        <div className="wrap">
          <h2 id="includes-title">What is included</h2>
          <ul className="includes">
            {includes.map((item) => (
              <li key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="who-title">
        <div className="wrap two-lists">
          <div data-reveal>
            <h2 id="who-title">Who it is for</h2>
            <ul className="ticks">
              {goodFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2>How we work</h2>
            <ol className="timeline">
              {serviceSteps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section-joined" aria-labelledby="faqs-title">
        <div className="wrap split">
          <h2 id="faqs-title" className="split-narrow">
            Common questions
          </h2>
          <div className="split-wide">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="section section-pale" aria-labelledby="other-title">
        <div className="wrap">
          <h2 id="other-title">Other services</h2>
          <ServiceGrid except={slug} />
        </div>
      </section>

      <CtaBand
        title="Have a project in mind?"
        text="Send us a short description. It can be in Urdu, Roman Urdu or English."
        action="Discuss your project"
        message={message}
        link={{ label: "All services", href: "/services/" }}
      />
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema(
          ["Services", "/services/"],
          [title, `/services/${slug}/`],
        )}
      />
    </>
  );
}
