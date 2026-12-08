// =====================================================================
// Study Plus — ALL site content lives in this one file.
// Edit text, programs, teachers, FAQ and contact info here.
// Items marked "REPLACE" are placeholders that need real info.
// =====================================================================

export const siteUrl = "https://study-plus-lucrosai.vercel.app"; // live URL (no trailing slash)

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
  // REPLACE: add your Google Business Profile, Yelp and Facebook URLs.
  sameAs: [] as string[],
  description:
    "Study Plus is an after-school program and tutoring center in Cypress, CA serving K–12 students with homework help, English, Math, PSAT prep, SAT prep, and Book Club, taught by real teachers.",
  mission:
    "Study Plus provides high-quality education through a strong academic program, meaningful experiences, and a supportive community. We help students think critically, communicate clearly, and succeed in school and life.",
};

export const nav = [
  { label: "Programs", href: "/#programs" },
  { label: "Our Teachers", href: "/teachers" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const seo = {
  home: {
    title: "Study Plus | After-School Program & Tutoring in Cypress, CA",
    description:
      "Study Plus is a K–12 after-school program in Cypress, CA. Homework help, English, Math, and SAT/PSAT prep taught by real teachers. Open weekdays until 6 PM. Call (714) 699-1050.",
  },
  teachers: {
    title: "Meet Our Teachers | Study Plus Cypress, CA",
    description:
      "Every Study Plus instructor is a real teacher. Meet the educators who teach homework help, English, Math, and SAT/PSAT prep to K–12 students in Cypress, CA.",
  },
};

export const hero = {
  h1: "After-School Program & Tutoring in Cypress, CA",
  sub: "K–12 homework help, English, Math, and SAT/PSAT prep taught by real teachers.",
  lead: "Study Plus is an after-school program in Cypress, CA serving K–12 students with homework help, English, Math, and SAT/PSAT prep. We are open Monday through Friday until 6:00 PM.",
  primaryCta: "Schedule a Free Tour",
  secondaryCta: "Call Now",
  imageAlt: "Classroom at Study Plus in Cypress, CA where K–12 students do homework with a teacher",
};

export const trust = [
  "K–12",
  "Taught by Credentialed Teachers",
  "Open Until 6 PM",
  "Proudly Serving Cypress",
];

export type IconName = "home" | "book" | "calc" | "pencil" | "cap" | "users";

export const programs: {
  id: string;
  title: string;
  icon: IconName;
  short: string;
  grades: string;
  detail: string;
}[] = [
  {
    id: "after-school",
    title: "After-School Program",
    icon: "home",
    short: "A safe, structured place after school with daily homework help, snacks, and lessons until 6 PM.",
    grades: "Grades K–8",
    detail:
      "The Study Plus After-School Program gives Cypress families a safe, structured place for students in grades K–8 from the end of the school day until 6:00 PM. Real teachers check that homework is finished and correct, then lead short subject lessons and enrichment activities.",
  },
  {
    id: "english",
    title: "English",
    icon: "book",
    short: "Reading comprehension, grammar, vocabulary, and essay writing that builds clear communicators.",
    grades: "Grades K–12",
    detail:
      "The Study Plus English program in Cypress, CA helps students in grades K–12 read closely, write clearly, and speak with confidence. Lessons cover phonics and reading fluency for younger students, and grammar, vocabulary, and essay writing for middle and high school students.",
  },
  {
    id: "math",
    title: "Math",
    icon: "calc",
    short: "From number sense to Algebra, Geometry, and Pre-Calculus, taught step by step.",
    grades: "Grades K–12",
    detail:
      "The Study Plus Math program in Cypress, CA serves students in grades K–12, from early number sense through Algebra, Geometry, and Pre-Calculus. Teachers find gaps with a short assessment, then teach each concept step by step so students understand the why, not just the steps.",
  },
  {
    id: "psat-prep",
    title: "PSAT Prep",
    icon: "pencil",
    short: "Targeted PSAT practice to build skills early and aim for National Merit recognition.",
    grades: "Grades 8–11",
    detail:
      "Study Plus PSAT Prep in Cypress, CA helps students in grades 8–11 learn the digital PSAT format, strengthen reading, writing, and math skills, and practice with timed tests. Strong PSAT scores in 11th grade can qualify students for National Merit recognition.",
  },
  {
    id: "sat-prep",
    title: "SAT Prep",
    icon: "cap",
    short: "Strategy, practice tests, and score tracking for the digital SAT and college admissions.",
    grades: "Grades 10–12",
    detail:
      "Study Plus SAT Prep in Cypress, CA helps students in grades 10–12 prepare for the digital SAT with focused lessons, full-length practice tests, and score tracking. Teachers build a plan around each student's target score and college goals.",
  },
  {
    id: "book-club",
    title: "Book Club",
    icon: "users",
    short: "Small-group reading and discussion that grows a lifelong love of books.",
    grades: "Grades 2–8",
    detail:
      "The Study Plus Book Club in Cypress, CA brings students in grades 2–8 together to read age-appropriate books and discuss them in small groups. Students practice critical thinking, listening, and sharing ideas out loud while building a lifelong reading habit.",
  },
];

export const steps = [
  { title: "Book a tour", text: "Call (714) 699-1050 or send the form to visit Study Plus and meet our teachers." },
  { title: "Free assessment", text: "Your child takes a short, low-pressure assessment so we know exactly where they stand." },
  { title: "Custom learning plan", text: "We build a plan around your child's grade, goals, and schedule, and share progress with you." },
];

export const day = [
  { time: "After school", title: "Arrival", text: "Students check in with a teacher and settle in." },
  { time: "+15 min", title: "Snack break", text: "A short snack break to recharge before work." },
  { time: "+30 min", title: "Homework help", text: "Teachers guide homework and check it for accuracy." },
  { time: "+1.5 hr", title: "Subject lessons", text: "Focused English or Math lessons at each student's level." },
  { time: "+2.5 hr", title: "Enrichment", text: "Book Club, reading time, and critical-thinking activities." },
  { time: "By 6 PM", title: "Pickup", text: "Parents pick up by 6:00 PM, with homework done." },
];

// REPLACE: all teachers below are placeholders. Use real names, roles, and bios.
export const teachers = [
  {
    name: "Teacher Name A",
    initials: "TA",
    role: "Program Director",
    subjects: "English, Writing",
    grades: "K–12",
    years: 15,
    bio: "Credentialed English teacher who leads the Study Plus curriculum. Specializes in reading comprehension and essay writing.",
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
    role: "Book Club Leader",
    subjects: "Book Club, Literature",
    grades: "2–8",
    years: 7,
    bio: "Literature teacher who runs the Study Plus Book Club and turns reluctant readers into book lovers.",
  },
];

export const teachersPage = {
  h1: "Meet Our Teachers — Study Plus Cypress",
  intro:
    "Every instructor at Study Plus is a real teacher. Our team brings classroom experience in English, Math, and SAT/PSAT prep to K–12 students in Cypress, CA, so your child learns from educators who know how school works.",
};

// REPLACE: sample testimonials only. Swap in real parent reviews (with permission).
export const testimonials = [
  {
    quote: "My son's grades in math went up within one semester, and homework is no longer a fight at home.",
    name: "Parent of a 7th grader",
  },
  {
    quote: "The teachers actually know what my daughter is learning in class. It feels like a real school, not just a tutoring room.",
    name: "Parent of a 4th grader",
  },
  {
    quote: "Study Plus gave my son a clear SAT plan and the confidence to reach his target score.",
    name: "Parent of an 11th grader",
  },
];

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
  paragraphs: [
    "Study Plus is located on Lincoln Avenue in Cypress, CA, and most of our students attend schools in Cypress, Los Alamitos, and La Palma.",
    "Many families also drive in from nearby Buena Park, Garden Grove, Stanton, and Anaheim, because our center is just a few minutes away.",
    "We also serve students from Cerritos, Lakewood, Hawaiian Gardens, and Long Beach whose parents want real teachers and a structured after-school program close to home.",
  ],
};

export const faq = [
  {
    q: "What grades does Study Plus serve?",
    a: "Study Plus serves students in grades K–12. Younger students join the After-School Program for homework help and lessons, while middle and high school students take English, Math, PSAT Prep, and SAT Prep.",
  },
  {
    q: "What are your hours?",
    a: "Study Plus is open Monday–Friday from 8:00 AM to 6:00 PM and closed Saturday and Sunday. After-school students can stay until 6:00 PM pickup.",
  },
  {
    q: "Where is Study Plus located?",
    a: "Study Plus is located at 5177 Lincoln Ave #2, Cypress, CA 90630. The center is on Lincoln Avenue in Cypress, a short drive from Los Alamitos, La Palma, and Buena Park.",
  },
  {
    q: "Do you help with homework?",
    a: "Yes, daily homework help is part of every after-school day at Study Plus. Teachers guide students through assignments and check their work so it is finished and correct before pickup.",
  },
  {
    q: "Do you offer SAT and PSAT prep?",
    a: "Yes, Study Plus offers both SAT Prep and PSAT Prep. Students learn the digital test format, practice with timed tests, and follow a plan built around their target score.",
  },
  {
    q: "Who are the teachers?",
    a: "Every Study Plus instructor is a real teacher with classroom experience. Our teachers specialize in English, Math, and test prep, and you can meet them on our Our Teachers page.",
  },
  {
    q: "Do you serve families outside Cypress?",
    a: "Yes, Study Plus serves families from many cities near Cypress. Students come from Los Alamitos, La Palma, Buena Park, Garden Grove, Stanton, Anaheim, Cerritos, Lakewood, Hawaiian Gardens, and Long Beach.",
  },
  {
    q: "How do I enroll or schedule a tour?",
    a: "Call Study Plus at (714) 699-1050 or fill out the form on this page to schedule a free tour. During the visit, your child can take a free assessment and we will recommend a learning plan.",
  },
  {
    q: "What makes Study Plus different from other tutoring centers in Cypress?",
    a: "Study Plus is taught by real teachers, not college tutors or software. Every student gets a free assessment, a custom learning plan, and a structured daily routine that combines homework help with real lessons.",
  },
];

export const cta = {
  title: "Give your child an edge this school year",
  text: "Schedule a free tour of Study Plus in Cypress, CA, or call us today.",
};

export const form = {
  gradeOptions: ["K", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
  success: "Thank you! We received your message and will call you within one business day.",
  error: `Something went wrong. Please call us at (714) 699-1050.`,
};
