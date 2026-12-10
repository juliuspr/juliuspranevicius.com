// PROTOTYPE: real site content, hardcoded so every variant renders the same data.
// In the real build this becomes Astro content collections edited through Pages CMS.

const pdf = (file: string) =>
  `https://juliuspranevicius.com/teaching-materials/resources/${file}`;

export const site = {
  name: "Julius Pranevičius",
  tagline: "Horn player and teacher",
  role: "Professor of Horn, Norwegian Academy of Music",
  email: "julius.pranevicius@nmh.no",
  instagram: "https://www.instagram.com/oslohorns/",
};

export const bio = [
  "Julius Pranevičius is a professor for horn at the Norwegian Academy of Music. He has previously been the principal horn at the Norwegian Radio Orchestra. Julius is an active soloist and has premiered several works for horn. Julius regularly appears in chamber music festivals as well as a guest principal horn with the leading orchestras across Scandinavia.",
  "Originally from Vilnius, Lithuania, he received his first horn lessons at the age of 10, later continuing his studies in Lithuania, Norway and Germany. In 2011 he was appointed as the professor at the Norwegian Academy of Music, becoming the youngest professor in Norway at the time.",
  "Julius is the winner of several international music competitions.",
];

export const projects = [
  {
    title: "On Horn Playing",
    blurb: "Resources for horn students and enthusiasts — a growing working draft.",
    href: "https://juliuspranevicius.com/projects/on-horn-playing/",
  },
  {
    title: "Oslo Horns",
    blurb: "A horn ensemble from Oslo. Concerts, Christmas programmes and nights at the opera.",
    href: "https://oslohorns.com",
  },
  {
    title: "Elegant Booking",
    blurb: "An interactive calendar that makes scheduling lessons painless.",
    href: "https://www.elegantbooking.com/",
  },
  {
    title: "Integrated Practice",
    blurb: "Integrating the Alexander Technique and main instrument tuition.",
    href: "https://musicperformance.org",
    older: true,
  },
];

export const materials = [
  {
    title: "Progressive Etudes",
    blurb:
      "Five volumes for 1st and 2nd year students — one etude a week, one volume a semester. Breathing, sound production, phrasing.",
    files: [
      { label: "Vol. 1", href: pdf("vol1.pdf") },
      { label: "Vol. 2", href: pdf("vol2.pdf") },
      { label: "Vol. 3", href: pdf("vol3.pdf") },
      { label: "Vol. 4", href: pdf("vol4.pdf") },
      { label: "Vol. 5", href: pdf("vol5.pdf") },
    ],
  },
  {
    title: "Progressive Orchestra Excerpts",
    blurb:
      "Four volumes of twelve excerpts each, with a research worksheet per excerpt. Playable in sections.",
    files: [
      { label: "Vol. 1", href: pdf("stellen1.pdf") },
      { label: "Vol. 2", href: pdf("stellen2.pdf") },
      { label: "Vol. 3", href: pdf("stellen3.pdf") },
      { label: "Vol. 4", href: pdf("stellen4.pdf") },
    ],
  },
  {
    title: "Daily Kopprasch & Franz",
    blurb: "Daily studies drawn from the classic Kopprasch and Franz etudes.",
    files: [{ label: "PDF", href: pdf("daily_kopprasch_and_franz.pdf") }],
  },
  {
    title: "Warm-ups & Daily Exercises",
    blurb: "A collection of daily exercises with a gentle introduction to practising methods.",
    files: [{ label: "PDF", href: pdf("warmups_and_daily_exercises.pdf") }],
  },
  {
    title: "Lyrical Pieces",
    blurb: "Short lyrical pieces for building line and sound.",
    files: [{ label: "PDF", href: pdf("lyrical_pieces.pdf") }],
  },
  {
    title: "Low Horn Book",
    blurb: "Variety for low-range studies, and bass-clef sight reading practice. Demo excerpt.",
    files: [{ label: "Demo", href: pdf("low_horn_book_demo.pdf") }],
  },
];

export const norway = {
  title: "Study Horn in Norway",
  lede: "Bachelor and Master studies at the Norwegian Academy of Music. A horn studio of 12–15 students, free tuition for EU/EEA students, and alumni in orchestras across Scandinavia.",
  deadline: "December 15",
  href: "/study-horn-in-norway/",
};

export const photos = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
  src: `/photos/${n}.jpg`,
  large: `https://juliuspranevicius.com/press-kit/large/${n}.jpg`,
  alt: `Julius Pranevičius, press photo ${n}`,
}));
