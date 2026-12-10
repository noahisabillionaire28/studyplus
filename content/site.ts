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
    "Study Plus is a K–12 academic center and after-school program in Cypress, CA. Real teachers offer after-school homework help, private 1:1 and small group tutoring (online or in person), and kids piano lessons, plus summer field trips and hands-on science projects.",
  mission:
    "Study Plus provides high-quality education through a strong academic program, meaningful experiences, and a supportive community. We help students think critically, communicate clearly, and succeed in school and life.",
};


export const nav = [
  // mobileOnly: shown in the mobile menu and footer, hidden from the desktop header.
  { label: "Gallery", href: "/#gallery", mobileOnly: true },
  { label: "Services", href: "/#services" },
  { label: "Our Teachers", href: "/teachers" },
  { label: "Announcements", href: "/announcements" },
  { label: "FAQ", href: "/#faq" },
];

// Gallery: real photos of the Study Plus center. To add one, put the file in
// public/images/gallery/ and add an entry with src, width and height.
// First photo is the large one. Only use photos of
// kids with written parent permission, or with faces turned away.
export type GalleryItem = { caption: string; alt: string; src: string; width: number; height: number };
export const gallery = {
  title: "Inside Study Plus",
  items: [
    { caption: "Dress-up day with our team", alt: "Study Plus teachers and students in costumes in front of the Study Plus sign", src: "/images/gallery/team.jpg", width: 1400, height: 1458 },
    { caption: "Science experiments", alt: "A teacher guiding a student through a can-crush science experiment", src: "/images/gallery/science.jpg", width: 1302, height: 1124 },
    { caption: "Our classroom", alt: "Students with a class project in a Study Plus classroom lined with books", src: "/images/gallery/classroom.jpg", width: 1054, height: 1408 },
    { caption: "Aquarium field trip", alt: "Students at a touch tank on a summer trip to the aquarium", src: "/images/gallery/aquarium.jpg", width: 1340, height: 1052 },
    { caption: "Building a volcano", alt: "Two students painting the volcano they built", src: "/images/gallery/volcano.jpg", width: 1028, height: 1290 },
    { caption: "Arts and crafts", alt: "Students making paper and clay crafts with a teacher", src: "/images/gallery/crafts.jpg", width: 1042, height: 1358 },
    { caption: "Beach day", alt: "Students playing in the sand on a summer beach trip", src: "/images/gallery/beach.jpg", width: 1052, height: 1404 },
  ] as GalleryItem[],
};

export const seo = {
  home: {
    title: "Study Plus | The Best After School Program in Cypress, California",
    description:
      "The best after school program in Cypress, California. Study Plus offers K–12 homework help, 1:1 and small group tutoring, and kids piano lessons. Call (714) 699-1050.",
  },
  teachers: {
    title: "Meet Our Teachers | Study Plus Cypress, CA",
    description:
      "Every Study Plus instructor is a real teacher. Meet the owner and educators behind our K–12 after-school program, tutoring, and piano lessons in Cypress, CA.",
  },
  contact: {
    title: "Contact Study Plus | Schedule a Visit in Cypress, CA",
    description:
      "Contact Study Plus at 5177 Lincoln Ave #2, Cypress, CA 90630 or call (714) 699-1050. Open Monday–Friday 8:00 AM – 6:00 PM. Schedule a visit.",
  },
  announcements: {
    title: "Announcements | Kids Piano Lessons at Study Plus Cypress, CA",
    description:
      "News from Study Plus in Cypress, CA. Kids piano lessons: three 30-minute lessons a week, Monday–Thursday 2–6 PM, $200 per month. Discount for enrolled students.",
  },
};

// Announcements page. Each post has flyer images and text in English and Korean.
export type Lang = "en" | "ko";
export type Announcement = {
  id: string;
  label: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  facts: { label: Record<Lang, string>; value: Record<Lang, string> }[];
  note: Record<Lang, string>;
  images: { src: string; alt: string; caption: string; width: number; height: number }[];
};

export const announcementsPage = {
  h1: "Announcements",
  intro: "News and new programs from Study Plus.",
};

export const announcements: Announcement[] = [
  {
    id: "kids-piano-lessons",
    label: { en: "Now enrolling", ko: "지금 등록 중" },
    title: { en: "Kids Piano Lessons", ko: "어린이 피아노 레슨" },
    summary: {
      en: "Private piano lessons for kids, taught by a teacher with over 20 years of experience. Lessons are right here at Study Plus.",
      ko: "20년 이상 경력의 선생님이 가르치는 어린이 피아노 레슨입니다. 수업은 스터디플러스에서 진행됩니다.",
    },
    facts: [
      { label: { en: "Tuition", ko: "수강료" }, value: { en: "$200 / month", ko: "월 $200" } },
      { label: { en: "Lessons", ko: "수업" }, value: { en: "Three 30-minute lessons per week", ko: "주 3회 (회당 30분)" } },
      { label: { en: "Schedule", ko: "수업 시간" }, value: { en: "Monday – Thursday, 2:00 – 6:00 PM", ko: "월요일 – 목요일, 오후 2:00 – 6:00" } },
    ],
    note: {
      en: "Enrolled Study Plus students receive a discount. Tuition subject to change.",
      ko: "스터디플러스 재원생은 할인 혜택이 있습니다. 수강료는 변동될 수 있습니다.",
    },
    images: [
      { src: "/images/announcements/piano-english.jpg", alt: "Kids Piano Lessons flyer in English: $200 per month, 3 lessons a week, Monday to Thursday 2 to 6 PM", caption: "English", width: 1200, height: 1200 },
      { src: "/images/announcements/piano-korean.jpg", alt: "Kids Piano Lessons flyer in Korean: $200 per month, 3 lessons a week, Monday to Thursday 2 to 6 PM", caption: "한국어", width: 1200, height: 1200 },
    ],
  },
];

export const hero = {
  // Screen readers and Google read the full h1; the page only shows "Cypress, CA".
  h1Hidden: "After-School Program & Tutoring in ",
  h1: "Cypress, CA",
  tagline: "The World's Best After School Program",
  cta: "Schedule a Visit",
  imageAlt: "Classroom at Study Plus in Cypress, CA where K–12 students learn with a teacher",
};

export type IconName = "home" | "book" | "laptop" | "piano" | "sun" | "flask" | "star";

// The 4 services (from the Study Plus Instagram, Yelp and piano flyer). Only list what Study Plus actually offers.
type ServiceImage = { src: string; width: number; height: number; alt: string };

// Each service image keeps its own shape and colors (files in /public/images/services).
export const services: { id: string; title: string; image: ServiceImage; text: string }[] = [
  {
    id: "academic-center",
    title: "K–12 Academic Center",
    image: { src: "/images/services/k12.jpg", width: 867, height: 648, alt: "K–12 academic center" },
    text: "A structured after-school program, Monday–Friday until 6:00 PM. Students finish homework with real teachers beside them, get one-on-one help the moment they're stuck, and stay on top of their classes.",
  },
  {
    id: "online",
    title: "Online & In-Person Options",
    image: { src: "/images/services/online.png", width: 550, height: 550, alt: "Computer screen icon for online learning" },
    text: "Come to our Cypress center on Lincoln Ave or learn from home. The same teachers and the same personal attention, in whichever format fits your family's schedule.",
  },
  {
    id: "tutoring",
    title: "Private 1:1 & Small Group Tutoring",
    image: { src: "/images/services/one-on-one.png", width: 521, height: 383, alt: "One on One tutoring pencil logo" },
    text: "Focused help from a real teacher, one-on-one or in a small group. Teachers take the time to explain every step, especially in math, until the concept finally clicks.",
  },
  {
    id: "piano",
    title: "Kids Piano Lessons",
    image: { src: "/images/services/piano.png", width: 912, height: 912, alt: "Piano keys icon" },
    text: "Private lessons with a piano teacher who has 20+ years of experience. Three 30-minute lessons a week, Monday–Thursday between 2:00 and 6:00 PM. Enrolled Study Plus students get a discount.",
  },
];

// "More than homework": real activities from the Study Plus Instagram.
export const extras: { icon: IconName; image?: ServiceImage; title: string; text: string; items: string[] }[] = [
  {
    icon: "sun",
    image: { src: "/images/activities/field-trips.png", width: 472, height: 376, alt: "Field trips illustration" },
    title: "Summer Field Trips",
    text: "Summer at Study Plus means getting out and exploring Southern California together.",
    items: ["Aquarium of the Pacific", "Discovery Cube", "Knott's Berry Farm", "Seal Beach", "Park days and scavenger hunts"],
  },
  {
    icon: "flask",
    image: { src: "/images/activities/science.png", width: 636, height: 636, alt: "Science illustration" },
    title: "Hands-On Science",
    text: "Students learn science by building it, not just reading about it.",
    items: ["Bottle rocket launches", "Erupting volcanoes", "Physical and chemical change experiments"],
  },
  {
    icon: "star",
    image: { src: "/images/activities/celebrations.png", width: 565, height: 568, alt: "Celebrations illustration" },
    title: "Celebrations Together",
    text: "We mark the year as a community, so kids feel at home here.",
    items: ["Halloween", "Easter", "Veterans Day", "Holiday season"],
  },
];

export const teachersTeaser = "Every instructor is a real teacher.";

// Real reviews copied word-for-word from Google and Yelp. Do not edit the names, stars, or text.
// Not added to schema on purpose: Google ignores a business's own reviews marked up on its own site.
export const reviews: { name: string; source: "Google" | "Yelp"; stars: number; date?: string; text: string }[] = [
  {
    name: "Louie C.",
    date: "June 30, 2026",
    source: "Yelp",
    stars: 5,
    text: "Amazing staff everyone very patient with our son. Study plus has helped her son improve academically thank you staff for all the hard work. We really appreciate you.",
  },
  { name: "Joanne Choo", source: "Google", stars: 5, date: "November 17, 2025", text: "Mr. Phillip is the best" },
  {
    name: "Andrei P.",
    date: "June 20, 2023",
    source: "Yelp",
    stars: 5,
    text: "Study Plus has helped me so much with my studies. I was struggling with math and they really took the time to help me. Whenever I had a question or needed help on a problem, they gave me a complete explanation on how to do it and that really helped me a lot.",
  },
  { name: "Bryan Choo", source: "Google", stars: 5, date: "June 8, 2026", text: "Very cool place and very professional teachers. I love here." },
  {
    name: "Yahya K.",
    date: "August 7, 2025",
    source: "Yelp",
    stars: 5,
    text: "From the staff to the teachers, organizational structure, and meticulous attention to detail, there is no other academy I would recommend more highly. Mr. Kim, the owner, exemplifies a rare blend of professionalism, genuine care for both students and staff, and an unwavering commitment to excellence. If you're searching for the best afterschool program for your loved ones, look no further--you won't find a better one.",
  },
  { name: "김지환", source: "Google", stars: 5, date: "July 26, 2022", text: "Cool place with chill folks" },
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
    a: "Study Plus serves students in grades K–12. We offer an after-school program with homework help, private and small group tutoring, and kids piano lessons.",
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
    a: "Yes, Study Plus offers private 1:1 and small group tutoring for K–12 students. Sessions are taught by real teachers, online or in person, and cover homework help and the subjects your child needs most, including math.",
  },
  {
    q: "Do you offer online tutoring?",
    a: "Yes, Study Plus offers both online and in-person tutoring. Students can learn at our Cypress center or from home.",
  },
  {
    q: "Do you offer piano lessons?",
    a: "Yes, Study Plus offers private kids piano lessons in Cypress, CA. Students take three 30-minute lessons a week, Monday–Thursday between 2:00 and 6:00 PM, with a teacher who has 20+ years of experience. Enrolled Study Plus students get a discount.",
  },
  {
    q: "Do you have summer activities?",
    a: "Yes, Study Plus students go on summer field trips, including the Aquarium of the Pacific, Discovery Cube, Knott's Berry Farm, Seal Beach, and local park days. During the year, students also do hands-on science projects like bottle rockets and volcanoes.",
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
    q: "How do I enroll or schedule a visit?",
    a: "Call Study Plus at (714) 699-1050 or send the contact form to schedule a visit. During the visit, you can see the center, meet the teachers, and ask any questions.",
  },
];

export const cta = {
  title: "Give your child an edge this school year",
  text: "Schedule a visit of Study Plus in Cypress, CA.",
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
    role: "Reading & Writing Teacher",
    subjects: "Reading, Writing",
    grades: "3–8",
    years: 10,
    bio: "Reading and writing teacher who helps students understand what they read and put their ideas clearly on paper.",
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
    subjects: "Reading, Math",
    grades: "6–8",
    years: 8,
    bio: "Middle school teacher who helps students build study habits, stay organized, and keep up with harder classes.",
  },
  {
    name: "Teacher Name F",
    initials: "TF",
    role: "Piano Teacher",
    subjects: "Piano",
    grades: "Kids",
    years: 20,
    bio: "Piano teacher with 20+ years of experience who gives private piano lessons to kids at Study Plus.",
  },
];

export const teachersPage = {
  h1: "Meet Our Teachers",
  intro:
    "Real teachers behind our K–12 after-school program, tutoring, and kids piano lessons in Cypress, CA.",
};

export const form = {
  gradeOptions: ["Kindergarten", ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)],
  success: "Thank you! We received your message and will call you within one business day.",
  error: `Something went wrong. Please call us at (714) 699-1050.`,
};
