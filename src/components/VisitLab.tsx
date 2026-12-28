import { googleListingUrl } from "@/data/site";
import { Carousel } from "./Carousel";

export function VisitLab() {
  return (
    <section className="section section-pale" aria-labelledby="visit-title">
      <div className="wrap visit">
        <Carousel />
        <div className="visit-text" data-reveal>
          <h2 id="visit-title">A computer course near you in Narowal</h2>
          <p>
            If you are searching for a computer course near you, visit the lab
            before you decide. We are in Amin Colony, near Ranger Public School
            and next to Allied Bank on Old Kachehri Road.
          </p>
          <p>
            See the classroom, meet a trainer and ask which course fits your
            education.
          </p>
          <a className="button button-green" href={googleListingUrl}>
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
