import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap wrap-wide topbar-row">
        <address className="topbar-contact">
          <a href={site.phone.href}>{site.phone.display}</a>
          <a href={`mailto:${site.email}`} className="topbar-email">
            {site.email}
          </a>
        </address>
        <SocialLinks />
      </div>
    </div>
  );
}
