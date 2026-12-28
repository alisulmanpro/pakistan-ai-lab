import { courses } from "@/data/courses";
import type { Faq } from "@/data/faqs";
import { googleListingUrl, site, socialLinks } from "@/data/site";

const ORGANIZATION_ID = `${site.url}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": ORGANIZATION_ID,
  name: site.name,
  alternateName: ["Pakistan AI Lab", "Pak AI Lab"],
  description: site.description,
  url: `${site.url}/`,
  logo: `${site.url}/images/logo-640.webp`,
  image: `${site.url}/og-image.jpg`,
  telephone: "+923069691905",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  areaServed: { "@type": "City", name: site.address.city },
  hasMap: googleListingUrl,
  // LinkedIn is a trainer's own profile, so it does not describe the institute.
  sameAs: socialLinks
    .filter(({ name }) => name !== "LinkedIn")
    .map(({ href }) => href),
};

export const coursesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "AI and IT courses in Narowal",
  itemListElement: courses.map((course, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Course",
      "@id": `${site.url}/services/#${course.slug}`,
      url: `${site.url}/services/#${course.slug}`,
      name: course.title,
      description: course.description,
      image: `${site.url}${course.image.src.replace(".webp", "-1080.webp")}`,
      teaches: course.topics,
      provider: {
        "@type": "EducationalOrganization",
        "@id": ORGANIZATION_ID,
        name: site.name,
        url: `${site.url}/`,
      },
      hasCourseInstance: course.durationsIso.map((duration) => ({
        "@type": "CourseInstance",
        courseMode: "onsite",
        duration,
        location: {
          "@type": "Place",
          name: site.name,
          address: site.address.full,
        },
      })),
    },
  })),
};

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function breadcrumbSchema(label: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: `${site.url}${path}`,
      },
    ],
  };
}
