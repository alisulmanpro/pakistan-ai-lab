export type NewsPost = {
  /** Address of the article: /news/<slug>/ */
  slug: string;
  title: string;
  /** For example "2027-01-15". */
  date: string;
  summary: string;
  image: { src: string; alt: string };
  sections: { heading: string; paragraphs: string[] }[];
};

/** Newest first. Course guides and announcements both go here. */
export const newsPosts: NewsPost[] = [
  {
    slug: "which-ai-course-for-beginners",
    title: "Which course should a beginner start with?",
    date: "2026-12-29",
    summary:
      "New to computers, or new to code? Here is how to pick your first course at the lab.",
    image: {
      src: "/images/basic-computer-ai.webp",
      alt: "Student using a computer in the basic computer course with AI",
    },
    sections: [
      {
        heading: "If you are new to computers",
        paragraphs: [
          "Take the Basic Computer Course with AI. In two months you learn Windows, typing, Word and Excel, internet and email, and you use AI from the start to write letters, make sheets and find answers.",
        ],
      },
      {
        heading: "If you use a computer but have never written code",
        paragraphs: [
          "Python is a good first step. It is a two-month course for complete beginners, and Python is the main language of AI.",
          "If you want to save time at work without becoming a programmer, look at AI Automation instead. It takes three months.",
        ],
      },
      {
        heading: "Still not sure?",
        paragraphs: [
          "Visit the lab in Amin Colony, Narowal, or message us on WhatsApp. A trainer can suggest a course that fits your education and your goal.",
        ],
      },
    ],
  },
  {
    slug: "python-to-machine-learning",
    title: "From Python to Machine Learning: the path to AI models",
    date: "2026-12-29",
    summary:
      "If you want to train your own AI models, these two courses fit together.",
    image: {
      src: "/images/machine-learning.webp",
      alt: "Two students working together in the machine learning course",
    },
    sections: [
      {
        heading: "Step one: Python",
        paragraphs: [
          "The Python course takes two months. You learn the basics of the language, how to work with files and data, and you build small projects.",
        ],
      },
      {
        heading: "Step two: Machine Learning",
        paragraphs: [
          "The Machine Learning course takes six months. You train models from the first class, starting with used car prices, and learn to prepare data, train a model and test it.",
        ],
      },
      {
        heading: "What you finish with",
        paragraphs: [
          "Projects you built yourself, and a certificate at the end of each course.",
        ],
      },
    ],
  },
  {
    slug: "seo-wordpress-or-shopify",
    title: "SEO with WordPress or with Shopify?",
    date: "2026-12-29",
    summary:
      "Both teach you to bring visitors from Google. The difference is what you build.",
    image: {
      src: "/images/seo-wordpress.webp",
      alt: "Student working on a laptop in the SEO and WordPress course",
    },
    sections: [
      {
        heading: "Choose SEO + WordPress for websites",
        paragraphs: [
          "You build a WordPress website, research keywords and do on-page SEO. It suits company websites, blogs and service businesses.",
        ],
      },
      {
        heading: "Choose SEO + Shopify for online stores",
        paragraphs: [
          "You set up a store on Shopify, write product pages and work on ecommerce SEO so that buyers can find the products.",
        ],
      },
      {
        heading: "Both use AI",
        paragraphs: [
          "In both courses you use AI to research and write faster. Each is available as a 3-month short course or a 6-month course.",
        ],
      },
    ],
  },
];
