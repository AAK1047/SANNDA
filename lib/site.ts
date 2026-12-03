/**
 * ─────────────────────────────────────────────────────────────
 *  SANNDA STUDIO: SITE CONTENT
 *  Edit this one file to update text, contacts, services and team.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Sannda Studio",
  url: "https://www.sanndastudio.com", // ← your final domain
  tagline: "Turning ideas into visual experiences",
  description:
    "Sannda Studio is a digital studio in Kerala, India. We build websites and apps, edit videos and grow brands with Meta ads, social media management and SEO, all under one roof.",
  location: "Kerala, India",
  established: 2026,

  contact: {
    // WhatsApp number in international format, digits only (e.g. "919876543210").
    // Leave empty until you have it: the WhatsApp buttons will fall back to email.
    whatsapp: "",
    whatsappMessage: "Hi Sannda Studio! I'd like to talk about a project.",
    email: "hello@sanndastudio.com",
    instagram: "sanndastudio",
  },
};

export const services = [
  {
    no: "01",
    title: "Websites",
    blurb: "Fast, SEO-ready sites that look sharp on every screen.",
    items: [
      "Business websites",
      "E-commerce stores",
      "Landing pages & portfolios",
      "Full-stack web apps & dashboards",
    ],
  },
  {
    no: "02",
    title: "Apps",
    blurb: "Smooth iOS and Android apps built for real users.",
    items: [
      "Cross-platform builds",
      "Booking & delivery systems",
      "UI / UX design",
      "APIs & backends",
    ],
  },
  {
    no: "03",
    title: "Video Editing",
    blurb: "Retention-first edits that tell your story.",
    items: [
      "Reels & YouTube Shorts",
      "Long-form & brand films",
      "Motion graphics",
      "Color grading",
    ],
  },
  {
    no: "04",
    title: "Digital Marketing",
    blurb: "Targeted campaigns that scale your reach.",
    items: [
      "Meta & Google ads",
      "Social media account handling",
      "SEO",
      "Lead generation",
    ],
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Discover",
    text: "We learn your business, your audience and your goals, then map out exactly what to build.",
  },
  {
    step: "02",
    title: "Build & Edit",
    text: "Developers, editors and designers work side by side, sharing progress with you at every stage.",
  },
  {
    step: "03",
    title: "Launch & Boost",
    text: "We ship, then keep the momentum going with ads, content and SEO that bring in real customers.",
  },
] as const;

export const reasons = [
  {
    title: "One roof.",
    text: "Developers, editors and growth specialists working together on your brand.",
  },
  {
    title: "Six specialists.",
    text: "One collective, so you never have to juggle agencies.",
  },
  {
    title: "Global reach.",
    text: "Based in Kerala and serving brands worldwide.",
  },
] as const;

/**
 * The six founders. Their first letters spell S-A-N-N-D-A.
 * Replace the placeholder names and roles. To add a photo, put it in
 * /public/team/ and set `photo: "/team/filename.jpg"`.
 */
export const team: {
  letter: string;
  name: string;
  role: string;
  photo?: string;
}[] = [
  { letter: "S", name: "S— Founder", role: "Full-stack Developer" },
  { letter: "A", name: "A— Founder", role: "App Developer" },
  { letter: "N", name: "N— Founder", role: "Video Editor" },
  { letter: "N", name: "N— Founder", role: "Motion & Design" },
  { letter: "D", name: "D— Founder", role: "Digital Marketing" },
  { letter: "A", name: "A— Founder", role: "SEO & Social Media" },
];

/** Placeholder slots for portfolio work. Replace these as you finish projects. */
export const work = [
  { tag: "Website", title: "Your project here" },
  { tag: "Brand film", title: "Your project here" },
  { tag: "Meta ads", title: "Your project here" },
] as const;

/* ───────── helpers ───────── */

export const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
  "New project enquiry",
)}`;

export const whatsappLink = site.contact.whatsapp
  ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
      site.contact.whatsappMessage,
    )}`
  : mailto;

export const instagramLink = `https://instagram.com/${site.contact.instagram}`;
