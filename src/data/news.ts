export type NewsPost = {
  title: string;
  /** For example "2027-01-15". */
  date: string;
  summary: string;
  /** Optional link to a full article. */
  href?: string;
};

/**
 * Newest first. While this list is empty, the News page is kept out of the
 * sitemap and out of Google.
 */
export const newsPosts: NewsPost[] = [];
