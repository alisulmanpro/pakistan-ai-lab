import type { Faq } from "./faqs";

export type Service = {
  slug: string;
  title: string;
  heading: string;
  metaTitle: string;
  metaDescription: string;
  keywords: { primary: string; secondary: string[] };
  /** One or two sentences for the cards. */
  summary: string;
  intro: string[];
  includes: { title: string; text: string }[];
  goodFor: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    heading: "Website Development Services",
    metaTitle: "Website Development Services in Narowal, Pakistan",
    metaDescription:
      "Business websites, online stores and web apps that are fast, work on phones and are ready for search engines. Tell us what you need.",
    keywords: {
      primary: "website development services",
      secondary: [
        "web development company in Narowal",
        "website design",
        "ecommerce website development",
      ],
    },
    summary:
      "Business websites, online stores and web apps that load fast and work well on every phone.",
    intro: [
      "Your website is often the first thing a customer sees. We build websites that open quickly, are easy to use and give visitors a clear next step.",
      "From a few pages for a local business to a web application with accounts and a database, the work starts with what you want the site to do.",
    ],
    includes: [
      {
        title: "Business websites",
        text: "Pages that explain what you offer and make it easy to contact you.",
      },
      {
        title: "Online stores",
        text: "Shopify or WordPress stores with products, orders and payments.",
      },
      {
        title: "Web applications",
        text: "Booking, records, dashboards and other tools used in a browser.",
      },
      {
        title: "Redesign and speed",
        text: "A fresh design and faster pages for a website you already have.",
      },
    ],
    goodFor: [
      "Shops, schools, clinics and institutes",
      "Companies that need a professional website",
      "Founders who want a first version of a web app",
    ],
    faqs: [
      {
        question: "Will my website be ready for Google?",
        answer:
          "We build with clean titles, headings, a sitemap and fast pages. Ranking also depends on your content and competition, so no position can be promised.",
      },
      {
        question: "Can you improve my existing website?",
        answer:
          "Yes. Send us the address and tell us what is not working, and we will tell you what we can change.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    heading: "Mobile App Development Services",
    metaTitle: "Mobile App Development Services in Pakistan",
    metaDescription:
      "Android and iOS mobile apps for businesses and founders: planning, design, development and testing by our team in Narowal.",
    keywords: {
      primary: "mobile app development services",
      secondary: [
        "Android app development",
        "iOS app development",
        "app developers in Narowal",
      ],
    },
    summary: "Android and iOS apps, from the first idea to a tested release.",
    intro: [
      "A good app does a few things very well. We help you choose those things first, so that you do not pay for screens nobody opens.",
      "We then design, build and test the app and help you prepare it for your users.",
    ],
    includes: [
      {
        title: "Planning",
        text: "Users, features and screens written down before building starts.",
      },
      {
        title: "Android and iOS",
        text: "Apps for the phones your customers use.",
      },
      {
        title: "Server and data",
        text: "Accounts, database and an admin panel when the app needs them.",
      },
      {
        title: "Testing and release",
        text: "Testing on real phones and help with store publishing.",
      },
    ],
    goodFor: [
      "Businesses that take orders or bookings",
      "Schools and institutes",
      "Founders with a product idea",
    ],
    faqs: [
      {
        question: "What do you need to quote for an app?",
        answer:
          "A short description of who will use it and what they should be able to do. An example app you like also helps.",
      },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software",
    heading: "Custom Software Development Services",
    metaTitle: "Custom Software Development Services in Pakistan",
    metaDescription:
      "Software made for the way you work: management systems, billing, records, dashboards and integrations between your tools.",
    keywords: {
      primary: "custom software development",
      secondary: [
        "software house in Narowal",
        "software development services",
        "management system",
      ],
    },
    summary:
      "Management systems, billing, records and dashboards made for the way you work.",
    intro: [
      "When registers and spreadsheets can no longer keep up, software made for your own process saves time and mistakes.",
      "We study how the work is done today and build around it, one useful part at a time.",
    ],
    includes: [
      {
        title: "Management systems",
        text: "Students, patients, stock, staff or customers in one place.",
      },
      {
        title: "Billing and reports",
        text: "Invoices, payments and reports you can read quickly.",
      },
      {
        title: "Integrations",
        text: "Connect the tools you already use so data is entered once.",
      },
      {
        title: "Support and changes",
        text: "Fixes and new features as your work changes.",
      },
    ],
    goodFor: [
      "Schools, academies and clinics",
      "Traders, wholesalers and workshops",
      "Offices with repeated manual records",
    ],
    faqs: [
      {
        question: "Can the software be built in parts?",
        answer:
          "Yes. Starting with the part that hurts most lets you use it early and decide what comes next.",
      },
    ],
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    heading: "SEO Services",
    metaTitle: "SEO Services in Narowal, Pakistan | Local SEO and Content",
    metaDescription:
      "SEO services for local businesses and online stores: keyword research, on-page and technical SEO, content and Google Business Profile.",
    keywords: {
      primary: "SEO services",
      secondary: [
        "local SEO",
        "SEO services in Narowal",
        "ecommerce SEO services",
      ],
    },
    summary:
      "Keyword research, technical fixes, content and local SEO so that customers can find you.",
    intro: [
      "SEO is the work that helps people find you when they search for what you sell.",
      "We begin by checking what your website and Google listing show today, then fix what holds them back.",
    ],
    includes: [
      {
        title: "Keyword research",
        text: "The words your customers use, matched to the right pages.",
      },
      {
        title: "On-page and technical SEO",
        text: "Titles, content, internal links, speed, indexing and structured data.",
      },
      {
        title: "Local SEO",
        text: "Google Business Profile, map listing and reviews from real customers.",
      },
      {
        title: "AI search",
        text: "Clear, factual content that AI assistants can read and quote.",
      },
    ],
    goodFor: [
      "Local businesses that want calls and visits",
      "Online stores",
      "Websites that get little traffic",
    ],
    faqs: [
      {
        question: "How soon will SEO show results?",
        answer:
          "SEO usually takes months, not days, and no one can promise a position. We agree what to measure before starting.",
      },
    ],
  },
  {
    slug: "vibe-code-fixing",
    title: "Vibe Coded App Fixing",
    heading: "Vibe Coded App and Website Error Fixing",
    metaTitle: "Fix Vibe Coded Apps: AI Generated Code Errors Fixed",
    metaDescription:
      "Built an app or website with AI tools and now it breaks? We find and fix errors, security gaps, slow pages and deployment problems.",
    keywords: {
      primary: "fix vibe coded app",
      secondary: [
        "vibe coding errors",
        "fix AI generated code",
        "bug fixing services",
      ],
    },
    summary:
      "Made your app with AI and now it breaks? We fix the errors and make it safe to launch.",
    intro: [
      "AI tools can produce a working demo in a day. Real users then find the parts that were never checked: sign in that fails, data that is exposed, a build that will not deploy.",
      "Send us your project and describe the problem. We read the code, explain what is wrong in plain words and fix it.",
    ],
    includes: [
      {
        title: "Errors and crashes",
        text: "Broken features, build errors and problems that appear only online.",
      },
      {
        title: "Security check",
        text: "Exposed keys, open databases and weak sign in.",
      },
      {
        title: "Speed and cleanup",
        text: "Slow pages, repeated code and structure that makes changes risky.",
      },
      {
        title: "Deployment",
        text: "Domain, hosting, environment settings and a launch that stays up.",
      },
    ],
    goodFor: [
      "Founders who built a first version with AI",
      "Freelancers stuck before a client handover",
      "Businesses with an app that stopped working",
    ],
    faqs: [
      {
        question: "Will you rebuild my whole project?",
        answer:
          "Only if fixing it would cost more than rebuilding, and we will tell you why before doing anything.",
      },
      {
        question: "Is my code kept private?",
        answer:
          "Share only what we need, remove passwords and keys first, and tell us if you need a written agreement.",
      },
    ],
  },
  {
    slug: "ai-automation-services",
    title: "AI Automation Services",
    heading: "AI Automation and Chatbot Services",
    metaTitle: "AI Automation Services in Pakistan | Agents and Chatbots",
    metaDescription:
      "AI chatbots, agents and automated workflows that answer common questions, move data between tools and save office time.",
    keywords: {
      primary: "AI automation services",
      secondary: [
        "AI chatbot development",
        "AI agents for business",
        "workflow automation",
      ],
    },
    summary:
      "Chatbots, AI agents and workflows that take repeated work off your team.",
    intro: [
      "If your team answers the same questions or copies the same data every day, part of that work can run by itself.",
      "We start with one task, keep a person in control of the important decisions and measure the time saved.",
    ],
    includes: [
      {
        title: "Customer chatbots",
        text: "Replies to common questions on your website or messaging apps.",
      },
      {
        title: "AI agents",
        text: "Assistants that sort requests and prepare the next step.",
      },
      {
        title: "Workflow automation",
        text: "Forms, sheets, email and software connected together.",
      },
      {
        title: "Training your team",
        text: "Your people learn to use and check what we build.",
      },
    ],
    goodFor: [
      "Businesses with many customer messages",
      "Offices with repeated data entry",
      "Teams that want to start using AI safely",
    ],
    faqs: [
      {
        question: "Will AI make mistakes with my customers?",
        answer:
          "It can. That is why we test with your real questions, limit what it may answer and pass hard cases to a person.",
      },
    ],
  },
];

export const serviceSteps = [
  {
    title: "Tell us the problem",
    text: "Send a message or visit. Plain words are enough.",
  },
  {
    title: "Agree the plan",
    text: "We write down what will be built, the price and the time before we start.",
  },
  {
    title: "See it early",
    text: "You see working parts while there is still time to change them.",
  },
  {
    title: "Launch and support",
    text: "We test, put it live and fix what turns up.",
  },
];
