import type { Faq } from "@/data/faqs";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faqs">
      {faqs.map(({ question, answer }) => (
        <details key={question} data-testid="faq">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
