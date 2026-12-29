import type { Faq } from "./faqs";

export type CoursePage = {
  /** The page heading; it carries the main search phrase of the page. */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  /** Search phrases the text of the page is written around. */
  keywords: { primary: string; secondary: string[] };
  intro: string[];
  audience: string[];
  modules: { title: string; text: string }[];
  projects: string[];
  faqs: Faq[];
};

export const coursePages: Record<string, CoursePage> = {
  "seo-wordpress": {
    heading: "SEO Course in Narowal with WordPress",
    metaTitle: "SEO Course in Narowal with WordPress | 3 or 6 Months",
    metaDescription:
      "Learn SEO in Narowal by building your own WordPress website: keyword research, on-page SEO, content and AI search. Certificate at the end.",
    keywords: {
      primary: "SEO course",
      secondary: ["SEO course in Narowal", "WordPress course", "AI course"],
    },
    intro: [
      "This SEO course teaches you to build a WordPress website and then bring visitors to it. You work on a real site from the first weeks, so every idea is something you try yourself.",
      "Search has changed. People now get answers from Google and from AI assistants, so the course covers both.",
    ],
    audience: [
      "Students who want a skill they can use for freelancing or a job",
      "Business owners who want customers from their own website",
      "Writers and bloggers who want their work to be found",
    ],
    modules: [
      {
        title: "WordPress from the start",
        text: "Domain and hosting, installing WordPress, themes, plugins, pages, posts and menus.",
      },
      {
        title: "Keyword research",
        text: "Find what people search for, judge how hard it is to rank and give every page one main keyword.",
      },
      {
        title: "On-page SEO",
        text: "Titles, descriptions, headings, internal links, images and content that answers the question.",
      },
      {
        title: "Technical and local SEO",
        text: "Speed, mobile layout, sitemaps, indexing and a Google Business Profile for local searches.",
      },
      {
        title: "AI for SEO",
        text: "Use AI to research and plan content, check the facts yourself and write so that AI search can quote you.",
      },
    ],
    projects: [
      "Your own WordPress website",
      "A keyword plan for that site",
      "Optimised pages and blog posts",
    ],
    faqs: [
      {
        question: "Do I need coding for the SEO course?",
        answer:
          "No. WordPress lets you build a website without writing code. Comfort with a computer and the internet is enough to start.",
      },
      {
        question: "Can the course guarantee a first place on Google?",
        answer:
          "No honest course can. You learn the work that helps pages rank and how to measure whether it is working.",
      },
    ],
  },
  "ai-automation": {
    heading: "AI Automation Course in Narowal",
    metaTitle: "AI Automation Course in Narowal | AI Agents and Workflows",
    metaDescription:
      "A 3-month AI automation course in Narowal. Build AI agents and workflows that answer messages, sort data and handle office tasks.",
    keywords: {
      primary: "AI automation course",
      secondary: ["AI course in Narowal", "AI agents course", "AI course"],
    },
    intro: [
      "AI automation means connecting AI tools so that repeated work happens by itself. In this course you build those workflows yourself.",
      "You do not have to be a programmer. You do need to be curious about how daily work is done and where time is wasted.",
    ],
    audience: [
      "Office workers who repeat the same tasks every day",
      "Shop and business owners who answer many customer messages",
      "Freelancers who want to offer automation as a service",
    ],
    modules: [
      {
        title: "Working with AI tools",
        text: "Write clear instructions, check the answers and know what AI should not be trusted with.",
      },
      {
        title: "Workflow design",
        text: "Break a task into steps, decide what starts it and where a person must approve.",
      },
      {
        title: "Connecting apps",
        text: "Move information between forms, sheets, email and messaging without copying by hand.",
      },
      {
        title: "AI agents",
        text: "Build agents that read a message, decide what it needs and prepare a reply.",
      },
      {
        title: "Testing and handover",
        text: "Test with real examples, handle errors and explain the workflow to the person who will use it.",
      },
    ],
    projects: [
      "An assistant that drafts replies to customer questions",
      "A workflow that sorts incoming information into a sheet",
      "One automation for a task you choose",
    ],
    faqs: [
      {
        question: "Is AI Automation different from Machine Learning?",
        answer:
          "Yes. AI Automation uses ready AI tools to get work done. Machine Learning teaches you to train your own models.",
      },
    ],
  },
  "seo-shopify": {
    heading: "Shopify and SEO Course in Narowal",
    metaTitle: "Shopify and Ecommerce SEO Course in Narowal | 3 or 6 Months",
    metaDescription:
      "Learn to set up a Shopify store and bring buyers from Google: store setup, product pages and ecommerce SEO, taught in Narowal.",
    keywords: {
      primary: "Shopify course",
      secondary: ["ecommerce SEO", "SEO course", "Shopify course in Narowal"],
    },
    intro: [
      "An online store needs two things: a shop that is easy to buy from and buyers who can find it. This course teaches both.",
      "You set up a Shopify store step by step and then work on the product pages so that they can appear in search.",
    ],
    audience: [
      "People who want to sell their own products online",
      "Shop owners who want to reach buyers outside their street",
      "Students who want to manage stores for clients",
    ],
    modules: [
      {
        title: "Store setup",
        text: "Theme, products, collections, payments, shipping and the pages every store needs.",
      },
      {
        title: "Product pages",
        text: "Clear titles, useful descriptions, good pictures and honest information for the buyer.",
      },
      {
        title: "Ecommerce SEO",
        text: "Keywords for products and categories, internal links, speed and indexing.",
      },
      {
        title: "Orders and customers",
        text: "Handle an order from start to finish and answer buyers well.",
      },
      {
        title: "AI for stores",
        text: "Research buyers, draft product text and plan content with AI, then check it yourself.",
      },
    ],
    projects: [
      "A complete practice store",
      "Optimised product and collection pages",
      "A content plan for the store",
    ],
    faqs: [
      {
        question: "Will I earn money from the store during the course?",
        answer:
          "That cannot be promised. The course teaches you to build and improve a store. Sales depend on the product, the price and the work you put in.",
      },
    ],
  },
  "full-stack-development": {
    heading: "Web Development Course in Narowal",
    metaTitle: "Web Development Course in Narowal | Full Stack with AI",
    metaDescription:
      "A full stack web development course in Narowal: front end, back end and databases, with AI as your coding helper. 3 or 6 months.",
    keywords: {
      primary: "web development course",
      secondary: [
        "full stack development course",
        "coding classes in Narowal",
        "IT courses in Narowal",
      ],
    },
    intro: [
      "Full stack development covers the whole website: what the visitor sees, the server behind it and the database that keeps the information.",
      "AI can write code quickly, but someone has to know whether it is right. You learn the basics properly and then use AI to work faster.",
    ],
    audience: [
      "Students of computer science, IT or software engineering",
      "Beginners who are ready to practise regularly",
      "People who want to build web apps for clients",
    ],
    modules: [
      {
        title: "Front end",
        text: "HTML, CSS and JavaScript, layouts that work on phones and pages that are easy to use.",
      },
      {
        title: "Back end",
        text: "Servers, routes, forms, sign in and the rules that protect information.",
      },
      {
        title: "Databases",
        text: "Design tables, save, search, update and connect the data to the application.",
      },
      {
        title: "Putting it online",
        text: "Version control, deployment, testing and fixing problems after launch.",
      },
      {
        title: "Coding with AI",
        text: "Ask for code clearly, read it before you trust it and use AI to find errors.",
      },
    ],
    projects: [
      "A responsive website",
      "A web app with sign in and a database",
      "A project published online",
    ],
    faqs: [
      {
        question: "Do I need to know programming before web development?",
        answer:
          "No, but you should be comfortable with a computer. The course starts from the building blocks of a web page.",
      },
    ],
  },
  "machine-learning": {
    heading: "Machine Learning Course in Narowal",
    metaTitle: "Machine Learning Course in Narowal | Train AI Models",
    metaDescription:
      "A 6-month machine learning course in Narowal. Prepare data, train and test models, starting with used car prices in the first class.",
    keywords: {
      primary: "machine learning course",
      secondary: [
        "artificial intelligence course",
        "data science course",
        "AI course in Narowal",
      ],
    },
    intro: [
      "Machine learning is how computers learn patterns from data. In this course you train your own models from the first class.",
      "The first example is predicting used car prices, something everyone can understand and check.",
    ],
    audience: [
      "People who already know basic Python",
      "Students of computer science, maths or statistics",
      "Anyone who wants to work with data and AI models",
    ],
    modules: [
      {
        title: "Data preparation",
        text: "Collect data, clean it, handle missing values and look at it before trusting it.",
      },
      {
        title: "First models",
        text: "Predict numbers such as prices and sort things into groups.",
      },
      {
        title: "Model testing",
        text: "Keep test data aside, measure errors and notice when a model only memorised.",
      },
      {
        title: "Better models",
        text: "Choose features, compare methods and improve results step by step.",
      },
      {
        title: "Using your model",
        text: "Put a model behind a simple app so that other people can try it.",
      },
    ],
    projects: [
      "A used car price model",
      "A classification project on data you choose",
      "A final model that others can use",
    ],
    faqs: [
      {
        question: "Should I take Python before Machine Learning?",
        answer:
          "Yes, if you are new to code. The 2-month Python course prepares you for Machine Learning.",
      },
    ],
  },
  python: {
    heading: "Python Course in Narowal for Beginners",
    metaTitle: "Python Course in Narowal | 2 Months, Beginners Welcome",
    metaDescription:
      "A 2-month Python course in Narowal for complete beginners. Basics, files, data and small projects, with AI as your practice helper.",
    keywords: {
      primary: "Python course",
      secondary: [
        "Python course in Narowal",
        "programming course",
        "coding classes",
      ],
    },
    intro: [
      "Python is easy to read and is the main language of AI, which makes it a good first programming language.",
      "The course starts from zero. You write code in class, make mistakes and learn to fix them.",
    ],
    audience: [
      "Complete beginners",
      "School, college and university students",
      "Anyone who plans to study Machine Learning next",
    ],
    modules: [
      {
        title: "Python basics",
        text: "Variables, conditions, loops and functions.",
      },
      {
        title: "Working with collections",
        text: "Lists and dictionaries, and how to use them to solve problems.",
      },
      {
        title: "Files and data",
        text: "Read and write files and get useful answers from data.",
      },
      {
        title: "Small projects",
        text: "Put the pieces together into programs that do something useful.",
      },
      {
        title: "Learning with AI",
        text: "Use an AI helper to understand errors without letting it do your thinking.",
      },
    ],
    projects: [
      "A calculator or quiz program",
      "A tool that works with files",
      "A small project of your own",
    ],
    faqs: [
      {
        question: "Is Python hard for a beginner?",
        answer:
          "It is one of the friendlier languages to start with. What matters most is practising what you learn in class.",
      },
    ],
  },
  "mobile-app-claude": {
    heading: "Mobile App Development Course in Narowal with Claude",
    metaTitle: "Mobile App Development Course in Narowal | Build with Claude",
    metaDescription:
      "A 3-month mobile app development course in Narowal. Plan, build and test your own app with Claude as your coding partner.",
    keywords: {
      primary: "mobile app development course",
      secondary: [
        "app development course in Narowal",
        "AI course",
        "coding classes",
      ],
    },
    intro: [
      "In this course you take an app idea from a sketch to a working application on a phone.",
      "Claude, an AI assistant, is your coding partner. You learn to describe what you want, check what it writes and fix what is wrong.",
    ],
    audience: [
      "People with an app idea",
      "Students who want a project for their portfolio",
      "Developers who want to work faster with AI",
    ],
    modules: [
      {
        title: "Planning the app",
        text: "Who it is for, what it must do and which screens it needs.",
      },
      {
        title: "App screens",
        text: "Layouts, navigation and forms that are comfortable on a phone.",
      },
      {
        title: "App logic",
        text: "Saving data, sign in and talking to a server.",
      },
      {
        title: "Building with Claude",
        text: "Give clear instructions, review the changes and keep the project tidy.",
      },
      {
        title: "Testing",
        text: "Try the app on a real phone, find errors and prepare it for others.",
      },
    ],
    projects: [
      "A simple practice app",
      "Your own app with several screens and saved data",
    ],
    faqs: [
      {
        question: "Can a beginner build a mobile app with Claude?",
        answer:
          "Yes, with patience. AI writes much of the code, and the course teaches you to direct it and to check its work.",
      },
    ],
  },
  "basic-computer-ai": {
    heading: "Computer Course in Narowal with AI",
    metaTitle: "Computer Course in Narowal | Basic Computer with AI",
    metaDescription:
      "A 2-month basic computer course near you in Narowal: Windows, typing, Word, Excel, internet, email and everyday AI. Certificate included.",
    keywords: {
      primary: "computer course",
      secondary: [
        "computer course near me",
        "basic computer course",
        "computer course in Narowal",
      ],
    },
    intro: [
      "This basic computer course is for people who are new to computers or want to use them with more confidence.",
      "Along with the everyday skills, you learn to ask AI for help with letters, sheets and questions.",
    ],
    audience: [
      "School students and school leavers",
      "Job seekers who need office skills",
      "Parents, shopkeepers and anyone starting from zero",
    ],
    modules: [
      {
        title: "Windows and files",
        text: "Use the desktop, organise folders and keep your work safe.",
      },
      {
        title: "Typing",
        text: "Correct finger placement and regular speed practice.",
      },
      {
        title: "Word and Excel",
        text: "Applications, a CV, tables and simple formulas.",
      },
      {
        title: "Internet and email",
        text: "Search well, send email and stay away from common scams.",
      },
      {
        title: "Everyday AI",
        text: "Write letters, plan work and check information with AI tools.",
      },
    ],
    projects: ["Your own CV", "A formatted letter", "A simple accounts sheet"],
    faqs: [
      {
        question: "Is there an age limit for the computer course?",
        answer:
          "Message us with your age and education and we will guide you to the right course.",
      },
    ],
  },
};
