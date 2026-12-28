export type Review = {
  author: string;
  /** Whole stars, 1 to 5. */
  rating: number;
  text: string;
};

/**
 * Real reviews copied word for word from the institute's Google listing.
 * Never add a review that is not on Google. While this list is empty, the
 * homepage links to the listing instead of showing cards.
 */
export const reviews: Review[] = [];
