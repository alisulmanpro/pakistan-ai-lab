import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ServiceGrid } from "@/components/ServiceGrid";
import { serviceSteps, services } from "@/data/services";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: `Software Services in Narowal, Pakistan | ${site.shortName}`,
  description:
    "Website, mobile app and custom software development, SEO, AI automation and fixing of vibe coded apps. Software services from Narowal, Pakistan.",
  path: "/services/",
});

const MESSAGE = "Assalam o alaikum, I want to discuss a software project.";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        variant="dark"
        current="Services"
        title="Software development services"
        intro="Websites, mobile apps, custom software, SEO and AI automation. Tell us the problem and we will suggest the software that solves it."
      >
        <div className="button-row">
          <a className="button button-white" href={whatsappLink(MESSAGE)}>
            Discuss your project
          </a>
        </div>
      </PageHeader>

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <h2 id="services-title">What we build and fix</h2>
          <ServiceGrid />
        </div>
      </section>

      <section className="section section-pale" aria-labelledby="process-title">
        <div className="wrap split">
          <h2 id="process-title" className="split-narrow">
            How a project works
          </h2>
          <ol className="split-wide timeline">
            {serviceSteps.map(({ title, text }) => (
              <li key={title} data-reveal>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="any-title">
        <div className="wrap prose-block" data-reveal>
          <h2 id="any-title">Need something that is not listed?</h2>
          <p>
            These are the services people ask for most. If your problem needs
            any other kind of software, describe it to us and we will tell you
            honestly how we can help.
          </p>
          <p>
            Looking to learn these skills yourself?{" "}
            <Link href="/courses/">See our IT courses in Narowal</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Have a project in mind?"
        text="Send us a short description. It can be in Urdu, Roman Urdu or English."
        action="Discuss your project"
        message={MESSAGE}
        link={{ label: "Contact us", href: "/contact/" }}
      />
      {services.map((service) => (
        <JsonLd key={service.slug} data={serviceSchema(service)} />
      ))}
      <JsonLd data={breadcrumbSchema(["Services", "/services/"])} />
    </>
  );
}
