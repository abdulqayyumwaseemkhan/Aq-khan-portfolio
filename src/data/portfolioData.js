import doodiyaLogo from "../assets/doodiya-logo.png";
import createxcoreImg from "../assets/createxcore.png";
import mustaqeemfarmsImg from "../assets/mustaqeemfarms.png";
import pvsLogo from "../assets/logo.svg";
import pvsImg from "../assets/pvs.png";
import bqlImg from "../assets/bql.png";
import nsctImg from "../assets/nsct.png";
import styleEndImg from "../assets/style-end-purse.png";
import styleEndLogo from "../assets/style-end-logo.svg";
import kissanpartsImg from "../assets/kissanparts.png";
import livestockImg from "../assets/livestock.png";
import hypercareImg from "../assets/hypercare_ai.png";
import mccollegeImg from "../assets/mccollege.png";
import fixonicImg from "../assets/fixonic.png";
import profileImg from "../assets/profile.png";

export const profileData = {
  name: "Abdul Qayyum Waseem Khan",
  shortName: "AQ.",
  role: "Full-Stack & App Developer",
  subRole: "MERN Stack · React Native · Technical Instructor",
  heroLine:
    "Building clean, scalable web platforms and cross-platform mobile apps — from architecture and UI/UX to production deployment.",
  aboutBio:
    "Frontend & MERN-stack developer and technical instructor who builds real-world web and mobile applications. Combines hands-on full-stack and React Native development with experience managing IT infrastructure and mentoring aspiring developers. Focused on shipping clean, scalable, user-centered products.",
  location: "Kahna Nau, Lahore, Pakistan",
  email: "abdulqayyumwaseemkhan@gmail.com",
  phone: "+92 321 3994490",
  whatsappUrl: "https://wa.me/923213994490",
  linkedinUrl: "https://www.linkedin.com/in/abdul-qayyum-waseem-khan-027663335",
  githubUrl: "https://github.com/abdulqayyumwaseemkhan",
  cvUrl: "https://drive.google.com/file/d/1Q4r-vA-4sybihBhUDTvTWoYcJASh4W0D/view?usp=sharing",
  portfolioUrl: "https://abdulqayyum-portfolio.vercel.app",
  profileImage: profileImg,
  interests: ["Cricket", "Badminton", "Teaching"],
};

export const experienceData = [
  {
    role: "Web & Mobile App Developer",
    company: "Mustaqeem Farms & Tech Pvt Ltd",
    location: "Lahore",
    period: "Jun 2026 – Present",
    highlights: [
      "Develop web and mobile applications for the company",
      "Handle project coordination alongside development",
      "Deploy and manage GhallaMandi, a system-based software product",
    ],
  },
  {
    role: "Web & IT Manager (Full-Stack)",
    company: "Mohammadan Group of Institutes",
    location: "Lahore",
    period: "Dec 2024 – Oct 2026",
    highlights: [
      "Managed the institute’s complete web and IT infrastructure end to end",
      "Developed and maintained websites and internal digital platforms",
      "Handled system administration, technical support, and IT operations",
    ],
  },
  {
    role: "Frontend Development Mentor",
    company: "Banoqabil",
    location: "Lahore",
    period: "Jun 2024 – Present",
    highlights: [
      "Teach HTML, CSS, JavaScript, and React JS through a project-based curriculum",
      "Guide students on real-world projects, portfolios, and freelancing skills",
    ],
  },
  {
    role: "Independent MERN Stack & React Native Developer",
    company: "Self-Employed",
    location: "Lahore",
    period: "2023 – Present",
    highlights: [
      "Build MERN web applications and React Native mobile apps for clients and personal projects",
      "Design modern, responsive, and user-focused UI/UX",
    ],
  },
];

export const educationData = [
  {
    degree: "BS Computer Science",
    institution: "Lahore Leads University, City Campus",
    period: "2022 – 2026",
  },
  {
    degree: "Intermediate (ICS)",
    institution: "Govt. Khawaja Rafique Shaheed College, Lahore",
    period: "2018 – 2020",
  },
  {
    degree: "Matriculation",
    institution: "Govt. Model High School, Kahna Nau, Lahore",
    period: "2016 – 2018",
  },
];

export const languagesData = [
  { name: "Urdu", level: "Native / Bilingual" },
  { name: "English", level: "Professional Working Proficiency" },
];

export const skillGroups = [
  {
    category: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Bootstrap 5", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "MongoDB", "SQL", "SQLite"],
  },
  {
    category: "Mobile",
    skills: ["React Native"],
  },
  {
    category: "Tools & Other",
    skills: ["Git & GitHub", "Vercel", "MS Office", "Graphic Design", "Video Editing"],
  },
];

export const featuredProjects = [
  {
    id: "doodiya",
    title: "Doodiya",
    stackLabel: "MERN + REACT NATIVE",
    status: "Live on Google Play Store",
    description:
      "Cross-platform milk management app that automates accounting. Live on Google Play Store.",
    url: "https://play.google.com/store/apps/details?id=com.mustaqeemfarms.doodiya&hl=en",
    urlLabel: "View on Play Store",
    image: doodiyaLogo,
    isLogo: true,
    tags: ["React Native", "MERN Stack", "Accounting Automation", "Play Store"],
  },
  {
    id: "createxcore",
    title: "CreatexCore.com",
    stackLabel: "MERN STACK",
    status: "Live Web Platform",
    description:
      "Resume and cover letter builder with AI CV generator, image tools, and PDF tools.",
    url: "https://createxcore.com",
    urlLabel: "Visit CreatexCore.com",
    image: createxcoreImg,
    isLogo: false,
    tags: ["MERN Stack", "AI CV Generator", "Image Tools", "PDF Tools"],
  },
  {
    id: "mustaqeemfarms",
    title: "MustaqeemFarms.com",
    stackLabel: "MERN STACK",
    status: "Live Web Platform",
    description:
      "Web platform for Mustaqeem Farms & Tech, with integrated blogging/news.",
    url: "https://mustaqeemfarms.com",
    urlLabel: "Visit MustaqeemFarms.com",
    image: mustaqeemfarmsImg,
    isLogo: false,
    tags: ["MERN Stack", "Web Platform", "Blogging & News"],
  },
];

export const otherProjects = [
  {
    id: "pvs",
    title: "PVS – Professional Video Studio",
    stackLabel: "ANDROID APP",
    filterTypes: ["Mobile", "In Progress"],
    status: "Launching Soon",
    description:
      "Offline video editing app with multi-layer timeline, transitions, and up to 4K export. Launching soon.",
    url: "https://pvs.createxcore.com",
    image: pvsImg,
    badgeLogo: pvsLogo,
    isLogo: false,
    placeholderCode: "PVS",
  },
  {
    id: "banoqabil-lms",
    title: "BanoQabil LMS",
    stackLabel: "WEB APP",
    filterTypes: ["Web"],
    status: "Live",
    description: "Student management portal for BanoQabil.",
    url: "https://bql.createxcore.com",
    image: bqlImg,
    placeholderCode: "BQL LMS",
  },
  {
    id: "nsct-prepmaster",
    title: "NSCT PrepMaster",
    stackLabel: "WEB APP",
    filterTypes: ["Web"],
    status: "Live",
    description:
      "Preparation portal for the HEC NSCT test: MCQ bank, timed mock tests, and analytics.",
    url: "https://nsct.createxcore.com",
    image: nsctImg,
    placeholderCode: "NSCT",
  },
  {
    id: "ghallamandi",
    title: "GhallaMandi",
    stackLabel: "SOFTWARE",
    filterTypes: ["Web", "In Progress"],
    status: "In Progress",
    description:
      "System-based software; ongoing development, deployment, and management.",
    url: null,
    image: null,
    placeholderCode: "GM",
  },
  {
    id: "style-and-purse",
    title: "Style & Purse",
    stackLabel: "MERN STACK",
    filterTypes: ["Web"],
    status: "Live",
    description:
      "E-commerce store for designer handbags, footwear, and accessories.",
    url: "https://style-end-purse-store-bk32.vercel.app",
    image: styleEndImg,
    badgeLogo: styleEndLogo,
    isLogo: false,
  },
  {
    id: "kissanparts",
    title: "KissanParts.pk",
    stackLabel: "MERN STACK",
    filterTypes: ["Web", "In Progress"],
    status: "In Progress",
    description:
      "Agriculture e-commerce platform for farming parts and supplies.",
    url: null,
    image: kissanpartsImg,
    isLogo: false,
  },
  {
    id: "livestock",
    title: "Livestock Management System",
    stackLabel: "REACT NATIVE",
    filterTypes: ["Mobile", "In Progress"],
    status: "In Progress",
    description:
      "Mobile app that helps farmers record and manage livestock data.",
    url: null,
    image: livestockImg,
    isLogo: false,
  },
  {
    id: "hyper-care-ai",
    title: "Hyper Care AI",
    stackLabel: "REACT NATIVE",
    filterTypes: ["Mobile"],
    status: "Mobile App",
    description:
      "AI-based healthcare mobile app for accessible health solutions.",
    url: null,
    image: hypercareImg,
    isLogo: false,
  },
  {
    id: "mcc-college",
    title: "MCC College Website",
    stackLabel: "WEB",
    filterTypes: ["Web"],
    status: "Live",
    description:
      "Informational website for an educational institute (MERN Stack).",
    url: "https://mccollege.vercel.app",
    image: mccollegeImg,
    isLogo: false,
  },
  {
    id: "fixonic",
    title: "Fixonic Web App",
    stackLabel: "REACT JS",
    filterTypes: ["Web"],
    status: "Live",
    description:
      "Modern, responsive, component-driven web application.",
    url: "https://fixonic.vercel.app",
    image: fixonicImg,
    isLogo: false,
  },
];
