import Image from "next/image";
import Link from "next/link";
import { courses } from "@/data/courses";
import { services } from "@/data/services";
import { googleListingUrl, navigation, site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="wrap wrap-wide footer-columns">
        <div className="footer-about">
          <Image
            src="/images/logo.webp"
            alt="Pakistan Artificial Intelligence"
            width={3342}
            height={1200}
            sizes="200px"
          />
          <p>
            Practical AI and IT courses in Narowal, with a certificate at the
            end of every course.
          </p>
        </div>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links">Quick links</h2>
          <ul>
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-courses">
          <h2 id="footer-courses">Courses</h2>
          <ul>
            {courses.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/courses/${slug}/`}>{title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services">Services</h2>
          <ul>
            {services.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/services/${slug}/`}>{title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="footer-find-us">
          <h2 id="footer-find-us">Find us</h2>
          <address>
            <p>{site.address.full}</p>
            <a href={googleListingUrl}>Google Maps</a>
            <a href={whatsappLink()}>WhatsApp</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </address>
          <SocialLinks className="social-round" />
        </section>
      </div>

      <div className="footer-bottom">
        <div className="wrap wrap-wide">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <Link href="/privacy-policy/">Privacy policy</Link>
          <Link href="/terms-and-conditions/">Terms and conditions</Link>
        </div>
      </div>
    </footer>
  );
}
