export type Review = {
  author: string;
  /** Day the review was posted, for example "2026-11-30". */
  date: string;
  /** Whole stars, 1 to 5. */
  rating: number;
  text: string;
};

/** Totals for every review on the listing, including ones not shown below. */
export const googleRating = {
  average: 4.8,
  count: 23,
  /** Day these numbers and reviews were copied from Google. */
  asOf: "2026-12-28",
};

/**
 * Real reviews copied word for word from the institute's Google listing,
 * newest first. Never add a review that is not on Google.
 */
export const reviews: Review[] = [
  {
    author: "Mian Semab",
    date: "2026-11-30",
    rating: 5,
    text: "Truely the best and excellent intitute in this area .I recommend all the persons who want to really learn things that helps in their future to join this great opprtunity here",
  },
  {
    author: "Ihtisham-ul-Hassan",
    date: "2026-11-14",
    rating: 5,
    text: "Ma ICS Part 2 Ka Student hon or ma na yahan pa Machine Learning ka course Join kiya or 1Month Ma ma na bohat koch Sikha or totally parctical kam karwaty han sir sulman.",
  },
  {
    author: "For Snap",
    date: "2026-11-14",
    rating: 5,
    text: "honestly Really solid place for practical AI skills; learned a lot and the environment keeps you motivated",
  },
  {
    author: "Ali Hassan",
    date: "2026-11-14",
    rating: 5,
    text: "I am currently pursuing my PhD in Chemistry, and I am deeply grateful to Sir Ali Sulman for introducing me to a great mentor and teacher like Sir Noman. He graciously invited me to carry out my research work at Pakistan AI Lab. The environment here is exceptionally clean, spacious, and deeply focused on learning, once you step inside, you naturally get immersed in your work. Without a doubt, this is the best place in Narowal for serious study and research.",
  },
  {
    author: "Kazim raza",
    date: "2026-11-14",
    rating: 5,
    text: "Mera is lab mein pehla experience hai aur Sir Noman ne mujhe bohat achi technical chizain sikhayi  hain. Main unki guidance ke liye unka bohat shukar guzar hoon Pakistan AI Lab is a great place for learning skills.",
  },
  {
    author: "Waseem Rizvi",
    date: "2026-11-14",
    rating: 5,
    text: "Pakistan Artificial Intelligence Lab aik behtareen academy hai. Yahan teachers bohat achay aur asaan andaz mein samjhate hain. Har cheez ko tafseel se sikhaya jata hai aur learning environment bhi bohat zabardast hai. Main yahan se bohat kuch naya seekh raha hoon. Agar aap bhi Artificial Intelligence seekhna chahte hain to main is academy ko zaroor recommend karunga. Waqai aik behtareen educational institute!",
  },
  {
    author: "Nasr bin Ansar",
    date: "2025-11-20",
    rating: 5,
    text: "Courses are well-structured, practical, and aligned with modern AI skills. Real-world projects, hands-on labs, and clear explanations made it valuable for us.",
  },
  {
    author: "Veer",
    date: "2025-11-20",
    rating: 5,
    text: "I recently had the opportunity to visit the Pakistan AI Lab and was thoroughly impressed by what I saw. This place is seriously operating at a high level!\n\nThe lab environment is top-notch and inspiring. It's clearly built for serious work, with a modern setup and an undeniable buzz of innovation in the air. It felt like walking into a world-class tech facility definitely a place where real AI breakthroughs can happen.\n\nWhat stood out most was the quality of the team and instructors. The knowledge level is clearly excellent, and the energy is focused and intelligent. More importantly, the behavior was exceptionally kind and professional.\n\nI observed how the instructors interacted with students and colleagues—they were patient, encouraging, and genuinely supportive. It’s rare to find such high technical excellence paired with such a welcoming and kind culture.",
  },
];
