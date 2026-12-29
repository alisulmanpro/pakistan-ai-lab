import Link from "next/link";
import { whatsappLink } from "@/lib/whatsapp";

type Props = {
  title?: string;
  text?: string;
  action?: string;
  message?: string;
  link?: { label: string; href: string };
};

/** Closing invitation at the foot of the inner pages. */
export function CtaBand({
  title = "Ready to start your course in Narowal?",
  text = "Send us a message with the course you like. We will tell you when the next batch starts.",
  action = "Ask about the next batch",
  message = "Assalam o alaikum, when does the next batch start?",
  link = { label: "Compare the courses", href: "/courses/" },
}: Props) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap" data-reveal>
        <h2 id="cta-title">{title}</h2>
        <p>{text}</p>
        <div className="button-row">
          <a className="button button-white" href={whatsappLink(message)}>
            {action}
          </a>
          <Link className="button button-outline-white" href={link.href}>
            {link.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
