import { site } from "./site";

export type Faq = { question: string; answer: string };

/** Shown on the homepage and on the FAQs page. */
export const courseFaqs: Faq[] = [
  {
    question: "Which AI course is best for a beginner?",
    answer:
      "If you are new to computers, start with the Basic Computer Course with AI. To use AI in everyday work, choose AI Automation. If you want to train AI models, begin with Python and then take Machine Learning.",
  },
  {
    question: "What is the difference between the 3-month and 6-month courses?",
    answer:
      "The 3-month short course covers the core skills. The 6-month course goes deeper and gives you more time for projects.",
  },
  {
    question: "Do all courses include AI?",
    answer:
      "Yes. Every course teaches you to use AI for that kind of work, from basic computer skills to web development and SEO.",
  },
  {
    question: "Will I get a certificate?",
    answer: "Yes. You receive a certificate at the end of every course.",
  },
  {
    question: "Is the institute registered?",
    answer: `Yes. ${site.name} is registered with NAVTTC and PSDF.`,
  },
];

/** Shown on the FAQs page only. */
export const visitFaqs: Faq[] = [
  {
    question: "How long are the courses?",
    answer:
      "Python and the Basic Computer Course with AI take 2 months. AI Automation and Mobile Application with Claude take 3 months. Machine Learning takes 6 months. SEO + WordPress, SEO + Shopify and Full Stack Development are available as a 3-month short course or a 6-month course.",
  },
  {
    question: "Who teaches the courses?",
    answer:
      "Muhammad Noman Akram, who has a Master in Data Science, and Ali Sulman, a software engineer.",
  },
  {
    question: "Where is the institute?",
    answer: `${site.address.full}.`,
  },
  {
    question: "How do I join the next batch?",
    answer:
      "Send us a message on WhatsApp with the name of the course, or visit the lab and speak to a trainer. We will tell you when the next batch starts.",
  },
  {
    question: "Do I need any experience to join?",
    answer:
      "No experience is needed for the Basic Computer Course with AI or the Python course. Both start from the beginning.",
  },
  {
    question: "Can I practise on real work?",
    answer:
      "Yes. Students practise on client work, and there is a paid internship opportunity. Ask a trainer how it works for your course.",
  },
];

export const serviceFaqs: Faq[] = [
  {
    question: "Do you only teach, or do you also build software?",
    answer:
      "Both. We teach IT courses and also build websites, mobile apps, custom software and automation, and we offer SEO.",
  },
  {
    question: "How much does a software project cost?",
    answer:
      "It depends on what has to be built. Send us a short description and we will agree the price with you before any work starts.",
  },
  {
    question: "Can you fix an app that was built with AI tools?",
    answer:
      "Yes. We look at the code, explain what is wrong and fix errors, security gaps and deployment problems.",
  },
];
