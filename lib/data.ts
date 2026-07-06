// Central content source for the portfolio.
// Edit this file to update copy across the entire site.

export const personal = {
  name: "Amul Dhote",
  initials: "AD",
  titles: ["Full Stack Developer", "AI Developer"],
  location: "Indore, India",
  email: "dhoteamul@gmail.com",
  phone: "+91 7725861779",
  github: "https://github.com/amul0016",
  linkedin: "https://www.linkedin.com/in/amul-dhote-6355a9246/",
  resumeUrl: "/resume.pdf",
  tagline:
    "I build reliable, scalable web applications and AI-powered systems from database to deployment.",
  about:
    "B.Tech Information Technology graduate passionate about full stack development, applied AI, scalable web applications, REST APIs, and problem solving. I enjoy taking a product from schema design to a polished, production-ready interface.",
  siteUrl: "https://amuldhote.dev",
};

export const stats = [
  { label: "Years learning & building", value: "3+" },
  { label: "Projects shipped", value: "5+" },
  { label: "Core languages", value: "6" },
  { label: "CGPA", value: "6.97" },
];

export type SkillGroup = {
  category: string;
  note: string;
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    note: "Core programming foundations",
    skills: [
      { name: "Python", level: 88 },
      { name: "Java", level: 78 },
      { name: "C", level: 72 },
      { name: "SQL", level: 85 },
      { name: "TypeScript", level: 82 },
      { name: "JavaScript", level: 85 },
    ],
  },
  {
    category: "Frontend",
    note: "Interfaces people actually enjoy using",
    skills: [
      { name: "React", level: 88 },
      { name: "Next.js", level: 85 },
      { name: "HTML", level: 92 },
      { name: "CSS", level: 88 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    category: "Backend",
    note: "APIs and services that scale",
    skills: [
      { name: "FastAPI", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "REST API Design", level: 87 },
    ],
  },
  {
    category: "Database",
    note: "Modeling and querying data safely",
    skills: [
      { name: "PostgreSQL", level: 84 },
      { name: "MySQL", level: 78 },
      { name: "Prisma", level: 80 },
    ],
  },
  {
    category: "Tools",
    note: "Daily engineering workflow",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 88 },
      { name: "Docker", level: 72 },
      { name: "Postman", level: 82 },
      { name: "VS Code", level: 95 },
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  features: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "ai-booking-system",
    name: "AI Booking System",
    description:
      "A conversational booking platform where an AI chatbot handles appointment scheduling end to end, backed by role-based access and live availability checks.",
    stack: ["FastAPI", "React", "PostgreSQL"],
    features: [
      "AI chatbot for natural-language booking",
      "Appointment booking workflow",
      "Role-based authentication",
      "REST APIs for all core operations",
      "Real-time slot availability",
    ],
    featured: true,
  },
  {
    id: "ai-hospital-pharmacy",
    name: "AI Hospital Pharmacy Management",
    description:
      "An operations dashboard for hospital pharmacies covering inventory, billing, and suppliers, with AI-driven demand forecasting and expiry alerts.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    features: [
      "Inventory tracking",
      "Billing and invoicing",
      "Supplier management",
      "AI-based demand forecasting",
      "Expiry alerts",
      "Operational dashboard",
      "Returns handling",
    ],
    featured: true,
  },
  {
    id: "spam-email-detection",
    name: "Spam Email Detection",
    description:
      "A machine learning classifier that separates spam from legitimate email using TF-IDF vectorization and supervised classification.",
    stack: ["Python", "Scikit-learn", "NLP"],
    features: [
      "TF-IDF feature extraction",
      "ML-based text classification",
      "Precision/recall evaluation",
    ],
    featured: false,
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  meta: string;
  period: string;
};

export const education: EducationItem[] = [
  {
    degree: "B.Tech, Information Technology",
    institution: "Bansal Institute of Science & Technology",
    meta: "CGPA: 6.97",
    period: "Graduated 2026",
  },
];

export type Certification = {
  name: string;
  issuer: string;
};

export const certifications: Certification[] = [
  { name: "Java (Basic)", issuer: "HackerRank" },
  { name: "Database Management Systems (DBMS)", issuer: "Oracle" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
