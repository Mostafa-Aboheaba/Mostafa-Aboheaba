export const siteConfig = {
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID || "G-NBH30ZVQC9",
};

export const personalInfo = {
  name: "Mostafa Aboheaba",
  title: "Software Engineer",
  tagline: "Software for schools, real estate, everyday services, and Klu.",
  bio: "I ship software that stays in production: a school system for about 60 schools, property search with Shaety, sandwich ordering, service booking, and Klu for salons and the businesses that run them — through flavors, tests, CI/CD, and release.",
  about:
    "I started with Angular and Ionic, learned Flutter on the job, and kept shipping software from Alexandria. The products sit in schools (about 60 School Everywhere accounts, later a SaaS setup), property search with Shaety, for apartments, villas, and chalets across Alexandria, the coast, and Egypt, sandwich ordering with Wichey, everyday service booking with Tech Time, salon and barber POS, maintenance workflows, a Saudi hiring app tied to Vision 2030, and Klu at Watania, where people book salons, spas, classes, and other services, and the business app covers appointments, staff, customers, and payments. I stay on the parts that keep a release standing: Clean Architecture and modular code, Bloc and Riverpod, permission-based screens, flavors for prod, staging, dev, and test, CI/CD with Azure DevOps and Fastlane, and payments with Mada, HyperPay, Apple Pay, and Google Pay.",
  location: "Alexandria, Egypt",
  since: "September 2017",
  yearsOfExperience: "7+",
  email: "mostafa.khalile.aboheaba@gmail.com",
  github: "Mostafa-Aboheaba",
  linkedin: "mostafa-khalile",
  whatsapp: "+201028325558",
  photo: "/profile-photo.png",
  cv: "/Mostafa-Aboheaba.pdf",
  stats: {
    experience: "7+",
    projects: "20+",
  },
};

export type Skill = {
  name: string;
  level: number;
};

export const skills: Skill[] = [
  { name: "Flutter", level: 85 },
  { name: "iOS Development", level: 85 },
  { name: "Android Development", level: 85 },
  { name: "REST APIs", level: 90 },
  { name: "Firebase", level: 80 },
  { name: "Git", level: 90 },
  { name: "TypeScript", level: 90 },
  { name: "JavaScript", level: 95 },
  { name: "GraphQL", level: 70 },
  { name: "Swift", level: 50 },
  { name: "Kotlin", level: 50 },
];

export const releaseTools = [
  "Bloc",
  "Riverpod",
  "Clean Architecture",
  "Azure DevOps",
  "Fastlane",
];

export const blogPosts = [
  {
    id: 1,
    title: "كيف تخلّصت من فوضى الـ Environments… واكتشفت أقوى سر في إدارة التطبيقات؟",
    excerpt:
      "إزاي طلعت من لخبطة الـ environments — prod و stg و dev و test — وخليت إدارة البيئات أخف على الأداء والتكلفة.",
    date: "November 17, 2025",
    readTime: "10 min read",
    category: "Flutter Flavors",
    url: "https://www.linkedin.com/pulse/%D9%83%D9%8A%D9%81-%D8%AA%D8%AE%D9%84%D8%B5%D8%AA-%D9%85%D9%86-%D9%81%D9%88%D8%B6%D9%89-%D8%A7%D9%84%D9%80-environments-%D9%88%D8%A7%D9%83%D8%AA%D8%B4%D9%81%D8%AA-%D8%A3%D9%82%D9%88%D9%89-%D8%B3%D8%B1-%D9%81%D9%8A-aboheaba-1rxyf/?trackingId=4jKqcHzhSj%2BFACeoBuYC1A%3D%3D",
  },
  {
    id: 2,
    title: "عشان أهم من الشغل تظبيط الشغل",
    excerpt: "خطوات تمشي عليها مع كل feature عشان تفضل مرتاح في أي مشروع ومع أي تيم.",
    date: "February 20, 2025",
    readTime: "8 min read",
    category: "تظبيط الشغل",
    url: "https://www.linkedin.com/pulse/%D8%B9%D8%B4%D8%A7%D9%86-%D8%A3%D9%87%D9%85-%D9%85%D9%86-%D8%A7%D9%84%D8%B4%D8%BA%D9%84-%D8%AA%D8%B8%D8%A8%D9%8A%D8%B7-mostafa-aboheaba-mirrf/",
  },
];

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
  linkLabel: string;
  imageAlt: string;
  links?: ProjectLink[];
  screenshots?: string[];
};

export const projects: Project[] = [
  {
    id: 5,
    name: "Klu",
    description:
      "Two apps I build at Watania. My KLU is where people find salons, spas, classes, and other services nearby, compare reviews, see the price, and book a time. KLU Business is the salon side: appointments, staff schedules, customers, payments, and how the day is going. Both sit on klu.com.sa.",
    technologies: ["Flutter", "AI Agents", "OpenAI", "Firebase", "Clean Architecture"],
    githubUrl: "#",
    liveUrl: "https://klu.com.sa/",
    image: "/projects/klu.png",
    linkLabel: "Visit site",
    imageAlt: "KLU app icon",
    screenshots: [
      "/projects/reels/klu/01.jpg",
      "/projects/reels/klu/02.jpg",
      "/projects/reels/klu/03.jpg",
      "/projects/reels/klu/04.jpg",
    ],
    links: [
      { label: "Visit site", href: "https://klu.com.sa/" },
      {
        label: "My KLU",
        href: "https://play.google.com/store/apps/details?id=com.klu.customer",
      },
      {
        label: "KLU Business",
        href: "https://play.google.com/store/apps/details?id=com.klu.employee",
      },
    ],
  },
  {
    id: 1,
    name: "SchoolEveryWhere",
    description:
      "School Everywhere is the Flutter school product I took to SaaS. It serves 60+ schools on American, British, and National systems, in Arabic, English, French, and German, with flexible scheduling, real-time chat, and voice recording. Flavors, Android variants, iOS schemes, a CLI for new accounts, TDD, and CI/CD on Azure DevOps and Fastlane.",
    technologies: [
      "Flutter",
      "Dart",
      "SaaS",
      "Flutter Flavors",
      "Android Build Variants",
      "iOS Schemes",
      "CI/CD",
      "Azure DevOps",
      "Fastlane",
      "TDD",
      "CLI Tools",
      "Real-time Chat",
      "Voice Recording",
    ],
    githubUrl: "#",
    liveUrl: "https://play.google.com/store/apps/developer?id=widehorizons&hl=en_US&gl=US",
    image: "/projects/school-everywhere.png",
    linkLabel: "Play Store",
    imageAlt: "School Everywhere school app",
    screenshots: ["/projects/school-everywhere.png"],
  },
  {
    id: 2,
    name: "Shaety",
    description:
      "Shaety is a real estate platform for apartments, villas, chalets, and compounds, for sale and for rent, across Alexandria, the coast, and Egypt. I built the Flutter app for Android and iOS: search, maps, payments, and screens driven by role and API permissions.",
    technologies: [
      "Flutter",
      "Dart",
      "Google Maps",
      "Payment Gateways",
      "Location Services",
      "REST APIs",
      "Permission-based Access Control",
    ],
    githubUrl: "#",
    liveUrl: "https://shaety.com/",
    image: "/projects/shaety.jpg",
    linkLabel: "Visit site",
    imageAlt: "Shaety property search",
    screenshots: [
      "/projects/shaety.jpg",
      "/projects/reels/shaety/01.jpg",
      "/projects/reels/shaety/02.jpg",
      "/projects/reels/shaety/03.jpg",
    ],
    links: [
      { label: "Visit site", href: "https://shaety.com/" },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/shaety-%D8%B4%D9%82%D8%AA%D9%89/id6474905739",
      },
    ],
  },
  {
    id: 3,
    name: "Wichey",
    description:
      "People choose ingredients and order the sandwich. The app covers dine-in, pickup, and delivery, and they can track the order. I built the Flutter app behind that flow.",
    technologies: ["Flutter", "Dart", "REST APIs"],
    githubUrl: "#",
    liveUrl: "https://wichey.io/",
    image: "/projects/wichey.png",
    linkLabel: "Visit site",
    imageAlt: "Wichey sandwich ordering app",
    screenshots: [
      "/projects/reels/wichey/01.jpg",
      "/projects/reels/wichey/02.jpg",
      "/projects/reels/wichey/03.jpg",
      "/projects/reels/wichey/04.jpg",
      "/projects/reels/wichey/05.jpg",
    ],
    links: [
      { label: "Visit site", href: "https://wichey.io/" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.wichey.Wichey",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/eg/app/wichey/id1644143528",
      },
    ],
  },
  {
    id: 4,
    name: "Tech Time",
    description: "One Flutter app to book everyday services from more than one business.",
    technologies: ["Flutter", "Dart", "REST APIs"],
    githubUrl: "#",
    liveUrl: "https://techtime.app/",
    image: "/projects/tech-time.png",
    linkLabel: "Visit site",
    imageAlt: "Tech Time service booking app",
    screenshots: ["/projects/tech-time.png"],
  },
];

export interface WorkExperience {
  id: number;
  title: string;
  company: string;
  type: "Full-time" | "Part-time" | "Freelance" | "Contract";
  location: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  achievements: string[];
  technologies: string[];
  companyLogo?: string;
  icon?: string;
}

export const workExperience: WorkExperience[] = [
  {
    id: 2,
    title: "Software Engineer",
    company: "Watania KSA — Mohtawa",
    type: "Full-time",
    location: "Egypt",
    startDate: "September 2023",
    endDate: "Present",
    description:
      "I take products from concept through design, test, release, and support. At Watania I build Klu: My KLU for booking salons, spas, and other services, and KLU Business for appointments, staff, customers, and payments.",
    achievements: [
      "Ship My KLU and KLU Business, live on klu.com.sa and Google Play",
      "Run the lifecycle: concept, design, test, release, and support",
      "Turn a specific requirement into a concrete approach",
      "Write unit and UI tests to catch failures",
      "Debug and tune performance",
      "Design the interfaces people actually use",
      "Research mobile products and protocols worth adding",
    ],
    technologies: ["Flutter", "AI Agents", "OpenAI", "Firebase", "Clean Architecture", "Dart", "REST APIs"],
  },
  {
    id: 3,
    title: "Flutter Developer",
    company: "Wide Horizons",
    type: "Part-time",
    location: "Alexandria, Egypt",
    startDate: "October 2021",
    endDate: "August 2023",
    description:
      "I took the School Everywhere Flutter app to a SaaS setup for about 60 schools: flavors, a CLI for new accounts, CI/CD, and a V2 covered by TDD.",
    achievements: [
      "Maintained the school app used by about 60 schools, and added chat and voice recording",
      "Split accounts with Flutter flavors, Android build variants, iOS schemes, and a CLI that adds a new account",
      "Set up CI/CD for quality, coverage, and automated Android and iOS deployment",
      "Worked on V2 of the SMS and LMS: new UI, TDD coverage, and the same SaaS model",
    ],
    technologies: ["Flutter", "Dart", "SaaS", "CI/CD", "TDD", "Flutter Flavors", "Build Variants", "REST APIs"],
  },
  {
    id: 4,
    title: "Flutter Developer",
    company: "Wichey",
    type: "Part-time",
    location: "Egypt",
    startDate: "August 2022",
    endDate: "August 2023",
    description: "I built the Wichey Flutter app: people pick ingredients and order the sandwich.",
    achievements: ["Shipped the ingredient picker and the order flow"],
    technologies: ["Flutter", "Dart", "Mobile Development", "REST APIs"],
  },
  {
    id: 1,
    title: "Flutter Developer",
    company: "Shaety — شقتي",
    type: "Part-time",
    location: "Egypt",
    startDate: "August 2022",
    endDate: "August 2023",
    description:
      "I built Shaety’s Flutter app for Android and iOS. People search apartments, villas, chalets, and compounds for sale or rent, with screens that follow role and API permissions.",
    achievements: [
      "Shipped the Android and iOS app for searching properties for sale and rent",
      "Rendered the UI from role and API permissions",
      "Integrated Google Maps, location, and payment gateways",
    ],
    technologies: ["Flutter", "Dart", "Google Maps", "Payment Gateways", "REST APIs", "Location Services"],
  },
  {
    id: 5,
    title: "Flutter Developer",
    company: "Con-Point",
    type: "Full-time",
    location: "KSA",
    startDate: "March 2022",
    endDate: "June 2022",
    description:
      "I worked on Beauty Point and Shave Point, point-of-sale systems for salons and barber shops. Each one has a vendor dashboard and a client booking app.",
    achievements: [
      "Beauty Point: salon POS, vendor dashboard, and client booking",
      "Shave Point: barber POS, vendor dashboard, and client booking",
      "Managed Play Store and App Store accounts for most of the apps",
      "Raised TDD coverage and set up CI/CD and crash analysis across the repos",
    ],
    technologies: ["Flutter", "Dart", "TDD", "CI/CD", "Crash Analysis", "App Store Management", "REST APIs"],
  },
  {
    id: 6,
    title: "Flutter Developer",
    company: "TechTime",
    type: "Full-time",
    location: "Alexandria, Egypt",
    startDate: "February 2021",
    endDate: "March 2022",
    description:
      "I built Tech Time in Flutter, one app to book everyday services from more than one business. Full-time from February to August 2021, then part-time through March 2022.",
    achievements: ["Shipped the booking app in Flutter"],
    technologies: ["Flutter", "Dart", "Mobile Development", "REST APIs"],
  },
  {
    id: 7,
    title: "Flutter Developer",
    company: "Q-Vision",
    type: "Part-time",
    location: "Alexandria, Egypt",
    startDate: "September 2020",
    endDate: "November 2020",
    description:
      "I led a team on a hiring app shaped around Saudi Vision 2030, and I consulted on the Roaya Al Mustaqbal government app.",
    achievements: [
      "Led the team building the Vision 2030 hiring app",
      "Consulted on Roaya Al Mustaqbal, the government hiring app, in Flutter",
    ],
    technologies: ["Flutter", "Dart", "Team Leadership", "Government Projects", "REST APIs"],
  },
  {
    id: 8,
    title: "Flutter Developer",
    company: "Vid Egypt (Inspia)",
    type: "Full-time",
    location: "Alexandria, Egypt",
    startDate: "March 2019",
    endDate: "March 2020",
    description:
      "I learned Dart and Flutter in a week, then shipped workforce, commerce, and clinical apps for the company.",
    achievements: [
      "Built the Upkeep KSA app technicians use to act on assigned tasks",
      "Joined the Upkeep KSA app owners use to follow technicians and the company workflow",
      "Joined a Flutter shop for buying and selling handicrafts",
      "Built the EOS app for Egypt Orthodontists Society meetings, journals, doctors, and clinics",
    ],
    technologies: ["Flutter", "Dart", "E-commerce", "Mobile Development", "REST APIs"],
  },
  {
    id: 9,
    title: "Front-end & Ionic Developer",
    company: "Sourcya",
    type: "Full-time",
    location: "Egypt",
    startDate: "September 2017",
    endDate: "December 2018",
    description: "I joined as an intern and worked on web and hybrid apps with Angular 5 and Ionic 3.",
    achievements: [
      "Built Outa, an Ionic work-log app tied to the Jira server and using Pomodoro",
      "Built Glencee, an Ionic app for a logistics company in KSA",
      "Joined Nabtrack, a fleet web app using Google Maps and the Traccar API",
    ],
    technologies: ["Angular 5", "Ionic 3", "JavaScript", "TypeScript", "Google Maps", "REST APIs", "Jira Integration"],
  },
];
