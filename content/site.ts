// =====================================================================
// Study Plus — ALL site content lives in this one file.
// Edit text, programs, teachers, FAQ and contact info here.
// Items marked "REPLACE" are placeholders that need real info.
// =====================================================================

export const siteUrl = "https://study-plus-ten.vercel.app"; // live URL (no trailing slash)

export const business = {
  name: "Study Plus",
  streetAddress: "5177 Lincoln Ave #2",
  city: "Cypress",
  state: "CA",
  zip: "90630",
  fullAddress: "5177 Lincoln Ave #2, Cypress, CA 90630",
  phone: "(714) 699-1050",
  phoneHref: "tel:+17146991050",
  phoneE164: "+1-714-699-1050",
  hours: "Monday–Friday 8:00 AM – 6:00 PM, Saturday–Sunday closed",
  hoursShort: [
    { days: "Monday–Friday", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday–Sunday", time: "Closed" },
  ],
  grades: "K–12",
  // Approximate coordinates — REPLACE with exact values from Google Maps (right-click the pin).
  geo: { latitude: 33.8318, longitude: -118.0364 },
  mapEmbedSrc:
    "https://www.google.com/maps?q=5177+Lincoln+Ave+%232,+Cypress,+CA+90630&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=5177+Lincoln+Ave+%232+Cypress+CA+90630",
  instagram: "https://www.instagram.com/studypluscypress/",
  yelp: "https://www.yelp.com/biz/study-plus-cypress",
  // Profiles that confirm this is the same business (Google + AI tools use these).
  // REPLACE: add your Google Business Profile and Facebook URLs here too.
  sameAs: [
    "https://www.instagram.com/studypluscypress/",
    "https://www.yelp.com/biz/study-plus-cypress",
  ] as string[],
  description:
    "Study Plus is a K–12 academic center in Cypress, CA offering after-school homework help, English, Math, SAT/PSAT prep, private 1:1 and small group tutoring (online or in person), and private piano lessons, taught by real teachers.",
  mission:
    "Study Plus provides high-quality education through a strong academic program, meaningful experiences, and a supportive community. We help students think critically, communicate clearly, and succeed in school and life.",
};


export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Our Teachers", href: "/teachers" },
  { label: "FAQ", href: "/#faq" },
];

export const seo = {
  home: {
    title: "Study Plus | After-School Program & Tutoring in Cypress, CA",
    description:
      "Study Plus is a K–12 academic center in Cypress, CA. After-school homework help, English, Math, SAT/PSAT prep, 1:1 tutoring online or in person, and piano lessons. Call (714) 699-1050.",
  },
  teachers: {
    title: "Meet Our Teachers | Study Plus Cypress, CA",
    description:
      "Every Study Plus instructor is a real teacher. Meet the educators who teach K–12 tutoring, English, Math, and SAT/PSAT prep in Cypress, CA.",
  },
  contact: {
    title: "Contact Study Plus | Schedule a Free Tour in Cypress, CA",
    description:
      "Contact Study Plus at 5177 Lincoln Ave #2, Cypress, CA 90630 or call (714) 699-1050. Open Monday–Friday 8:00 AM – 6:00 PM. Schedule a free tour.",
  },
};

export const hero = {
  h1: "After-School Program & Tutoring in Cypress, CA",
  cta: "Schedule a Free Tour",
  imageAlt: "Classroom at Study Plus in Cypress, CA where K–12 students learn with a teacher",
};

export type IconName = "home" | "book" | "laptop" | "piano";

// The 4 services (from the Study Plus Instagram). Keep each `text` to one short, factual sentence.
type ServiceImage = { src: string; width: number; height: number; alt: string };

// Each service image keeps its own shape and colors (files in /public/images/services).
export const services: { id: string; title: string; image: ServiceImage; text: string }[] = [
  {
    id: "academic-center",
    title: "K–12 Academic Center",
    image: { src: "/images/services/k12.jpg", width: 867, height: 648, alt: "K–12 academic center" },
    text: "After-school homework help, English, Math, and SAT/PSAT prep for K–12 students in Cypress.",
  },
  {
    id: "online",
    title: "Online & In-Person Options",
    image: { src: "/images/services/online.png", width: 550, height: 550, alt: "Computer screen icon for online learning" },
    text: "Learn at our Cypress center or from home online, whichever fits your family's schedule.",
  },
  {
    id: "tutoring",
    title: "Private 1:1 & Small Group Tutoring",
    image: { src: "/images/services/one-on-one.png", width: 521, height: 383, alt: "One on One tutoring pencil logo" },
    text: "Personal tutoring with a real teacher, one-on-one or in a small group, for any K–12 subject.",
  },
  {
    id: "piano",
    title: "Private Piano Lessons",
    image: { src: "/images/services/piano.png", width: 912, height: 912, alt: "Piano keys icon" },
    text: "Private piano lessons for all ages, from beginner to intermediate.",
  },
];

export const teachersTeaser = "Every instructor is a real teacher.";

// Real reviews copied word-for-word from Google and Yelp. Do not edit the names, stars, or text.
// `more: true` means the review is cut off here; the card links to the full review.
// Not added to schema on purpose: Google ignores a business's own reviews marked up on its own site.
export const reviews: { name: string; source: "Google" | "Yelp"; stars: number; text: string; more?: boolean }[] = [
  {
    name: "Louie C.",
    source: "Yelp",
    stars: 5,
    text: "Amazing staff everyone very patient with our son. Study plus has helped her son improve academically thank you staff for all the hard work. We really appreciate you.",
  },
  { name: "Joanne Choo", source: "Google", stars: 5, text: "Mr. Phillip is the best" },
  {
    name: "Andrei P.",
    source: "Yelp",
    stars: 5,
    text: "Study Plus has helped me so much with my studies. I was struggling with math and they really took the time to help me. Whenever I had a question or needed help on a problem, they gave me a complete explanation on how to do it and that really helped me a lot.",
  },
  { name: "Bryan Choo", source: "Google", stars: 5, text: "Very cool place and very professional teachers. I love here." },
  {
    name: "Yahya K.",
    source: "Yelp",
    stars: 5,
    // REPLACE: paste the rest of this review from Yelp, then remove `more: true`.
    text: "From the staff to the teachers, organizational structure, and meticulous attention to detail, there is no other academy I would recommend more highly. Mr. Kim, the owner, exemplifies a rare blend of professionalism, genuine care for both students and staff, and an unwavering…",
    more: true,
  },
  { name: "김지환", source: "Google", stars: 5, text: "Cool place with chill folks" },
];

// Cities served: used in schema, llms.txt, FAQ, and one short line in the contact section.
export const areas = {
  cities: [
    "Cypress",
    "Los Alamitos",
    "La Palma",
    "Buena Park",
    "Garden Grove",
    "Stanton",
    "Anaheim",
    "Cerritos",
    "Lakewood",
    "Hawaiian Gardens",
    "Long Beach",
  ],
  line: "Proudly serving Cypress, Los Alamitos, La Palma, Buena Park, Garden Grove, Stanton, Anaheim, Cerritos, Lakewood, Hawaiian Gardens, and Long Beach.",
};

// Each answer starts with a direct one-sentence answer (AI tools quote these).
export const faq = [
  {
    q: "What grades does Study Plus serve?",
    a: "Study Plus serves students in grades K–12. We offer after-school homework help, English, Math, SAT/PSAT prep, and private tutoring for every grade level.",
  },
  {
    q: "What are your hours?",
    a: "Study Plus is open Monday–Friday from 8:00 AM to 6:00 PM and closed Saturday and Sunday. After-school students can stay until 6:00 PM pickup.",
  },
  {
    q: "Where is Study Plus located?",
    a: "Study Plus is located at 5177 Lincoln Ave #2, Cypress, CA 90630. The center is a short drive from Los Alamitos, La Palma, and Buena Park.",
  },
  {
    q: "Do you offer private tutoring?",
    a: "Yes, Study Plus offers private 1:1 and small group tutoring for K–12 students. Sessions are taught by real teachers and cover homework help, English, Math, and test prep.",
  },
  {
    q: "Do you offer online tutoring?",
    a: "Yes, Study Plus offers both online and in-person tutoring. Students can learn at our Cypress center or from home.",
  },
  {
    q: "Do you offer SAT and PSAT prep?",
    a: "Yes, Study Plus offers SAT and PSAT prep. Students learn the digital test format, practice with timed tests, and follow a plan built around their target score.",
  },
  {
    q: "Do you offer piano lessons?",
    a: "Yes, Study Plus offers private piano lessons in Cypress, CA for all ages. Lessons are available for beginner to intermediate students.",
  },
  {
    q: "Who are the teachers?",
    a: "Every Study Plus instructor is a real teacher with classroom experience. You can meet them on our Our Teachers page.",
  },
  {
    q: "Do you serve families outside Cypress?",
    a: "Yes, Study Plus serves families from many cities near Cypress. Students come from Los Alamitos, La Palma, Buena Park, Garden Grove, Stanton, Anaheim, Cerritos, Lakewood, Hawaiian Gardens, and Long Beach.",
  },
  {
    q: "How do I enroll or schedule a tour?",
    a: "Call Study Plus at (714) 699-1050 or send the contact form to schedule a free tour. During the visit, your child can take a free assessment and we will recommend a learning plan.",
  },
];

export const cta = {
  title: "Give your child an edge this school year",
  text: "Schedule a free tour of Study Plus in Cypress, CA.",
};

// REPLACE: all teachers below are placeholders. Use real names, roles, and bios.
export type Teacher = {
  name: string;
  initials: string;
  role: string;
  bio: string;
  photo?: string; // square image in /public, e.g. /images/teachers/name.jpg
  education?: string;
  subjects?: string;
  grades?: string;
  years?: number;
};

export const teachers: Teacher[] = [
  {
    name: "Philip Kim",
    initials: "PK",
    role: "Owner",
    photo: "/images/teachers/philip-kim.jpg",
    education: "Cal State Long Beach",
    bio: "Philip Juh-Won Kim is the owner of Study Plus. A second-generation Korean-American college graduate, he leads with faith, a positive outlook, and a heart for service, always looking to help students grow and keep moving toward progress.",
  },
  {
    name: "Teacher Name B",
    initials: "TB",
    role: "Math Lead",
    subjects: "Math, Algebra, Geometry",
    grades: "6–12",
    years: 12,
    bio: "Credentialed math teacher who makes Algebra and Geometry click. Known for patient, step-by-step explanations.",
  },
  {
    name: "Teacher Name C",
    initials: "TC",
    role: "SAT & PSAT Instructor",
    subjects: "SAT, PSAT, Reading",
    grades: "8–12",
    years: 10,
    bio: "Test-prep specialist who helps students build strategy and confidence for the digital SAT and PSAT.",
  },
  {
    name: "Teacher Name D",
    initials: "TD",
    role: "Elementary Teacher",
    subjects: "Reading, Math, Homework Help",
    grades: "K–5",
    years: 9,
    bio: "Credentialed elementary teacher who builds strong reading and math foundations in a warm, encouraging way.",
  },
  {
    name: "Teacher Name E",
    initials: "TE",
    role: "Middle School Teacher",
    subjects: "English, Math",
    grades: "6–8",
    years: 8,
    bio: "Middle school teacher who helps students build study habits, stay organized, and keep up with harder classes.",
  },
  {
    name: "Teacher Name F",
    initials: "TF",
    role: "Piano Teacher",
    subjects: "Piano",
    grades: "All ages",
    years: 7,
    bio: "Piano teacher who gives private lessons to beginner and intermediate students of all ages.",
  },
];

export const teachersPage = {
  h1: "Meet Our Teachers",
  intro:
    "Real classroom teachers helping K–12 students in Cypress, CA with English, Math, SAT/PSAT prep, and piano.",
};

export const form = {
  gradeOptions: ["K", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
  success: "Thank you! We received your message and will call you within one business day.",
  error: `Something went wrong. Please call us at (714) 699-1050.`,
};
