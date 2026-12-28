export type Course = {
  /** Used in links, for example /services/#python */
  slug: string;
  title: string;
  description: string;
  duration: string;
  /** ISO 8601 length of each option, read by search engines. */
  durationsIso: string[];
  topics: string[];
  /** Completes the sentence "With AI, you will…" */
  withAi: string;
  /** Completes the sentence "Choose this course to…" */
  goal: string;
  image: { src: string; alt: string };
};

const SHORT_OR_LONG = "3-month short course or 6-month course";

/** The first course is the best seller and gets the wide green card. */
export const courses: Course[] = [
  {
    slug: "seo-wordpress",
    title: "SEO + WordPress",
    description:
      "Build a WordPress website, then bring visitors to it. This SEO course covers Google and the new AI search results.",
    duration: SHORT_OR_LONG,
    durationsIso: ["P3M", "P6M"],
    topics: ["WordPress sites", "keyword research", "on-page SEO"],
    withAi: "find keywords, plan content and get found in AI search",
    goal: "bring customers to a website from Google",
    image: {
      src: "/images/seo-wordpress.webp",
      alt: "Student working on a laptop in the SEO and WordPress course",
    },
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    description:
      "Our AI automation course shows you how to connect AI tools into workflows that answer messages, sort data and handle daily office tasks.",
    duration: "3 months",
    durationsIso: ["P3M"],
    topics: ["AI agents", "workflow design", "business automation"],
    withAi: "build AI agents that do real office work",
    goal: "save time at work or automate a business",
    image: {
      src: "/images/ai-automation.webp",
      alt: "Student building an AI workflow on a large screen in the AI automation course",
    },
  },
  {
    slug: "seo-shopify",
    title: "SEO + Shopify",
    description:
      "Set up an online store on Shopify and help buyers find it on Google.",
    duration: SHORT_OR_LONG,
    durationsIso: ["P3M", "P6M"],
    topics: ["Store setup", "product pages", "ecommerce SEO"],
    withAi: "write product pages and research buyers",
    goal: "open an online store and bring buyers from Google",
    image: {
      src: "/images/seo-shopify.webp",
      alt: "Student holding a laptop in the SEO and Shopify course",
    },
  },
  {
    slug: "full-stack-development",
    title: "Full Stack Development",
    description:
      "A complete web development course: the pages people see, the server and the database.",
    duration: SHORT_OR_LONG,
    durationsIso: ["P3M", "P6M"],
    topics: ["Front end", "back end", "databases"],
    withAi: "write, explain and fix code faster",
    goal: "build websites and web apps",
    image: {
      src: "/images/full-stack.webp",
      alt: "Student coding on two screens in the full stack web development course",
    },
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    description:
      "A machine learning course where you train models from the first class, starting with used car prices.",
    duration: "6 months",
    durationsIso: ["P6M"],
    topics: ["Data preparation", "model training", "model testing"],
    withAi: "train and test your own AI models",
    goal: "train AI models and work with data. If you are new to code, take Python first",
    image: {
      src: "/images/machine-learning.webp",
      alt: "Two students working together in the machine learning course",
    },
  },
  {
    slug: "python",
    title: "Python",
    description:
      "A Python course for complete beginners. Learn the main language of AI step by step.",
    duration: "2 months",
    durationsIso: ["P2M"],
    topics: ["Python basics", "files and data", "small projects"],
    withAi: "understand errors and practise with an AI helper",
    goal: "start programming and get ready for Machine Learning",
    image: {
      src: "/images/python.webp",
      alt: "Student writing code in the Python course",
    },
  },
  {
    slug: "mobile-app-claude",
    title: "Mobile Application with Claude",
    description:
      "Plan, build and test a mobile app with Claude as your coding partner.",
    duration: "3 months",
    durationsIso: ["P3M"],
    topics: ["App screens", "app logic", "testing"],
    withAi: "build the whole app with Claude",
    goal: "make your own mobile app",
    image: {
      src: "/images/mobile-app-claude.webp",
      alt: "Student testing an app on a phone in the mobile application course",
    },
  },
  {
    slug: "basic-computer-ai",
    title: "Basic Computer Course with AI",
    description:
      "A computer course for complete beginners. Learn everyday computer work and use AI from the start.",
    duration: "2 months",
    durationsIso: ["P2M"],
    topics: ["Windows", "typing", "Word and Excel", "internet and email"],
    withAi: "write letters, make sheets and find answers",
    goal: "use a computer with confidence",
    image: {
      src: "/images/basic-computer-ai.webp",
      alt: "Student using a computer in the basic computer course with AI",
    },
  },
];

export const courseGoals = [
  {
    goal: "Use a computer with confidence",
    course: "Basic Computer Course with AI",
  },
  { goal: "Save time at work or automate a business", course: "AI Automation" },
  {
    goal: "Train AI models and work with data",
    course: "Python, then Machine Learning",
  },
  {
    goal: "Make your own mobile app",
    course: "Mobile Application with Claude",
  },
  { goal: "Build websites and web apps", course: "Full Stack Development" },
  {
    goal: "Bring customers from Google",
    course: "SEO + WordPress or SEO + Shopify",
  },
];
