// Central content data for Jayamurugan Balaji's portfolio
// Update this file to change profile information across the entire site

export const profile = {
  name: "Jayamurugan Balaji",
  nickname: "JM",
  initials: "JM",
  role: "Aspiring Full Stack Developer",
  roleLabel: "Information Technology Student | Aspiring Full Stack Developer",
  college: "Knowledge Institute of Technology (KIOT)",
  degree: "B.Tech Information Technology",
  batch: "2025–2029",
  location: "Tamil Nadu, India",
  email: "jayamuruganbalaji26@gmail.com",
  linkedin: "www.linkedin.com/in/jayamurugan-balaji",
  github: "https://github.com/Jayamurugan-26",
  resume: "/Jayamurugan_Balaji_Resume.pdf",
  availability: "Open to Internship Opportunities",
  tagline:
    "I build practical, user-focused web applications using modern technologies. Passionate about clean code, continuous learning, and turning ideas into reality.",
  bio: [
    "I am a second-year B.Tech Information Technology student at Knowledge Institute of Technology, driven by a genuine curiosity for how the web works. I spend my time learning full-stack development—writing clean frontend interfaces with React and Next.js, while exploring backend systems with Node.js and Express.",
    "I enjoy solving real-world problems through code and believe in building projects that are practical and meaningful. Whether it is an AI-assisted tool or an IoT device, I approach every project with the goal of learning something valuable along the way.",
  ],
  stats: [
    { label: "Projects Built", value: 4, suffix: "+" },
    { label: "Technologies Learned", value: 12, suffix: "+" },
    { label: "Internship", value: 1, suffix: "" },
    { label: "Batch Year", value: 2025, suffix: "" },
  ],
};

export const technologies = [
  { name: "React", category: "frontend" },
  { name: "C", category: "General-purpose" },
  { name: "C++", category: "General-purpose" },
  { name: "Python", category: "General-purpose" },
  { name: "Next.js", category: "frontend" },
  { name: "HTML", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "MongoDB", category: "database" },
  { name: "MySQL", category: "database" },
  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
];

export const skillCategories = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "TypeScript"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
    {
    label: "General-Purpose Programming",
    items: ["C", "C++", "Python"],
  },
  {
    label: "Database",
    items: ["MongoDB", "MySQL"],
  },
  {
    label: "Tools & Others",
    items: ["Git", "GitHub", "VS Code", "Vite", "Arduino IDE", "Matplotlib"],
  },
];

export interface JourneyImage {
  src: string;
  caption?: string;
}

export interface JourneyEntry {
  type: string;
  category: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  detailedDescription?: string;
  link: string | null;
  images?: JourneyImage[];
}

export const journey: JourneyEntry[] = [
  {
    type: "education",
    category: "Education",
    title: "B.Tech Information Technology",
    organization: "Knowledge Institute of Technology (KIOT)",
    location: "Salem, Tamil Nadu",
    period: "2025 – 2029",
    description:
      "Pursuing a four-year undergraduate degree in Information Technology. Actively exploring full-stack web development, IoT, and software engineering fundamentals alongside my coursework.",
    detailedDescription:
      "Knowledge Institute of Technology (KIOT) is an autonomous institution affiliated with Anna University. My coursework covers data structures, algorithms, computer networks, database systems, and software engineering. Beyond academics, I actively work on personal projects to apply what I learn in real-world scenarios.",
    link: null,
    images: [
      // Add your college photos here — example:
      // { src: "/images/journey/education/college-campus.jpg", caption: "KIOT Campus" },
    ],
  },
  {
    type: "internship",
    category: "Internship",
    title: "Web Development Intern",
    organization: "Thiranex",
    location: "Remote",
    period: "10 Jun 2026 to 09 Jul 2026",
    description:
      "Completed a web development internship where I worked on building and improving web interfaces. Gained hands-on experience with modern frontend tools and development workflows.",
    detailedDescription:
      "During my one-month internship at Thiranex, I contributed to real client-facing web projects. I worked with the development team to implement UI components, debug layout issues, and improve page performance. This experience gave me valuable exposure to professional development workflows, code reviews, and collaborative version control using Git.",
    link: null,
    images: [
      // Add your internship certificate or workspace photos here — example:
      // { src: "/images/journey/internship/certificate.jpg", caption: "Internship Certificate — Thiranex" },
    ],
  },
  {
    type: "project",
    category: "Project",
    title: "ResumeAI — AI Resume Builder",
    organization: "Personal Project",
    location: "Full Stack",
    period: "2026",
    description:
      "Developed an AI-assisted resume builder with user authentication and resume creation workflow using the MERN stack with React and Vite.",
    detailedDescription:
      "ResumeAI is a full-stack web application that guides users through building a professional resume step by step. Features include user authentication (JWT), a multi-step resume editor, template-based PDF generation, and MongoDB-backed data persistence. The AI suggestion layer (in development) will help users improve their bullet points and summaries. Built with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB.",
    link: null,
    images: [
      // Add your project screenshots here — example:
      // { src: "/images/journey/projects/resumeai/dashboard.png", caption: "ResumeAI Dashboard" },
      // { src: "/images/journey/projects/resumeai/editor.png", caption: "Resume Editor View" },
    ],
  },
  {
    type: "project",
    category: "Project",
    title: "HomeHive — Smart Home Service Platform",
    organization: "Personal Project",
    location: "Full Stack",
    period: "2026",
    description:
      "Built a smart home-service booking and maintenance management platform featuring provider matching, booking management, and a Digital Home Service Passport concept.",
    detailedDescription:
      "HomeHive connects homeowners with verified service providers for maintenance and repair work. Key features include a provider matching engine, booking and scheduling management, a Digital Home Service Passport for maintenance history, and dual dashboards for homeowners and providers. The platform is built with the MERN stack and focuses on a clean, trust-building user experience.",
    link: null,
    images: [
      // Add your project screenshots here — example:
      // { src: "/images/journey/projects/homehive/home.png", caption: "HomeHive Landing Page" },
      // { src: "/images/journey/projects/homehive/booking.png", caption: "Booking Flow" },
    ],
  },
  {
    type: "project",
    category: "Project",
    title: "Automatic Pet Feeder (IoT)",
    organization: "Personal Project",
    location: "IoT / Hardware",
    period: "2026",
    description:
      "Designed and assembled an IoT-based automatic pet feeding system using ESP32, RTC module, servo motor, and HX711 load cell for accurate portion control.",
    detailedDescription:
      "This hardware project involved designing and assembling a fully functional automatic pet feeder from scratch. The system uses an ESP32 as the main controller, an RTC module for precise feeding schedules, a servo motor for the dispensing mechanism, and an HX711 load cell to measure food weight for accurate portion control. Programmed in C++ using Arduino IDE and tested with real feeding scenarios.",
    link: null,
    images: [
      // Add your prototype photos here — example:
      // { src: "/images/journey/projects/petfeeder/assembled.jpg", caption: "Assembled Prototype" },
      // { src: "/images/journey/projects/petfeeder/circuit.jpg", caption: "Circuit Diagram" },
    ],
  },
  {
    type: "learning",
    category: "Learning",
    title: "Full Stack Development Path",
    organization: "Self-Learning",
    location: "Online",
    period: "2024 – Present",
    description:
      "Continuously building skills through online resources, documentation, and project-based learning. Covered React, Node.js, Express, MongoDB, TypeScript and modern development tools.",
    detailedDescription:
      "My self-learning journey has been driven by curiosity and project-based practice. I work through official documentation, tutorials, and by building real applications. Topics covered include React hooks, Next.js App Router, REST API design, authentication patterns, TypeScript, Tailwind CSS, Framer Motion, and Git workflows. This continuous learning forms the backbone of all my projects.",
    link: null,
    images: [
      // Add certificates, course completions here — example:
      // { src: "/images/journey/learning/react-cert.jpg", caption: "React Course Certificate" },
    ],
  },
];

export interface Project {
  id: string;
  category: string;
  status: "Completed" | "In Development" | "Prototype";
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  color: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: "resumeai",
    category: "AI / Full Stack",
    status: "In Development",
    title: "ResumeAI",
    description:
      "An AI-assisted resume builder that helps users craft professional resumes with guided templates and a clean editing experience.",
    features: [
      "User registration and authentication",
      "Resume creation and editing workflow",
      "Template-based resume layout system",
      "Data persistence with MongoDB",
      "Responsive UI built with React and Tailwind",
      "In development: AI-powered content suggestions",
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    githubUrl: null,
    liveUrl: null,
    color: "#78C6FF",
    icon: "FileText",
  },
  {
    id: "homehive",
    category: "Full Stack",
    status: "In Development",
    title: "HomeHive",
    description:
      "A smart home-service booking and maintenance management platform connecting homeowners with verified service providers.",
    features: [
      "Service provider matching system",
      "Booking and scheduling management",
      "Digital Home Service Passport concept",
      "Provider profile listings",
      "Booking status tracking",
      "User and provider dashboards",
    ],
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: null,
    liveUrl: null,
    color: "#0284C7",
    icon: "Home",
  },
  {
    id: "workload-balancer",
    category: "Academic / Tool",
    status: "Prototype",
    title: "Smart Assignment Workload Balancer",
    description:
      "An academic workload management tool designed to help students plan, prioritize, and distribute their assignment load efficiently.",
    features: [
      "Assignment entry and deadline tracking",
      "Priority-based task organization",
      "Workload distribution visualization",
      "Subject and course categorization",
      "Simple and intuitive interface",
    ],
    technologies: ["React", "JavaScript", "CSS", "LocalStorage"],
    githubUrl: null,
    liveUrl: null,
    color: "#0369A1",
    icon: "BarChart2",
  },
  {
    id: "pet-feeder",
    category: "IoT / Hardware",
    status: "Prototype",
    title: "Automatic Pet Feeder",
    description:
      "An IoT-based automatic pet feeding system that dispenses precise portions of food at scheduled times using embedded hardware.",
    features: [
      "Scheduled feeding using RTC module",
      "Servo motor-controlled dispensing mechanism",
      "HX711 load cell for portion weight measurement",
      "ESP32 microcontroller as the brain",
      "Physical prototype assembled and tested",
    ],
    technologies: ["ESP32", "Arduino IDE", "RTC Module", "Servo Motor", "HX711", "C++"],
    githubUrl: null,
    liveUrl: null,
    color: "#0284C7",
    icon: "Cpu",
  },
];
