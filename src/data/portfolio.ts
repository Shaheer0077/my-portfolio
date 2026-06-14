import { Project, SkillCategory, Experience, Education, Certification, Service, StatCard } from "@/types";

export const personalInfo = {
  name: "Shaheer Afzaal",
  title: "Full Stack MERN Developer",
  shortBio: "I design and build high-performance, responsive web applications with modern technologies. Specializing in the React ecosystem, Node.js, and cloud deployments.",
  longBio: "I am a passionate Full Stack Developer with 1.5+ years of professional experience building scalable web applications. I love solving complex engineering problems and turning ideas into production-ready web apps. My expertise lies in designing robust backend APIs, building elegant and accessible frontend interfaces, and configuring smooth cloud pipelines.",
  email: "shaheerrajpoot07@gmail.com",
  phone: "+92 3078182447",
  location: "Islamabad, Pakistan",
  github: "https://github.com/Shaheer0077",
  linkedin: "https://www.linkedin.com/in/shaheerafzaal/",
  resumeUrl: "/resume/Shaheer Afzaal CV.pdf"
};

export const stats: StatCard[] = [
  { id: "1", value: "1.5+", label: "Years Experience", iconName: "Briefcase" },
  { id: "2", value: "20+", label: "Projects Completed", iconName: "FolderGit2" },
  { id: "3", value: "15+", label: "Happy Clients", iconName: "Users" },
  { id: "4", value: "12+", label: "Technologies Mastered", iconName: "Cpu" }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Redux Toolkit", level: 85 },
      { name: "Framer Motion", level: 80 }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 92 },
      { name: "REST APIs", level: 95 },
      { name: "CodeIgniter-4", level: 95 },
    ]
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", level: 88 },
      { name: "PostgreSQL", level: 80 },
      { name: "MySQL", level: 80 },
      { name: "Mongoose", level: 90 }
    ]
  },
  {
    title: "DevOps & Cloud",
    skills: [
      { name: "Vercel / Netlify", level: 95 },
      { name: "GitHub Actions CI/CD", level: 80 }
    ]
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git & GitHub", level: 92 },
      { name: "Postman", level: 90 },
      { name: "Figma (UI/UX)", level: 75 },
    ]
  }
];

export const experiences: Experience[] = [
  {
    id: "exp1",
    role: "Full Stack MERN Developer",
    company: "WebSphere Innovations",
    location: "Islamabad, Pakistan",
    period: "2025 - Present",
    description: [
      "Developed and maintained scalable MERN stack web applications using React.js, Node.js, Express.js, and MongoDB.",
      "Built secure REST APIs with JWT authentication and integrated frontend with backend services.",
      "Implemented responsive user interfaces using Tailwind CSS and modern React practices.",
      "Collaborated with designers and developers to deliver production-ready applications while optimizing performance and code quality."
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"]
  },
  {
    id: "exp2",
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    location: "Remote",
    period: "2024 - Present",
    description: [
      "Delivered custom business websites and web applications for international clients.",
      "Developed admin dashboards, authentication systems, and REST APIs using the MERN stack.",
      "Converted Figma designs into responsive and pixel-perfect web interfaces.",
      "Provided maintenance, bug fixes, and feature enhancements for existing applications."
    ],
    skills: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"]
  },
  {
    id: "exp3",
    role: "Freelance Lead Generation ",
    company: "Self-Employed",
    location: "Remote",
    period: "2023 - Present",
    description: [
      "Provided lead generation and social media management services for multiple clients.",
      "Built targeted B2B prospect lists using LinkedIn and online research tools.",
      "Managed client communication and delivered remote digital solutions.",
      "Assisted businesses in improving online presence and customer outreach."
    ],
    skills: ["Lead Generation", "LinkedIn", "CRM", "Digital Marketing"]
  }
];

export const projects: Project[] = [
  {
    id: "proj1",
    title: "Plant Disease Detection System",
    description: "AI-powered web application that detects plant diseases from uploaded leaf images.",
    longDescription:
      "Developed a full-stack web application that uses Artificial Intelligence to identify plant diseases through image analysis. Farmers and users can upload plant images and receive disease predictions with relevant information and recommendations. Built with a modern responsive interface and secure backend services.",
    image: "/images/PDDS.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "AI", "Image Processing"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "https://plant-disease-detection-sigma.vercel.app/",
    category: "AI / Full Stack",
    featured: true
  },

  {
    id: "proj2",
    title: "Product Customizer (AI Integrated)",
    description: "AI-powered product customization platform for creating personalized products.",
    longDescription:
      "Built an intelligent product customization platform where users can personalize products using AI-generated designs and text suggestions. Features include live preview, image uploads, customization options, secure authentication, and order management with a responsive user experience.",
    image: "/images/fabricon.png",
    tags: ["React", "Next.js", "Node.js", "MongoDB", "AI", "Tailwind CSS"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "https://fabricon-lac.vercel.app/",
    category: "AI / Full Stack",
    featured: true
  },

  {
    id: "proj3",
    title: "Clinic Management System",
    description: "Complete healthcare management solution for clinics and medical staff.",
    longDescription:
      "Developed a comprehensive clinic management system enabling patient registration, appointment scheduling, doctor management, medical records, billing, and administrative reporting. Implemented secure authentication and role-based access control for different user types.",
    image: "/images/cms.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "",
    category: "Full Stack",
    featured: true
  },

  {
    id: "proj4",
    title: "Vitamin Store E-Commerce",
    description: "Modern e-commerce platform for purchasing health and vitamin products.",
    longDescription:
      "Designed and developed a responsive online vitamin store featuring product catalog management, shopping cart, user authentication, order management, search and filtering, and an intuitive admin dashboard for inventory management.",
    image: "/images/vitamin.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "https://my-vitamin-store.vercel.app/",
    category: "E-Commerce",
    featured: true
  },
  {
    id: "proj5",
    title: "Corporate Financial Website (Surion Financial Group)",
    description: "Developed and enhanced a professional corporate website for a financial services company.",
    longDescription:
      "Worked on the development and improvement of a corporate website for :contentReference[oaicite:0]{index=0}. Focused on building a clean, responsive, and performance-optimized user interface to represent financial services professionally. Implemented modern UI components, improved site structure, and ensured mobile responsiveness and cross-browser compatibility for better user experience.",
    image: "/images/sfg.png",
    tags: ["React", "Next.js", "Tailwind CSS", "Responsive Design", "UI/UX"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "https://surionfinancialgroup.com/",
    category: "Corporate Website",
    featured: true
  }
];

export const services: Service[] = [
  {
    id: "srv1",
    title: "Full Stack Development",
    description: "End-to-end web applications constructed with React/Next.js and secure, scalable Node.js backend architectures.",
    iconName: "Layers"
  },
  {
    id: "srv2",
    title: "React Development",
    description: "Creating highly interactive and performant single-page apps (SPAs) or server-rendered layouts using advanced hooks and state handlers.",
    iconName: "Atom"
  },
  {
    id: "srv3",
    title: "REST API Development",
    description: "Designing structured, documented, and secure RESTful Web APIs using Node.js, Express, and JWT authentication.",
    iconName: "Server"
  },
  {
    id: "srv4",
    title: "Database Design",
    description: "Modeling robust SQL and NoSQL data architectures for fast retrieval speed, high integrity, and query efficiency.",
    iconName: "Database"
  },
  {
    id: "srv5",
    title: "UI Implementation",
    description: "Translating complex design concepts (Figma/Adobe) into responsive, responsive, accessible, pixel-perfect layouts using Tailwind CSS.",
    iconName: "Palette"
  },
  {
    id: "srv6",
    title: "Website Maintenance",
    description: "Optimizing application performance, fixing responsive breakages, updating packages, and verifying security integrity.",
    iconName: "Wrench"
  }
];

export const educationList: Education[] = [
  {
    id: "edu1",
    degree: "Bachelor of Science in Software Engineering",
    institute: "Foundation University School of Science and Technology, Islamabad",
    period: "2021 - 2025",
    description: "Graduated with Honors. Specialized in Software Engineering and Database Systems."
  },
  {
    id: "edu2",
    degree: "Intermediate (Pre-Engineering)",
    institute: "Shaheen Public School & College, Rawalpindi",
    period: "2019 - 2021",
    description: "Completed with outstanding distinctions in Mathematics, Physics, and Computer Science."
  }
];

export const certificationsList: Certification[] = [
  {
    id: "cert1",
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services (AWS)",
    year: "2025",
    url: "https://aws.amazon.com",
    credentialId: "AWS-DEV-99882"
  },
  {
    id: "cert2",
    title: "MongoDB Certified Developer Associate",
    issuer: "MongoDB University",
    year: "2024",
    url: "https://mongodb.com",
    credentialId: "MDB-99018"
  },
  {
    id: "cert3",
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Coursera / Meta",
    year: "2023",
    url: "https://coursera.org",
    credentialId: "META-FED-7728A"
  }
];
