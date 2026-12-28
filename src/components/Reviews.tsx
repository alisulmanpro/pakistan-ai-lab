import { reviews } from "@/data/reviews";
import { googleListingUrl } from "@/data/site";

const STARS = [1, 2, 3, 4, 5];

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
            {reviews.length === 0 && (
              <p className="muted">
                Our students leave their reviews on our Google page. Read them
                there, or add your own.
              </p>
            )}
          </div>
          <a className="button button-outline" href={googleListingUrl}>
            See us on Google
          </a>
        </div>

        {reviews.length > 0 && (
          <ul className="reviews">
            {reviews.map(({ author, rating, text }) => (
              <li key={author} data-reveal>
                <figure className="review">
                  <div
                    className="stars"
                    role="img"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {STARS.map((star) => (
                      <svg
                        key={star}
                        width="22"
                        height="22"
                        viewBox="0 0 22 22"
                        data-filled={star <= rating}
                      >
                        <path d="M11 2l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L11 16l-5.6 3 1.2-6.2L2 8.5l6.3-.8z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote>{text}</blockquote>
                  <figcaption>
                    <strong>{author}</strong>
                    <span>Google review</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
