export const site = {
  name: "Pakistan Artificial Intelligence Lab",
  shortName: "Pakistan AI Lab",
  url: "https://www.pakailab.pk",
  description:
    "Join a practical AI course in Narowal. Learn AI automation, Python, machine learning, web development and SEO, with a certificate at the end.",
  phone: { display: "+92 306 9691905", href: "tel:+923069691905" },
  email: "info@pakailab.pk",
  address: {
    full: "Amin Colony, near Ranger Public School, next to Allied Bank, Old Kachehri Road, Narowal",
    street:
      "Amin Colony, near Ranger Public School, next to Allied Bank, Old Kachehri Road",
    city: "Narowal",
    region: "Punjab",
    country: "PK",
  },
  googleAnalyticsId: "G-JR84VW7E4F",
} as const;

/** The institute's own listing on Google Maps. */
export const googleListingUrl =
  "https://maps.google.com/?cid=5568318742962727794";

/** Opens Google's "write a review" box for the institute. */
export const googleReviewUrl = "https://g.page/r/CXJrcf5kpEZNEAI/review";

export const googleMapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.1785627355307!2d74.8644166751637!3d32.09434977395631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919536df6f07f4b%3A0x4d46a464fe716b72!2sPakistan%20Artificial%20Intelligence%20Lab!5e1!3m2!1sen!2s!4v1779714054015!5m2!1sen!2s";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Courses", href: "/courses/" },
  { label: "Services", href: "/services/" },
  { label: "News", href: "/news/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61581997796466",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/pakistan_ai_lab/",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-noman-akram-39b248167/",
  },
] as const;

export const sellingPoints = [
  "Best AI institute in Narowal",
  "Hands-on training",
  "Certified professional trainers",
  "Practice on client work",
  "Paid internship opportunity",
  "Certificate with every course",
  "Registered with NAVTTC and PSDF",
] as const;
