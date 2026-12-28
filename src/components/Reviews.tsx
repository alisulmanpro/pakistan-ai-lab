import { googleRating, reviews } from "@/data/reviews";
import { googleListingUrl, googleReviewUrl } from "@/data/site";
import { ReviewCarousel, Stars } from "./ReviewCarousel";

export function Reviews() {
  return (
    <section
      className="section"
      aria-labelledby="reviews-title"
      data-testid="reviews"
    >
      <div className="wrap">
        <div className="reviews-heading" data-reveal>
          <div>
            <h2 id="reviews-title">What students say on Google</h2>
            <div className="rating-summary">
              <Stars rating={googleRating.average} />
              <p>
                <strong>{googleRating.average} out of 5</strong> from{" "}
                {googleRating.count} Google reviews
              </p>
            </div>
          </div>
          <div className="button-row">
            <a className="button button-green" href={googleReviewUrl}>
              Add a review
            </a>
            <a className="button button-outline" href={googleListingUrl}>
              See us on Google
            </a>
          </div>
        </div>

        {reviews.length > 0 && <ReviewCarousel />}
      </div>
    </section>
  );
}
