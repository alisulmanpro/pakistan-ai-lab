import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";
import { services } from "@/data/services";
import { newsPosts } from "@/data/news";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/courses/",
    ...courses.map(({ slug }) => `/courses/${slug}/`),
    "/services/",
    ...services.map(({ slug }) => `/services/${slug}/`),
    "/about/",
    "/faqs/",
    "/contact/",
    "/news/",
    ...newsPosts.map(({ slug }) => `/news/${slug}/`),
    "/privacy-policy/",
    "/terms-and-conditions/",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
