// ============================================================
// data.ts — Portfolio content data
// ============================================================
import type { Project, Skill, Experience, Testimonial, Service } from "./types";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Ecommerce website",
    category: "web",
    description:
      "A real-time cloud infrastructure management platform with live metrics, alerting, and one-click deployments.",
    longDescription:
      "NebulaOS is a comprehensive cloud management dashboard built for DevOps teams. It features real-time WebSocket-powered metrics, intelligent alerting systems, automated deployment pipelines, and multi-cloud support for AWS, GCP, and Azure. The system handles thousands of concurrent connections and processes millions of data points per minute.",
    techStack: [
      "HTML",
      "TypeScript",
      "Node.js",
      "WebSocket",
      "PostgreSQL",
      "CSS",
      "Docker",
    ],
    imgurl: "assets/logo-icon.png",
    liveUrl: "https://d-fashionhub.netlify.app/",
    githubUrl: "https://github.com/DIPESH-THADA/Ecommerce-website",
    featured: true,
  },
  {
    id: 2,
    title: "Prism UI Library",
    category: "ui",
    description:
      "A comprehensive design system and component library with 120+ accessible, themeable React components.",
    longDescription:
      "Prism is a full-scale design system built with accessibility and customization at its core. It includes 120+ components, a rich token system, dark mode support, RTL compatibility, and comprehensive documentation built with Storybook. Used by 50+ projects internally.",
    techStack: [
      "javascript",
      "TypeScript",
      "Webpack",
      "HTML",
      "CSS-in-JS",
      "Rollup",
    ],
    imgurl: "assets/IHG-Logo.jpg",
    liveUrl: "https://stellar-croissant-75f1d3.netlify.app/",
    githubUrl: "https://github.com/DIPESH-THADA/IHG-HOTEL-WEBSITE",
    featured: true,
  },
  {
    id: 3,
    title: "FlowState App",
    category: "app",
    description:
      "A cross-platform productivity app helping developers enter deep focus through AI-powered task prioritization.",
    longDescription:
      "FlowState uses machine learning to analyze your work patterns and suggest optimal focus sessions. It integrates with GitHub, Jira, Linear, and Notion to aggregate tasks and automatically prioritize them based on deadlines, dependencies, and your energy levels throughout the day.",
    techStack: [
      "React Native",
      "TypeScript",
      "Python",
      "FastAPI",
      "TensorFlow",
      "SQLite",
    ],
    imgurl: "assets/logo-icon.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    id: 4,
    title: "Vesper E-Commerce",
    category: "web",
    description:
      "A luxury fashion e-commerce platform with AR try-on, 3D product viewer, and personalized recommendations.",
    longDescription:
      "Vesper is a high-end fashion platform that pushes the boundaries of online shopping. Features include WebGL-powered 3D product visualization, AR try-on via device camera, AI-driven personalization engine, and a seamless checkout flow with 15+ payment methods. Processes $2M+ in monthly revenue.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "Stripe",
      "Algolia",
      "PostgreSQL",
      "Redis",
    ],
    imgurl: "assets/logo-icon.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    id: 5,
    title: "Solaris Analytics",
    category: "web",
    description:
      "A data visualization platform for business intelligence with interactive charts, custom reports, and team collaboration.",
    longDescription:
      "Solaris transforms raw data into actionable insights through beautiful, interactive visualizations. Supports 20+ chart types, custom SQL queries, scheduled reports, and real-time collaboration. Connects to 30+ data sources including databases, APIs, and spreadsheets.",
    techStack: [
      "Vue.js",
      "TypeScript",
      "D3.js",
      "Python",
      "Pandas",
      "ClickHouse",
    ],
    imgurl: "assets/logo-icon.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    id: 6,
    title: "Pulse Mobile",
    category: "app",
    description:
      "A health & fitness tracking app with AI-powered workout plans, nutrition tracking, and wearable integration.",
    longDescription:
      "Pulse is a holistic health companion that syncs with Apple Watch, Fitbit, and Garmin devices to provide a unified view of your health data. Features AI-generated workout plans that adapt to your progress, detailed nutrition tracking with barcode scanning, sleep analysis, and guided meditation sessions.",
    techStack: [
      "Flutter",
      "Dart",
      "Firebase",
      "TensorFlow Lite",
      "HealthKit",
      "GraphQL",
    ],
    imgurl: "assets/logo-icon.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
];

export const SKILLS: Skill[] = [
  // Frontend
  {
    name: "TypeScript",
    icon: "🔷",
    level: "Expert",
    percentage: 95,
    category: "frontend",
  },
  {
    name: "React / Next.js",
    icon: "⚛️",
    level: "Expert",
    percentage: 93,
    category: "frontend",
  },
  {
    name: "Vue.js",
    icon: "💚",
    level: "Advanced",
    percentage: 80,
    category: "frontend",
  },
  {
    name: "CSS / SCSS",
    icon: "🎨",
    level: "Expert",
    percentage: 92,
    category: "frontend",
  },
  {
    name: "HTML5 / A11y",
    icon: "📄",
    level: "Expert",
    percentage: 96,
    category: "frontend",
  },
  {
    name: "Three.js / WebGL",
    icon: "🎲",
    level: "Intermediate",
    percentage: 65,
    category: "frontend",
  },

  // Backend
  {
    name: "Node.js",
    icon: "💚",
    level: "Expert",
    percentage: 90,
    category: "backend",
  },
  {
    name: "Python",
    icon: "🐍",
    level: "Advanced",
    percentage: 82,
    category: "backend",
  },
  {
    name: "PostgreSQL",
    icon: "🐘",
    level: "Advanced",
    percentage: 78,
    category: "backend",
  },
  {
    name: "GraphQL",
    icon: "🔺",
    level: "Advanced",
    percentage: 75,
    category: "backend",
  },
  {
    name: "Redis",
    icon: "🔴",
    level: "Intermediate",
    percentage: 68,
    category: "backend",
  },
  {
    name: "REST APIs",
    icon: "🔌",
    level: "Expert",
    percentage: 94,
    category: "backend",
  },

  // Tools
  {
    name: "Git / GitHub",
    icon: "🐙",
    level: "Expert",
    percentage: 96,
    category: "tools",
  },
  {
    name: "Docker",
    icon: "🐳",
    level: "Advanced",
    percentage: 80,
    category: "tools",
  },
  {
    name: "Webpack / Vite",
    icon: "📦",
    level: "Advanced",
    percentage: 82,
    category: "tools",
  },
  {
    name: "Figma",
    icon: "🎭",
    level: "Advanced",
    percentage: 78,
    category: "tools",
  },
  {
    name: "AWS / Cloud",
    icon: "☁️",
    level: "Intermediate",
    percentage: 65,
    category: "tools",
  },
  {
    name: "CI/CD",
    icon: "🚀",
    level: "Advanced",
    percentage: 76,
    category: "tools",
  },
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Senior Frontend Engineer",
    company: "Vercel",
    period: "2023 – Present",
    description:
      "Leading frontend development for the Next.js dashboard and analytics platform. Architected a component library serving 2M+ developers, improved Core Web Vitals scores by 40%, and mentored a team of 6 engineers.",
    tags: ["React", "TypeScript", "Next.js", "Design Systems"],
    type: "work",
  },
  {
    role: "Full Stack Developer",
    company: "Linear",
    period: "2021 – 2023",
    description:
      "Built real-time collaboration features for the project management platform used by 10,000+ engineering teams. Developed the live presence system, custom rich-text editor, and the keyboard-first navigation framework.",
    tags: ["TypeScript", "React", "Node.js", "WebSocket", "Electron"],
    type: "work",
  },
  {
    role: "Frontend Developer",
    company: "Framer",
    period: "2019 – 2021",
    description:
      "Worked on the visual design tool's canvas rendering engine and plugin ecosystem. Implemented WebGL-based rendering optimizations that improved performance by 3x for complex documents.",
    tags: ["TypeScript", "WebGL", "Canvas API", "React"],
    type: "work",
  },
  {
    role: "BSc Computer Science",
    company: "UC Berkeley",
    period: "2015 – 2019",
    description:
      'Graduated with honors. Focused on Human-Computer Interaction, Computer Graphics, and Distributed Systems. Thesis on "Real-time Collaborative Editing in Browser Environments."',
    tags: ["HCI", "Algorithms", "Systems", "Research"],
    type: "education",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Chen",
    role: "Head of Product",
    company: "Linear",
    text: "Working with Alex was transformative for our team. The keyboard navigation system they built became the foundation of our entire product. A rare combination of deep technical skill and product instinct.",
    rating: 5,
    avatar: "👩‍💼",
  },
  {
    name: "Marcus Williams",
    role: "CTO",
    company: "NebulaCloud",
    text: "Alex shipped our entire dashboard in 6 weeks, solo. The code quality was exceptional — clean architecture, comprehensive tests, and performance that exceeded our expectations. Would hire again in a heartbeat.",
    rating: 5,
    avatar: "👨‍💻",
  },
  {
    name: "Priya Patel",
    role: "Design Lead",
    company: "Figma",
    text: "I've collaborated with many developers but few who genuinely care about design at the level Alex does. They pushed back on my own ideas when the UX wasn't right, always advocating for the end user.",
    rating: 5,
    avatar: "👩‍🎨",
  },
  {
    name: "James Okafor",
    role: "Founder",
    company: "Vesper",
    text: "Our conversion rate increased 28% after Alex redesigned our checkout flow. Deep understanding of both the technical constraints and business goals. A true full-stack problem solver.",
    rating: 5,
    avatar: "🧑‍💼",
  },
];

export const SERVICES: Service[] = [
  {
    icon: "🌐",
    title: "Web Development",
    description:
      "Full-stack web applications built with modern frameworks, optimized for performance, SEO, and scalability.",
    features: [
      "React / Next.js / Vue",
      "Node.js & REST/GraphQL APIs",
      "Database design & optimization",
      "Cloud deployment (AWS, Vercel)",
    ],
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "User-centered interface design that balances aesthetics with functionality. From wireframes to production-ready design systems.",
    features: [
      "Design systems & component libraries",
      "Figma prototyping",
      "Accessibility audits (WCAG 2.1)",
      "User research & testing",
    ],
  },
  {
    icon: "📱",
    title: "Mobile Development",
    description:
      "Cross-platform mobile apps with native performance. React Native and Flutter for iOS and Android.",
    features: [
      "React Native & Flutter",
      "App Store deployment",
      "Offline-first architecture",
      "Push notifications & deep linking",
    ],
  },
  {
    icon: "⚡",
    title: "Performance Optimization",
    description:
      "Diagnose and eliminate bottlenecks. Turn slow apps into fast, delightful experiences that users love.",
    features: [
      "Core Web Vitals optimization",
      "Bundle analysis & code splitting",
      "Rendering performance profiling",
      "CDN & caching strategies",
    ],
  },
  {
    icon: "🔒",
    title: "Security Auditing",
    description:
      "Identify vulnerabilities, implement best practices, and help your team build security-first applications.",
    features: [
      "OWASP vulnerability scanning",
      "Authentication & authorization",
      "API security hardening",
      "Dependency auditing",
    ],
  },
  {
    icon: "🤝",
    title: "Technical Consulting",
    description:
      "Architecture reviews, technology stack decisions, team scaling advice, and code quality improvement plans.",
    features: [
      "Architecture planning",
      "Tech stack evaluation",
      "Code review & refactoring",
      "Engineering team mentorship",
    ],
  },
];
