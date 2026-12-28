import { courses } from "@/data/courses";
import { courseFaqs, visitFaqs } from "@/data/faqs";
import { site } from "@/data/site";

export const dynamic = "force-static";

/** A plain-text summary of the site for AI assistants. See llmstxt.org. */
export function GET() {
  const courseLines = courses.map(
    ({ slug, title, duration, description, topics, withAi }) =>
      `- [${title}](${site.url}/services/#${slug}): ${duration}. ${description} Topics: ${topics.join(", ")}. With AI, you will ${withAi}.`,
  );
  const faqLines = [...courseFaqs, ...visitFaqs].map(
    ({ question, answer }) => `### ${question}\n\n${answer}`,
  );

  const text = `# ${site.name}

> A training institute in Narowal, Pakistan, registered with NAVTTC and PSDF. It teaches AI and IT courses in practical classes. Every course includes AI and ends with a certificate.

## Courses

${courseLines.join("\n")}

## Contact

- Address: ${site.address.full}
- WhatsApp and phone: ${site.phone.display}
- Email: ${site.email}
- [Contact page](${site.url}/contact/)

## Questions and answers

${faqLines.join("\n\n")}
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
