/* =============================================================
   PORTFOLIO CONTENT — edit this file to make the site yours.
   Everything on the site (desktop, windows, terminal, recruiter
   mode) is generated from this one object.
   ============================================================= */
window.PORTFOLIO = {
  name: "Emmanuel Asanga",
  handle: "CodeMole",  
  photo: "assets/emma.jpg",           // used in the terminal prompt
  role: "Full-Stack Developer",
  roles: [
    "Java / Spring Boot developer",
    "Full-Stack Developer",
    "React & Node.js Engineer",
    "API & Cloud Builder",
    "Junior DevOps Engineer",
    "Problem Solver",
  ],
  location: "Kumasi, Ghana",
  email: "emmanuelasanga46@gmail.com",
  available: true,                    // shows the "open to opportunities" badge
  tagline:
    "I design and build fast, reliable web applications, from pixel-perfect interfaces to scalable APIs.",
  bio: [
    "I'm a full-stack developer who enjoys turning messy problems into clean, useful products. I work across the whole stack: building responsive interfaces in React, designing REST APIs in Spring Boot and node.js(ExpressJs), and shipping to the cloud with Docker and CI/CD.",
    "I care about readable code, good developer experience and software that feels fast. When I'm not coding, I'm learning something new, contributing to open source or mentoring other developers.",
  ],
  facts: [
    { label: "Based in", value: "Kumasi, Ghana" },
    { label: "Focus", value: "system engineering" },
    { label: "Experience", value: "3+ years" },
    { label: "Learning", value: "System Engineering" },
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/Code-Mole" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/Emmanuel Asanga Atiah" },
    // { label: "X / Twitter", url: "https://x.com/your-username" },
  ],

  skills: {
    Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
    Backend: ["Node.js", "Express", "NestJS", "REST APIs", "Java / Spring Boot"],
    Databases: ["PostgreSQL", "MongoDB", "MySQL", ],
    "Cloud & DevOps": ["Docker", "AWS", "GitHub Actions", "Linux"],
    Practices: ["Testing (Jest, JUnit, Mockito,postman)", "Agile / Scrum", "Clean Architecture", "Git", "CI/CD","GitHub"],
  },

  projects: [
    {
      id: "shopwave",
      name: "ShopWave",
      tagline: "Full-stack e-commerce platform",
      year: "2026",
      role: "Full-stack developer (solo)",
      problem:
        "Small shops needed an affordable online store with inventory, payments and order tracking in one place.",
      description:
        "A complete storefront and admin dashboard with product management, a cart, checkout with test-mode payments, and real-time order status updates.",
      highlights: [
        "Server-side rendered storefront that loads in under 1s",
        "Role-based admin dashboard with sales analytics",
        "Automated tests and CI pipeline on every pull request",
      ],
      tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Stripe"],
      live: "https://example.com",
      github: "https://github.com/your-username/shopwave",
      colors: ["#f59e0b", "#ec4899"],
    },
    {
      id: "taskflow",
      name: "TaskFlow",
      tagline: "Real-time team task manager",
      year: "2026",
      role: "Lead developer, team of 4",
      problem: "Remote teams were losing track of work spread across chats and spreadsheets.",
      description:
        "A Kanban-style collaboration app with live updates, comments, mentions and notifications, so the whole team sees the same board at the same time.",
      highlights: [
        "Live board sync with WebSockets",
        "Drag-and-drop boards with optimistic UI",
        "JWT auth with refresh tokens",
      ],
      tech: ["React", "Express", "Socket.io", "MongoDB", "Redis", "Docker"],
      live: "https://example.com",
      github: "https://github.com/your-username/taskflow",
      colors: ["#22d3ee", "#6366f1"],
    },
    {
      id: "healthbridge",
      name: "HealthBridge API",
      tagline: "Scalable REST API for clinic bookings",
      year: "2025",
      role: "Backend developer",
      problem: "Clinics needed a dependable booking system that didn't double-book doctors.",
      description:
        "A well-documented REST API for appointments, patient records and reminders, built to handle peaks in traffic safely.",
      highlights: [
        "Transactional booking logic that prevents double bookings",
        "OpenAPI docs and 90% test coverage",
        "Containerised and deployed on AWS",
      ],
      tech: ["Java", "Spring Boot", "PostgreSQL", "Docker", "AWS"],
      live: "",
      github: "https://github.com/your-username/healthbridge",
      colors: ["#34d399", "#0ea5e9"],
    },
    {
      id: "devlens",
      name: "DevLens",
      tagline: "GitHub analytics dashboard",
      year: "2025",
      role: "Full-stack developer",
      problem: "Developers wanted a clear picture of their coding activity across repositories.",
      description:
        "A dashboard that pulls data from the GitHub API and turns it into charts of commits, languages and pull-request activity.",
      highlights: [
        "GraphQL queries against the GitHub API",
        "Caching layer that cut API calls by 70%",
        "Interactive charts with dark mode",
      ],
      tech: ["React", "GraphQL", "Node.js", "Redis", "Chart.js"],
      live: "https://example.com",
      github: "https://github.com/your-username/devlens",
      colors: ["#a78bfa", "#f472b6"],
    },
    {
      id: "nomad",
      name: "Nomad Notes",
      tagline: "Offline-first travel journal (PWA)",
      year: "2024",
      role: "Frontend developer",
      problem: "Travellers lose notes and photos when they have no internet connection.",
      description:
        "A progressive web app that works fully offline and syncs entries, photos and map pins when the connection returns.",
      highlights: [
        "Service worker with background sync",
        "IndexedDB storage for offline entries",
        "Installable on mobile and desktop",
      ],
      tech: ["TypeScript", "React", "PWA", "IndexedDB", "Mapbox"],
      live: "https://example.com",
      github: "https://github.com/your-username/nomad-notes",
      colors: ["#fb7185", "#f97316"],
    },
    {
      id: "chatops",
      name: "ChatOps Bot",
      tagline: "AI assistant for dev teams",
      year: "2024",
      role: "Developer",
      problem: "Teams wasted time switching tools to check deploys, logs and tickets.",
      description:
        "A chat bot that answers questions about deployments and tickets, and can trigger CI jobs from a chat channel.",
      highlights: [
        "Integrates GitHub Actions and issue trackers",
        "Natural-language commands",
        "Audit log for every action",
      ],
      tech: ["Node.js", "TypeScript", "REST APIs", "GitHub Actions"],
      live: "",
      github: "https://github.com/your-username/chatops-bot",
      colors: ["#38bdf8", "#22c55e"],
    },
  ],

  experience: [
    
    {
      role: "Software Engineering",
      org: "AmaliTech",
      period: "2026 to present",
      location: "Kumasi, Ghana",
      points: [
        "Completed an intensive System engineering ",
        "Delivered team projects using Agile and Scrum",
        "Practised testing, code review and CI/CD workflows",
      ],
    },
    {
      role: "Full-Stack Developer",
      org: "Botech development Ltd",
      period: "2023 to 2024",
      location: "Sunyani, Ghana",
      points: [
        "Build and maintain customer-facing web apps with React and Node.js",
        "Designed APIs used by thousands of users each day",
        "Cut page load times by 40% with caching and code splitting",
      ],
    },
    {
      role: "Freelance Web Developer",
      org: "Self-employed",
      period: "2023 to 2024",
      location: "Remote",
      points: [
        "Built websites and dashboards for small businesses",
        "Managed projects from requirements to deployment",
      ],
    },
  ],

  education: [
    { title: "BSc Computer Science", org: "University of Energy and Natural Resources", period: "2022 to 2026" },
    { title: "System Engineering", org: "AmaliTech Academy", period: "2026 to 2027" },
    { title: "AWS Certified Cloud Practitioner", org: "Amazon Web Services", period: "2025" },
    { title: "Google Cybersecurity Certificate", org: "Google", period: "2026" },
  ],

  // Put your CV at assets/resume.pdf and set this to "assets/resume.pdf".
  // While it's empty, "Download CV" prints a clean resume you can save as PDF.
  resumeUrl: "assets/Emmanuel_Asanga_Resume.pdf",
};
