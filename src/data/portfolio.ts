export const profile = {
  name: "Premchand Mahanta",
  firstName: "Premchand",
  title: "AI/ML Enthusiast • Data Analytics • Web Developer",
  email: "premchandmahanta2341@gmail.com",
  phone: "+91 7981645236",
  location: "Hyderabad, India",
  github: "https://github.com/Prem650",
  linkedin: "https://www.linkedin.com/in/premchand-mahanta-a4184a30a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  resumeUrl: "/Premchand_Mahanta_Resume.pdf", // place your PDF in /public
  intro:
    "B.Tech Computer Science student at GITAM University, Hyderabad. I build intelligent systems with Python and modern web stacks — turning messy data into clear decisions and shipping clean, useful products.",
  about:
    "I'm a 3rd-year CSE student passionate about the intersection of machine learning, data analytics, and the web. I enjoy reducing complex problems into elegant pipelines: collecting data, modelling it carefully, and shipping it behind interfaces people actually want to use. I'm currently sharpening my skills through internships, hackathons, and open-source projects — looking for roles where I can learn fast and contribute real value.",
  typed: [
    "AI / ML Engineer in the making.",
    "Data Analytics enthusiast.",
    "Full-Stack Web Developer.",
    "Hackathon builder & lifelong learner.",
  ],
};

export const education = [
  {
    school: "GITAM University, Hyderabad",
    degree: "B.Tech — Computer Science & Engineering",
    period: "2023 — 2027 (3rd Year)",
    grade: "CGPA: 8.11 / 10",
  },
  {
    school: "Class XII — CBSE / State Board",
    degree: "Senior Secondary",
    period: "2022 — 2023",
    grade: "74%",
  },
  {
    school: "Class X",
    degree: "Secondary Education",
    period: "2020 — 2021",
    grade: "76%",
  },
];

export const experience = [
  {
    role: "AI / ML Intern",
    company: "Bharatversity",
    period: "2024 — Present",
    bullets: [
      "Built and evaluated machine learning models on real-world datasets using Python, Scikit-learn and Pandas.",
      "Designed end-to-end ML pipelines: data cleaning, feature engineering, model selection and evaluation.",
      "Collaborated with the team on model deployment workflows and presented insights to stakeholders.",
    ],
  },
  {
    role: "Student Sports Associate",
    company: "GITAM Directorate of Sports",
    period: "2024 — Present",
    bullets: [
      "Coordinated inter-college sports events with 200+ student participants across multiple disciplines.",
      "Managed registrations, scheduling and on-ground logistics, improving event efficiency.",
      "Strengthened communication, leadership and time-management skills under tight deadlines.",
    ],
  },
];

export const skills = [
  {
    category: "Programming",
    items: ["Python", "Java", "C", "SQL"],
  },
  {
    category: "ML & Data",
    items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "EDA"],
  },
  {
    category: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "Flask", "React (Basics)"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "Power BI", "Jupyter", "VS Code", "Excel"],
  },
];

export const projects = [
  {
    title: "Customer Shopping Behavior Analysis",
    description:
      "End-to-end EDA on retail customer data to uncover purchasing patterns, peak hours and segment-wise revenue drivers — visualised through clean, decision-ready dashboards.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Power BI"],
    github: "https://github.com/Prem650",
    accent: "primary" as const,
  },
  {
    title: "Retail Price Prediction",
    description:
      "Regression pipeline that predicts optimal retail prices using historical sales features, with feature engineering and model comparison (Linear, Random Forest, XGBoost).",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    github: "https://github.com/Prem650",
    accent: "accent" as const,
  },
  {
    title: "Insurance Agent System",
    description:
      "Flask-based system for insurance agents to manage policies, customers and claims with role-based access and a clean web interface.",
    tech: ["Python", "Flask", "SQLite", "HTML", "CSS"],
    github: "https://github.com/Prem650",
    accent: "primary" as const,
  },
  {
    title: "Diamond Price Analyzer",
    description:
      "ML model that estimates diamond prices from carat, cut, color, clarity and dimensions — backed by an interactive analyzer and visual insights.",
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    github: "https://github.com/Prem650",
    accent: "accent" as const,
  },
  {
    title: "Bank Management System",
    description:
      "Console-based banking app supporting account creation, deposits, withdrawals, transfers and transaction history with structured OOP design.",
    tech: ["Java", "OOP", "File I/O"],
    github: "https://github.com/Prem650",
    accent: "primary" as const,
  },
];

export const certifications = [
  { title: "Python for Data Science", issuer: "NPTEL / Coursera", year: "2024" },
  { title: "Machine Learning Fundamentals", issuer: "Coursera", year: "2024" },
  { title: "Data Analytics with Power BI", issuer: "Microsoft Learn", year: "2024" },
  { title: "Java Programming", issuer: "HackerRank", year: "2023" },
  { title: "SQL (Intermediate)", issuer: "HackerRank", year: "2024" },
  { title: "Web Development Basics", issuer: "freeCodeCamp", year: "2023" },
];

export const achievements = [
  {
    title: "Hackathon Finalist",
    detail: "Reached the final round of an inter-college hackathon with an AI-powered solution.",
  },
  {
    title: "Academic Excellence",
    detail: "Maintained a CGPA of 8.11 in B.Tech CSE while contributing to extracurriculars.",
  },
  {
    title: "Open-Source Contributor",
    detail: "Active GitHub presence with multiple personal ML and web projects.",
  },
  {
    title: "Sports Leadership",
    detail: "Helped organize multi-discipline university sports events as a Student Associate.",
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
