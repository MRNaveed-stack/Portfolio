export type Category = "Backend" | "DevOps" | "Security" | "Full-stack" | "AI";
export type Project = {
  title: string;
  label: string;
  summary: string;
  detail: string;
  tags: string[];
  categories: Category[];
  color: string;
  visual: "pipeline" | "shield" | "pulse" | "data" | "grid";
  status: string;
  github?: string;
  demo?: string;
  private?: boolean;
  featured?: boolean;
};
const gh = "https://github.com/MRNaveed-stack/";
export const projects: Project[] = [
  {
    title: "LinkPulse",
    label: "Cloud-native full-stack application",
    summary:
      "A developer-first link-in-bio platform with customizable profiles, real-time click analytics and secure authentication.",
    detail:
      "React and TypeScript meet a Go API and PostgreSQL. Infrastructure is defined using Terraform; Docker and GitHub Actions support the AWS ECS Fargate deployment.",
    tags: [
      "Go",
      "React",
      "TypeScript",
      "PostgreSQL",
      "AWS",
      "Terraform",
      "Docker",
    ],
    categories: ["Full-stack", "Backend", "DevOps"],
    color: "lime",
    visual: "pipeline",
    status: "AWS deployed",
    github: gh + "LinkPulse",
    featured: true,
  },
  {
    title: "USOP",
    label: "Unified Security Operations Platform",
    summary:
      "A Linux-focused defensive security console for IDS/IPS alerts, sensor management, rule management and investigation.",
    detail:
      "Built around Snort-based intrusion detection, with a lab-tested prevention workflow and alert investigation. The project explores operational visibility and defensive response.",
    tags: ["Go", "Linux", "Snort", "Network Security", "IDS/IPS"],
    categories: ["Security", "Backend"],
    color: "orange",
    visual: "shield",
    status: "Security lab",
    private: true,
    featured: true,
  },
  {
    title: "AI DevOps & Incident Intelligence",
    label: "Incident intelligence platform",
    summary:
      "Go microservices for log ingestion, incident correlation, asynchronous processing and AI-assisted investigation.",
    detail:
      "A distributed system combining Go, gRPC, Python, FastAPI, PostgreSQL, Redis and a React interface. Gemini assists investigation rather than replacing engineering judgment.",
    tags: ["Go", "gRPC", "Python", "FastAPI", "Redis", "Docker", "Gemini"],
    categories: ["DevOps", "Backend", "AI"],
    color: "blue",
    visual: "pulse",
    status: "In development",
    private: true,
    featured: true,
  },
  {
    title: "Real-time Network Monitoring",
    label: "Infrastructure observability",
    summary:
      "Monitor Windows and Linux agents, ingest telemetry and visualize threshold-based incidents.",
    detail:
      "MongoDB time-series data, live updates and role-based access support a local monitoring environment and synthetic load testing.",
    tags: ["MongoDB", "Linux", "Windows", "SSE", "Observability"],
    categories: ["DevOps", "Security", "Backend"],
    color: "purple",
    visual: "data",
    status: "Lab validated",
    github: gh + "advance-database-real-time-network-monitoring",
    featured: true,
  },
  {
    title: "Go Multi Warehouse Backend",
    label: "Inventory infrastructure",
    summary:
      "Pure Go backend for multi-warehouse inventory, idempotent APIs, workers, Redis and audit logs.",
    detail:
      "JWT/RBAC and PostgreSQL underpin the API, with an EC2 deployment using Nginx and HTTPS.",
    tags: ["Go", "PostgreSQL", "Redis", "EC2", "Nginx"],
    categories: ["Backend", "DevOps"],
    color: "lime",
    visual: "grid",
    status: "AWS deployed",
    github: gh + "go-multi-warehouse-backend",
  },
  {
    title: "Performance Management System",
    label: "Database engineering",
    summary:
      "Enterprise-oriented backend emphasizing optimized SQL procedures and secure API design.",
    detail:
      "Focused on SQL performance profiling and secure backend architecture. The related internship work included SQL query optimization.",
    tags: ["Go", "PostgreSQL", "JWT", "Docker"],
    categories: ["Backend"],
    color: "blue",
    visual: "data",
    status: "Backend project",
    github: gh + "Performance-Management-System",
  },
  {
    title: "Node Secure Backend APIs",
    label: "Authentication lifecycle",
    summary:
      "Secure authentication and protected CRUD APIs with refresh tokens and password resets.",
    detail:
      "Node.js and Express implement credential handling and the full authentication lifecycle with MongoDB.",
    tags: ["Node.js", "Express", "MongoDB", "JWT"],
    categories: ["Backend", "Security"],
    color: "orange",
    visual: "shield",
    status: "Backend project",
    github: gh + "node-secure-backend-api",
  },
  {
    title: "PyMeet",
    label: "Real-time communication",
    summary:
      "Virtual meeting platform bridging Jitsi and custom Firebase signaling.",
    detail:
      "A Python and PyQt client explores web-based video meetings, signaling and real-time communication.",
    tags: ["Python", "PyQt", "Firebase", "WebRTC"],
    categories: ["Full-stack"],
    color: "purple",
    visual: "pulse",
    status: "Application",
    github: gh + "PyMeet-",
  },
  {
    title: "Smart Agriculture System",
    label: "AI-assisted agriculture",
    summary:
      "A concurrent Go backend integrating market data and AI-assisted farming workflows.",
    detail:
      "Combines relational data modeling and Gemini AI with a backend-first design.",
    tags: ["Go", "PostgreSQL", "Gemini"],
    categories: ["Backend", "AI"],
    color: "lime",
    visual: "grid",
    status: "Application",
    github: gh + "Smart-Agriculture-System",
  },
  {
    title: "InfluenceIQ",
    label: "Intelligent matching",
    summary: "Influencer matching system with AI and relational data modeling.",
    detail:
      "Explores matching workflows and information retrieval using Go, PostgreSQL and Gemini.",
    tags: ["Go", "PostgreSQL", "Gemini"],
    categories: ["Backend", "AI"],
    color: "purple",
    visual: "grid",
    status: "Application",
    github: gh + "InfluenceIQ",
  },
  {
    title: "E-Commerce Architecture",
    label: "End-to-end web application",
    summary: "A Node.js backend integrated with a React TypeScript client.",
    detail:
      "Full-stack application demonstrating the connection of API, data and client-facing product experience.",
    tags: ["TypeScript", "Node.js", "PostgreSQL", "React"],
    categories: ["Full-stack", "Backend"],
    color: "blue",
    visual: "pipeline",
    status: "Demo",
    demo: "https://my-e-commerce-z5c4.onrender.com/",
  },
];
export const skills = [
  {
    title: "Backend systems",
    items: [
      "Go / Gin",
      "Node.js / Express",
      "Python",
      "REST APIs",
      "gRPC",
      "WebSockets",
      "Concurrency",
    ],
    icon: "01",
  },
  {
    title: "Cloud & delivery",
    items: [
      "AWS ECS / EC2 / RDS / ECR",
      "Docker",
      "Terraform",
      "GitHub Actions",
      "CI/CD",
      "Linux",
      "Nginx",
      "CloudWatch",
      "IAM / ALB",
    ],
    icon: "02",
  },
  {
    title: "Defensive security",
    items: [
      "Snort IDS/IPS",
      "Alert investigation",
      "JWT / RBAC",
      "Rate limiting",
      "Secure API design",
      "Network monitoring",
    ],
    icon: "03",
  },
  {
    title: "Data engineering",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "SQLite",
      "SQL optimization",
      "Data modeling",
    ],
    icon: "04",
  },
  {
    title: "Frontend & product",
    items: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "Zustand",
      "HTML / CSS",
    ],
    icon: "05",
  },
  {
    title: "AI & tools",
    items: [
      "Gemini AI",
      "FastAPI",
      "Git / GitHub",
      "Postman",
      "VPS hosting",
      "Render",
    ],
    icon: "06",
  },
];
export const credentials = [
  {
    title: "Backend Development Internship",
    issuer: "Smart Fusion Company",
    file: "3.pdf",
  },
  {
    title: "Erasmus+ CATCH_VR Summer School 2026",
    issuer: "GIK Institute",
    file: "catch-vr-certificate.jpeg",
  },
  { title: "Freelance Certified Developer", issuer: "micro1", file: "2.jpg" },
  {
    title: "Python Specialization Capstone",
    issuer: "Coursera",
    file: "1.pdf",
  },
  { title: "AI For Everyone", issuer: "Coursera", file: "4.pdf" },
  {
    title: "Visio Spark Debugging Certificate",
    issuer: "Visio Spark",
    file: "5.jpeg",
  },
];
