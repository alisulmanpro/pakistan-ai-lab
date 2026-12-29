import { courses, type Course } from "@/data/courses";
import type { Service } from "@/data/services";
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

function courseItem(course: Course) {
  return {
    "@type": "Course",
    "@id": `${site.url}/courses/${course.slug}/`,
    url: `${site.url}/courses/${course.slug}/`,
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
  };
}

export const coursesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "AI and IT courses in Narowal",
  itemListElement: courses.map((course, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: courseItem(course),
  })),
};

export function courseSchema(course: Course) {
  return { "@context": "https://schema.org", ...courseItem(course) };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.heading,
    serviceType: service.title,
    description: service.metaDescription,
    url: `${site.url}/services/${service.slug}/`,
    areaServed: { "@type": "Country", name: "Pakistan" },
    provider: {
      "@type": "EducationalOrganization",
      "@id": ORGANIZATION_ID,
      name: site.name,
      url: `${site.url}/`,
    },
  };
}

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

/** Home is added in front of the given steps. */
export function breadcrumbSchema(...trail: [label: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...trail].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${site.url}${path}`,
    })),
  };
}
