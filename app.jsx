/* ---------------------------------------------------------------------- */
/* Lucide Icons — Official pixel-perfect SVG icons                        */
/* ---------------------------------------------------------------------- */

const Lucide = {
  Home: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  Briefcase: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  FolderGit2: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2" />
      <circle cx="13" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
      <circle cx="13" cy="18" r="2" />
      <path d="M13 14v2" />
      <path d="M15 18h1" />
    </svg>
  ),
  Cpu: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
    </svg>
  ),
  Award: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      <circle cx="12" cy="8" r="6" />
    </svg>
  ),
  AtSign: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
    </svg>
  ),
  CheckCircle2: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  CheckCircle: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  ),
  Calendar: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M8 2v4M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  ),
  Folder: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 8 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </svg>
  ),
  FolderOpen: ({ size = 18, strokeWidth = 2, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  ChevronDown: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  ),
  ChevronLeft: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  ),
  ChevronRight: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  ),
  MapPin: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  ExternalLink: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  ),
  ArrowUpRight: ({ size = 18, strokeWidth = 2, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  ),
  Copy: ({ size = 16, strokeWidth = 2, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  ),
  Check: ({ size = 16, strokeWidth = 2.4, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  Search: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  ),
  X: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
  Sparkles: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  ),
  Mail: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  MessageCircle: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  ),
  Layers: ({ size = 18, strokeWidth = 2, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </svg>
  ),
  ArrowRight: ({ size = 16, strokeWidth = 2.25, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  ),
  Sun: ({ size = 20, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  ),
  CloudSun: ({ size = 20, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2m-2.93-7.07-1.41 1.41m-1.71 2.77a4 4 0 0 0-5.47-1.26" />
      <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
    </svg>
  ),
  Cloud: ({ size = 20, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  ),
  CloudRain: ({ size = 20, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path d="M16 14v6M8 14v6M12 16v6" />
    </svg>
  ),
  CloudLightning: ({ size = 20, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" />
      <path d="m13 12-3 5h4l-3 5" />
    </svg>
  ),
  Clock: ({ size = 16, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Wind: ({ size = 15, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
      <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
      <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
    </svg>
  ),
  Droplets: ({ size = 15, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
      <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
    </svg>
  ),
};

/* ---------------------------------------------------------------------- */
/* Data                                                                   */
/* ---------------------------------------------------------------------- */

const WORKFLOW_STEPS = [
  "MEET",
  "PLAN",
  "DESIGN",
  "BUILD",
  "TEST",
  "DEBUG",
  "DEPLOY",
  "MAINTAIN",
];

const FEATURES = [
  {
    icon: <img src="./Image/skills logo/HTML.png" alt="HTML logo" className="tactile-logo" />,
    title: "HTML",
    text: "Building the core structure and semantic framework of web pages to ensure content is accessible, well-organized, and properly interpreted by browsers.",
  },
  {
    icon: <img src="./Image/skills logo/CSS.png" alt="CSS logo" className="tactile-logo" />,
    title: "CSS",
    text: "Designing modern visual layouts, applying custom typography and brand styling, and creating responsive UI interfaces that adapt seamlessly across devices.",
  },
  {
    icon: <img src="./Image/skills logo/JavaScript.png" alt="JavaScript logo" className="tactile-logo" />,
    title: "JAVASCRIPT",
    text: "Implementing dynamic client-side logic, handling user interactions, manipulating the browser DOM, and integrating asynchronous API communication.",
  },
  {
    icon: <img src="./Image/skills logo/REACT.png" alt="React logo" className="tactile-logo" />,
    title: "REACT",
    text: "Developing reusable component-based user interfaces, managing complex frontend state efficiently, and building interactive single-page web applications.",
  },
  {
    icon: <img src="./Image/skills logo/AWS.png" alt="AWS logo" className="tactile-logo" />,
    title: "AWS SERVICES",
    text: "Deploying cloud backend applications, managing database storage, setting up scalable hosting, and configuring secure serverless infrastructure.",
  },
  {
    icon: <img src="./Image/skills logo/FIGMA.png" alt="Figma logo" className="tactile-logo" />,
    title: "FIGMA",
    text: "Creating interactive UI/UX wireframes, building high-fidelity visual prototypes, and collaborating on design systems before frontend implementation.",
  },
  {
    icon: <img src="./Image/skills logo/CANVA.png" alt="Canva logo" className="tactile-logo" />,
    title: "CANVA",
    text: "Designing fast promotional assets, social media graphics, presentation decks, logos, and digital media templates.",
  },
  {
    icon: <img src="./Image/skills logo/NOTION.png" alt="Notion logo" className="tactile-logo" />,
    title: "NOTION",
    text: "Centralizing project documentation, managing workflow roadmaps, tracking task backlogs, and maintaining personal or team knowledge bases.",
  },
  {
    icon: <img src="./Image/skills logo/6315b42d3c13ed16eef7662b_cloudflare.png" alt="Cloudflare logo" className="tactile-logo" />,
    title: "CLOUDFLARE",
    text: "Deploying full-stack edge apps and APIs with Cloudflare Workers, managing D1 serverless SQL databases, and configuring fast global routing.",
  },
  {
    icon: <img src="./Image/skills logo/fast-api-logo.png" alt="FastAPI logo" className="tactile-logo" />,
    title: "FASTAPI",
    text: "Building high-performance Python REST APIs and AI inference backends with automatic OpenAPI schemas and strict Pydantic validation.",
  },
  {
    icon: <img src="./Image/skills logo/postgresql.png" alt="PostgreSQL logo" className="tactile-logo" />,
    title: "POSTGRESQL",
    text: "Designing relational database schemas, indexing structured datasets, and managing transactional queries for production web apps.",
  },
  {
    icon: <img src="./Image/skills logo/Vercel-Logo.jpg" alt="Vercel logo" className="tactile-logo" />,
    title: "VERCEL",
    text: "Shipping modern React and frontend builds with instant preview deployments, edge caching, and automated Git CI/CD pipelines.",
  },
  {
    icon: <img src="./Image/skills logo/render-logo-png_seeklogo-532232.png" alt="Render logo" className="tactile-logo" />,
    title: "RENDER",
    text: "Hosting Python APIs, background services, and managed cloud web applications with zero-downtime deployments.",
  },
  {
    icon: <img src="./Image/skills logo/Google-Antigravity-Logo.webp" alt="Google Antigravity logo" className="tactile-logo tactile-logo--dark" />,
    title: "ANTIGRAVITY",
    text: "Accelerating full-stack development, UI iteration, and automated debugging workflows inside the agentic IDE environment.",
  },
  {
    icon: <img src="./Image/skills logo/Lucid_Software_Logo.jpg" alt="Lucid Software logo" className="tactile-logo" />,
    title: "LUCID",
    text: "Mapping system architecture diagrams, database entity relationships, user flows, and engineering specifications visually.",
  },
];

const CONSOLE_POINTS = [
  "Upload a specimen image to detect and classify waste",
  "Capture and identify objects in real time",
  "Review detection labels and confidence scores in one view",
];

const CERTIFICATIONS = [
  {
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    date: "Credly Verified Badge",
    category: "AI & Cloud",
    kind: "badge",
    badge: "./Image/certificates/aws-certified-ai-practitioner.png",
    alt: "AWS Certified AI Practitioner badge",
    description:
      "Validates practical cloud and machine learning skills in generative AI, foundation models, and responsible AI deployment on AWS.",
    url: "https://www.credly.com/badges/fd0983ce-4b73-4f33-835c-2c7e44f59b56/public_url",
    verifyLabel: "Verify on Credly",
  },
  {
    title: "IT Specialist - Data Analytics",
    issuer: "Certiport",
    date: "Credly Verified Badge",
    category: "Data & ML",
    kind: "badge",
    badge: "./Image/certificates/it-specialist-data-analytics.png",
    alt: "IT Specialist - Data Analytics badge",
    description:
      "Validates core proficiency in analyzing, transforming, and visualizing data to extract actionable insights using industry-standard tools.",
    url: "https://www.credly.com/badges/913ff2ea-9769-4aa3-ac44-a5ede8eb4871/public_url",
    verifyLabel: "Verify on Credly",
  },
  {
    title: "Microsoft Office Specialist: Excel Associate (Office 2019)",
    issuer: "Microsoft",
    date: "Credly Verified Badge",
    category: "Systems & Tools",
    kind: "badge",
    badge: "./Image/certificates/microsoft-office-specialist-excel-associate-office-2019.png",
    alt: "Excel Associate badge",
    description:
      "Validates foundational expertise in creating, managing, and structuring Excel worksheets, formulas, functions, and data visualizations.",
    url: "https://www.credly.com/badges/007148c5-3809-4ba8-a294-575542d90652/public_url",
    verifyLabel: "Verify on Credly",
  },
  {
    title: "Foundations of User Experience (UX) Design",
    issuer: "Google · Coursera",
    date: "Jul 10, 2025",
    category: "UX Design",
    kind: "certificate",
    badge: "./Image/certificates/Foundations of User Experience (UX) Design.jpg",
    alt: "Foundations of User Experience (UX) Design certificate",
    description:
      "Covers foundational UX principles, user-centered design frameworks, accessibility, and the end-to-end product design lifecycle.",
    url: "https://coursera.org/verify/MIJ3KP5XFDBX",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Start the UX Design Process: Empathize, Define, and Ideate",
    issuer: "Google · Coursera",
    date: "Jul 10, 2025",
    category: "UX Design",
    kind: "certificate",
    badge: "./Image/certificates/Start the UX Design Process Empathize Define and Ideate.jpg",
    alt: "Start the UX Design Process certificate",
    description:
      "Focuses on user empathy maps, personas, problem statements, competitive audits, and rapid ideation for digital interfaces.",
    url: "https://coursera.org/verify/ZSZ1GYOOLKLK",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Conduct UX Research and Test Early Concepts",
    issuer: "Google · Coursera",
    date: "Jul 10, 2025",
    category: "UX Design",
    kind: "certificate",
    badge: "./Image/certificates/Conduct UX Research and Test Early Concepts.jpg",
    alt: "Conduct UX Research and Test Early Concepts certificate",
    description:
      "Covers planning moderated and unmoderated usability studies, synthesizing research insights, and iterating on low-fidelity prototypes.",
    url: "https://coursera.org/verify/TOVAGVFFYLOK",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Design a User Experience for Social Good & Prepare for Jobs",
    issuer: "Google · Coursera",
    date: "Jul 10, 2025",
    category: "UX Design",
    kind: "certificate",
    badge: "./Image/certificates/Design a User Experience for Social Good & Prepare for Jobs.jpg",
    alt: "Design a User Experience for Social Good certificate",
    description:
      "Applies responsive web and mobile UX workflows to social-impact projects alongside portfolio case study presentation.",
    url: "https://coursera.org/verify/7IL8GLF9SI0S",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Introduction to Machine Learning",
    issuer: "Duke University · Coursera",
    date: "Sep 28, 2025",
    category: "Data & ML",
    kind: "certificate",
    badge: "./Image/certificates/Introduction to Machine Learning.jpg",
    alt: "Introduction to Machine Learning certificate",
    description:
      "Covers supervised and unsupervised learning, model evaluation, neural network foundations, and practical ML workflows.",
    url: "https://coursera.org/verify/Y2E1ZTNLKCN4",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Data Mining Methods",
    issuer: "University of Colorado Boulder · Coursera",
    date: "Sep 26, 2025",
    category: "Data & ML",
    kind: "certificate",
    badge: "./Image/certificates/Data Mining Methods.jpg",
    alt: "Data Mining Methods certificate",
    description:
      "Covers pattern discovery, clustering, classification, and analytical methods for extracting structure from large datasets.",
    url: "https://coursera.org/verify/TANJ1Z2ZARBX",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Introduction to Software Engineering",
    issuer: "IBM · Coursera",
    date: "Sep 23, 2025",
    category: "Systems & Tools",
    kind: "certificate",
    badge: "./Image/certificates/Introduction to Software Engineering.jpg",
    alt: "Introduction to Software Engineering certificate",
    description:
      "Covers the software development lifecycle, system architecture, version control, and modern engineering practices.",
    url: "https://coursera.org/verify/LYOU22JLNXHC",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Introduction to Networking and Storage",
    issuer: "IBM · Coursera",
    date: "Nov 12, 2025",
    category: "Systems & Tools",
    kind: "certificate",
    badge: "./Image/certificates/Introduction to Networking and Storage.jpg",
    alt: "Introduction to Networking and Storage certificate",
    description:
      "Covers network protocols, IP routing, cloud storage models, and infrastructure fundamentals for connected applications.",
    url: "https://coursera.org/verify/7LJKG3YUEUJD",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Introduction and Programming with IoT Boards",
    issuer: "POSTECH · Coursera",
    date: "Jul 3, 2025",
    category: "Systems & Tools",
    kind: "certificate",
    badge: "./Image/certificates/Introduction and Programming with IoT Boards.jpg",
    alt: "Introduction and Programming with IoT Boards certificate",
    description:
      "Covers microcontroller fundamentals, embedded sensor interfacing, and programming IoT hardware boards.",
    url: "https://coursera.org/verify/JPDVLAT7EM9S",
    verifyLabel: "Verify on Coursera",
  },
  {
    title: "Virtual Internship Certificate of Completion",
    issuer: "KPO Architecture",
    date: "Nov 5, 2026",
    category: "Internship",
    kind: "certificate",
    badge: "./Image/certificates/internship certification.jpg",
    alt: "KPO Architecture Certificate of Completion for 480-hour Virtual Internship Programme",
    description:
      "Awarded for completing 480 hours of the International Online / Virtual Internship Programme from 03 August 2026 to 28 October 2026, issued in Folkestone, Kent, UK.",
    url: "https://www.kpoarchitecture.co.uk",
    verifyLabel: "Visit KPO Architecture",
  },
];

const JDL_LOCATIONS = [
  // Kent Core Hubs
  { name: "Ramsgate", region: "Kent", url: "https://www.jdldeliveries.com/terms/other-locations/ramsgate/" },
  { name: "Sidcup", region: "Kent", url: "https://www.jdldeliveries.com/terms/other-locations/sidcup/" },
  { name: "Southfleet", region: "Kent", url: "https://www.jdldeliveries.com/terms/other-locations/southfleet/" },
  { name: "Strood", region: "Kent", url: "https://www.jdldeliveries.com/terms/other-locations/strood/" },
  { name: "Swanley", region: "Kent", url: "https://www.jdldeliveries.com/terms/other-locations/swanley/" },
  { name: "Tenterden", region: "Kent", url: "https://www.jdldeliveries.com/terms/other-locations/tenterden/" },
  { name: "Teynham", region: "Kent", url: "https://www.jdldeliveries.com/terms/other-locations/teynham/" },

  // South West & South Coast
  { name: "Cornwall", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/cornwall/" },
  { name: "Devon", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/devon/" },
  { name: "Dorset", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/dorset/" },
  { name: "Gloucestershire", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/gloucestershire/" },
  { name: "Gloucester", region: "South West", url: "https://www.jdldeliveries.com/delivery-locations/gloucester/" },
  { name: "Somerset", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/somerset/" },
  { name: "Wiltshire", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/wiltshire/" },
  { name: "St Austell", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/st-austell/" },
  { name: "Exmouth", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/exmouth/" },
  { name: "Bournemouth", region: "South Coast", url: "https://www.jdldeliveries.com/terms/other-locations/bournemouth/" },

  // Midlands & Central West
  { name: "Herefordshire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/herefordshire/" },
  { name: "Hereford", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/hereford/" },
  { name: "Shropshire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/shropshire/" },
  { name: "Staffordshire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/staffordshire/" },
  { name: "Stafford", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/stafford/" },
  { name: "Warwickshire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/warwickshire/" },
  { name: "Worcestershire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/worcestershire/" },
  { name: "Worcester", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/worcester/" },
  { name: "Solihull", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/solihull/" },

  // Yorkshire
  { name: "East Riding of Yorkshire", region: "Yorkshire", url: "https://www.jdldeliveries.com/terms/other-locations/east-riding-of-yorkshire/" },
  { name: "North Yorkshire", region: "Yorkshire", url: "https://www.jdldeliveries.com/terms/other-locations/north-yorkshire/" },
  { name: "South Yorkshire", region: "Yorkshire", url: "https://www.jdldeliveries.com/terms/other-locations/south-yorkshire/" },
  { name: "West Yorkshire", region: "Yorkshire", url: "https://www.jdldeliveries.com/terms/other-locations/west-yorkshire/" },
];

const EXPERIENCES = [
  {
    id: "kpo-architecture",
    layoutClass: "kpo-card--r1-left",
    company: "KPO Architecture",
    role: "Architectural Media & Digital Operations",
    period: "Aug 03 to Oct 28, 2026",
    badge: "Host Organization",
    image: "./Image/company logo/KPOarchitecture.jpg",
    video: "./video/Immersive Video1.mp4",
    autoPlayVideo: true,
    lead: "Founded in 2020 by Andrew Cruttenden in Kent, UK, KPO Architecture connects British project management with designers in the Philippines for architectural modeling and design.",
    contributionSummary: "Worked on early generative AI video experiments for an immersive bar visual concept.",
    contributions: [
      "Tested generative AI tools to create an immersive bar walkthrough video concept under supervisor Melissa D.",
      "Prepared sample clips and creative notes for team review, though the concept was not used in final client work.",
    ],
    skills: ["Generative AI Video", "Immersive Concepts", "Video Drafting"],
    hasLiveLinks: false,
    contact: {
      email: "melissad@kpoarchitecture.co.uk",
      whatsapp: "+44 7741 654362",
      whatsappLink: "https://wa.me/447741654362",
    },
  },
  {
    id: "santa-ana",
    layoutClass: "kpo-card--r1-right",
    company: "Santa Ana Gin",
    role: "Content Creation",
    period: "Aug 03 to Oct 28, 2026",
    badge: "Brand Creative",
    image: "./Image/company logo/Santa Ana Gin.jpg",
    video: "./video/Santa Ana Gin Commercial Video-WithSubs.mp4",
    autoPlayVideo: true,
    lead: "Launched in 2020 by Bleeding Heart Spirits, Santa Ana Gin pairs Philippine botanicals with Art Deco styling inspired by Manila's 1920s cabaret.",
    contributionSummary: "Produced AI commercial videos highlighting the brand identity and signature cocktails.",
    contributions: [
      "Generated promotional video scenes, edited pacing, added transitions, and synced subtitles and audio.",
      "Adjusted color grading and visual details to fit the tropical Art Deco style.",
    ],
    skills: ["AI Video Generation", "Video Editing", "Commercial Media", "Motion Design"],
    hasLiveLinks: false,
    contact: {
      email: "melissad@kpoarchitecture.co.uk",
      whatsapp: "+44 7741 654362",
      whatsappLink: "https://wa.me/447741654362",
    },
  },
  {
    id: "jdl",
    layoutClass: "kpo-card--r2-left",
    company: "JDL Deliveries",
    role: "Web Development & SEO",
    period: "Aug 03 to Oct 28, 2026",
    badge: "Web & SEO",
    image: "./Image/company logo/JDL-Logo.png",
    lead: "Started in 2001 in Kent with a single van and led by CEO Nicholas Daniel Anthony McGowan, JDL Deliveries grew into a courier network serving regions across the UK.",
    contributionSummary: "Built 30 regional landing pages using the company website builder with SEO settings enabled.",
    contributions: [
      "Created and published 30 regional pages across Kent and UK delivery hubs through the JDL website builder.",
      "Set up page metadata, local search keywords, and regional links within the builder tools.",
    ],
    skills: ["Website Builder", "Local SEO", "Metadata Setup", "30 Live Pages"],
    hasLiveLinks: true,
    contact: {
      whatsapp: "+44 7799 191294",
      whatsappLink: "https://wa.me/447799191294",
    },
  },
  {
    id: "luckycat",
    layoutClass: "kpo-card--r2-right",
    company: "LuckyCat",
    role: "QA & Social Management",
    period: "Aug 03 to Oct 28, 2026",
    badge: "QA & Social",
    image: "./Image/company logo/LuckyCat.png",
    lead: "LuckyCat is a digital gaming and social media brand focused on interactive entertainment and short video content.",
    contributionSummary: "Performed daily QA testing and managed video uploads for the @herald_alalim account.",
    contributions: [
      "Tested web features daily across browsers and devices, logging bugs with clear steps to reproduce.",
      "Edited, scheduled, and published short videos on @herald_alalim while tracking viewer retention.",
    ],
    skills: ["Quality Assurance", "Bug Reporting", "Social Media", "Video Publishing"],
    profileTag: "@herald_alalim",
    hasLiveLinks: false,
    contact: {
      email: "melissad@kpoarchitecture.co.uk",
      whatsapp: "+44 7741 654362",
      whatsappLink: "https://wa.me/447741654362",
    },
  },
];

/* ---------------------------------------------------------------------- */
/* Immersive Scroll Hooks (Zero Lag)                                      */
/* ---------------------------------------------------------------------- */

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeOutCubic(t) {
  const inv = 1 - t;
  return 1 - inv * inv * inv;
}

function useSectionScrollMotion() {
  React.useEffect(() => {
    const ids = ["experience", "projects", "tools"];
    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setSettled = () => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.style.setProperty("--exp-p", "1");
        el.style.setProperty("--exp-letters", "1");
        el.style.setProperty("--exp-browser", "1");
        el.style.setProperty("--exp-shift", "0");
        el.style.setProperty("--proj-p", "1");
        el.style.setProperty("--proj-shift", "0");
        el.style.setProperty("--tools-p", "1");
        el.style.setProperty("--tools-shift", "0");
      });
    };

    if (reducedMotion) {
      setSettled();
      return;
    }

    let rafId = null;

    const updateSections = () => {
      rafId = null;
      const vh = window.innerHeight || 900;
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - vh);
      const nearBottom =
        maxScroll > 0 ? clamp01((window.scrollY - (maxScroll - 140)) / 140) : 0;

      const startY = vh * 0.94;
      const endY = vh * 0.28;
      const span = Math.max(240, startY - endY);

      const computeShift = (rect) =>
        Math.max(-1, Math.min(1, (vh * 0.36 - rect.top) / (vh * 0.8)));

      const expEl = document.getElementById("experience");
      if (expEl) {
        const rect = expEl.getBoundingClientRect();
        const rawP = clamp01((startY - rect.top) / span);
        const expP = easeOutCubic(rawP);
        const lettersP = clamp01(rawP * 1.15);
        const browserP = easeOutCubic(clamp01((rawP - 0.06) / 0.88));
        expEl.style.setProperty("--exp-p", expP.toFixed(4));
        expEl.style.setProperty("--exp-letters", lettersP.toFixed(4));
        expEl.style.setProperty("--exp-browser", browserP.toFixed(4));
        expEl.style.setProperty("--exp-shift", computeShift(rect).toFixed(4));
      }

      const projEl = document.getElementById("projects");
      if (projEl) {
        const rect = projEl.getBoundingClientRect();
        const rawP = clamp01((startY - rect.top) / span);
        const projP = easeOutCubic(rawP);
        projEl.style.setProperty("--proj-p", projP.toFixed(4));
        projEl.style.setProperty("--proj-shift", computeShift(rect).toFixed(4));
      }

      const toolsEl = document.getElementById("tools");
      if (toolsEl) {
        const rect = toolsEl.getBoundingClientRect();
        const rawP = Math.max(clamp01((startY - rect.top) / span), nearBottom);
        const toolsP = easeOutCubic(rawP);
        const shift = computeShift(rect) * (1 - nearBottom * 0.5);
        toolsEl.style.setProperty("--tools-p", toolsP.toFixed(4));
        toolsEl.style.setProperty("--tools-shift", shift.toFixed(4));
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateSections);
      }
    };

    updateSections();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);
}

function useScrollProgress() {
  const barRef = React.useRef(null);

  React.useEffect(() => {
    let ticking = false;

    function update() {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return barRef;
}

function useScrollReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));

    // Pause autoplay videos when off-screen so scrolling stays 60fps
    const videos = document.querySelectorAll(".kpo-video-player[autoplay]");
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (entry.isIntersecting) {
            vid.play().catch(() => { });
          } else if (!vid.paused) {
            vid.pause();
          }
        });
      },
      { threshold: 0.1 }
    );
    videos.forEach((v) => videoObserver.observe(v));

    return () => {
      observer.disconnect();
      videoObserver.disconnect();
    };
  }, []);
}

/* ---------------------------------------------------------------------- */
/* Components                                                             */
/* ---------------------------------------------------------------------- */

function Navbar() {
  const [activeId, setActiveId] = React.useState("home");
  const [lensStyle, setLensStyle] = React.useState({ opacity: 0, width: 0, transform: "translate3d(0,0,0)" });
  const navRef = React.useRef(null);
  const linkRefs = React.useRef({});

  const navItems = [
    { id: "home", label: "Home", Icon: Lucide.Home },
    { id: "experience", label: "Experience", Icon: Lucide.Briefcase },
    { id: "projects", label: "Projects", Icon: Lucide.FolderGit2 },
    { id: "certifications", label: "Certifications", Icon: Lucide.Award },
    { id: "tools", label: "Tools", Icon: Lucide.Cpu },
  ];

  React.useEffect(() => {
    const sectionIds = ["home", "experience", "projects", "certifications", "tools"];

    const updateActive = () => {
      const probe = window.scrollY + window.innerHeight * 0.32;
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  React.useEffect(() => {
    const syncLens = () => {
      const activeEl = linkRefs.current[activeId];
      if (!activeEl) return;
      setLensStyle({
        opacity: 1,
        width: `${activeEl.offsetWidth}px`,
        transform: `translate3d(${activeEl.offsetLeft}px, 0, 0)`,
      });
    };

    syncLens();
    const tId = window.setTimeout(syncLens, 140);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncLens).catch(() => {});
    }
    window.addEventListener("resize", syncLens, { passive: true });
    window.addEventListener("orientationchange", syncLens, { passive: true });
    return () => {
      window.clearTimeout(tId);
      window.removeEventListener("resize", syncLens);
      window.removeEventListener("orientationchange", syncLens);
    };
  }, [activeId]);

  return (
    <header className="navbar liquid-glass-nav is-over-light">
      <div className="liquid-glass-sheen" aria-hidden="true" />
      <nav aria-label="Primary" className="nav-links" ref={navRef}>
        <span className="nav-active-lens" aria-hidden="true" style={lensStyle} />
        {navItems.map(({ id, label, Icon }) => (
          <a
            key={id}
            ref={(el) => {
              linkRefs.current[id] = el;
            }}
            href={`#${id}`}
            className={activeId === id ? "is-active" : ""}
            aria-current={activeId === id ? "page" : undefined}
            onClick={(e) => {
              e.preventDefault();
              setActiveId(id);
              if (id === "home") {
                window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
              } else {
                const target = document.getElementById(id);
                if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
          >
            <Icon size={16} />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}

/* 1. HOME — Editorial Studio Hero (Off-White Canvas, Orange & Green Accents) */
function formatManilaHeroClock(dateObj) {
  try {
    const tz = "Asia/Manila";
    const weekday = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      weekday: "long",
    }).format(dateObj);
    const timeParts = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(dateObj);
    const hh = timeParts.find((p) => p.type === "hour")?.value || "00";
    const mm = timeParts.find((p) => p.type === "minute")?.value || "00";
    const dayNum = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      day: "numeric",
    }).format(dateObj);
    const monthName = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      month: "long",
    }).format(dateObj);
    const yearNum = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      year: "numeric",
    }).format(dateObj);
    return {
      weekday,
      stamp: `${hh}:${mm} PHT — ${dayNum} ${monthName} ${yearNum}`,
    };
  } catch (_) {
    return {
      weekday: "Davao City, PH",
      stamp: "PHT — 2026 Portfolio",
    };
  }
}

function HomeHero() {
  const [clock, setClock] = React.useState(() => formatManilaHeroClock(new Date()));
  const [contactOpen, setContactOpen] = React.useState(false);
  const [copiedField, setCopiedField] = React.useState(null);
  const sectionRef = React.useRef(null);
  const leftRef = React.useRef(null);
  const rightRef = React.useRef(null);
  const portraitRef = React.useRef(null);
  const nameplateRef = React.useRef(null);
  const ghostRef = React.useRef(null);

  React.useEffect(() => {
    const updateClock = () => setClock(formatManilaHeroClock(new Date()));
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  React.useEffect(() => {
    if (!contactOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setContactOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [contactOpen]);

  const handleCopy = (field, value) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1800);
  };

  React.useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resetMotion = () => {
      sectionEl.dataset.homeProgress = "0.0000";
      [leftRef.current, rightRef.current, portraitRef.current, nameplateRef.current, ghostRef.current].forEach((el) => {
        if (!el) return;
        el.style.transform = "";
        el.style.opacity = "";
      });
    };

    if (reducedMotion) {
      resetMotion();
      return;
    }

    let rafId = null;

    const update = () => {
      rafId = null;
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const isMobile = window.innerWidth <= 768;
      const travel = Math.max(vh * 0.85, rect.height * 0.72, 1);
      const p = clamp01(-rect.top / travel);
      sectionEl.dataset.homeProgress = p.toFixed(4);

      if (isMobile) {
        if (leftRef.current) {
          leftRef.current.style.transform = `translate3d(0, ${(-14 * p).toFixed(2)}px, 0)`;
          leftRef.current.style.opacity = (1 - 0.18 * p).toFixed(3);
        }
        if (rightRef.current) {
          rightRef.current.style.transform = `translate3d(0, ${(-10 * p).toFixed(2)}px, 0)`;
          rightRef.current.style.opacity = (1 - 0.16 * p).toFixed(3);
        }
        if (portraitRef.current) {
          portraitRef.current.style.transform = `translate3d(-50%, ${(-12 * p).toFixed(2)}px, 0)`;
        }
        if (nameplateRef.current) {
          nameplateRef.current.style.transform = `translate3d(-50%, ${(-20 * p).toFixed(2)}px, 0)`;
        }
        if (ghostRef.current) {
          ghostRef.current.style.transform = `translate3d(${(-18 * p).toFixed(2)}px, 0, 0)`;
        }
        return;
      }

      if (leftRef.current) {
        leftRef.current.style.transform = `translate3d(${(-42 * p).toFixed(2)}px, ${(-28 * p).toFixed(2)}px, 0)`;
        leftRef.current.style.opacity = (1 - 0.42 * p).toFixed(3);
      }
      if (rightRef.current) {
        rightRef.current.style.transform = `translate3d(${(42 * p).toFixed(2)}px, ${(-24 * p).toFixed(2)}px, 0)`;
        rightRef.current.style.opacity = (1 - 0.42 * p).toFixed(3);
      }
      if (portraitRef.current) {
        const scale = 1 + 0.04 * p;
        portraitRef.current.style.transform = `translate3d(-50%, ${(-26 * p).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
      if (nameplateRef.current) {
        nameplateRef.current.style.transform = `translate3d(-50%, ${(-56 * p).toFixed(2)}px, 0)`;
        nameplateRef.current.style.opacity = (1 - 0.32 * p).toFixed(3);
      }
      if (ghostRef.current) {
        ghostRef.current.style.transform = `translate3d(${(-64 * p).toFixed(2)}px, ${(-18 * p).toFixed(2)}px, 0)`;
      }
    };

    const schedule = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="home-section editorial-home"
      id="home"
      aria-label="Home"
    >
      <div className="hero-ed-backdrop" aria-hidden="true" />

      {/* Restrained Perimeter Watermark (Positioned Strictly Over Open Upper-Right Space) */}
      <div className="hero-ed-ghost-right" ref={ghostRef} aria-hidden="true">
        <span className="hero-ed-ghost-word">DESIGN</span>
      </div>

      {/* Top Row: Left Quick Profile Pill + Right Live PHT Date & Contact CTA */}
      <div className="hero-ed-topbar">
        <div className="hero-ed-quick-pill" aria-label="Profile and Resume Links">
          <a
            className="hero-ed-pill-link hero-ed-pill-link--primary"
            href="./resume.pdf?v=20261226-2"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <a
            className="hero-ed-pill-link"
            href="https://www.linkedin.com/in/herald-vann-alalim-417b26298/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="hero-ed-pill-link"
            href="https://www.credly.com/users/herald-alalim"
            target="_blank"
            rel="noreferrer"
          >
            Credly
          </a>
        </div>

        <div className="hero-ed-top-right">
          <div className="hero-ed-clock" aria-label="Current Philippine Standard Time">
            <span className="hero-ed-clock-day">{clock.weekday}</span>
            <span className="hero-ed-clock-stamp">{clock.stamp}</span>
          </div>

          <button
            type="button"
            className="hero-ed-contact-btn"
            onClick={() => setContactOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={contactOpen}
          >
            <span>Contact Me</span>
            <Lucide.ArrowUpRight size={16} strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* Centered Studio Portrait with Quiet Gestalt Framing Circle & Nameplate */}
      <div className="hero-ed-portrait-layer">
        <div className="hero-ed-portrait-halo" aria-hidden="true" />
        <img
          ref={portraitRef}
          src="./Image/profile/profileNobackground.svg"
          alt="Herald Vann D. Alalim"
          className="hero-ed-portrait-img"
          decoding="async"
        />

        <div
          ref={nameplateRef}
          className="hero-ed-nameplate"
          aria-label="Herald Vann D. Alalim"
        >
          <div className="hero-ed-brand">
            <svg
              className="hero-ed-mark"
              viewBox="0 0 28 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 2L26 22H19.8L14 12.2L8.2 22H2L14 2Z"
                fill="currentColor"
              />
            </svg>
            <span className="hero-ed-brand-text">HERALD VANN D. ALALIM</span>
          </div>
          <span className="hero-ed-brand-lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </div>
      </div>

      {/* Main Left & Right Swiss Editorial Grid */}
      <div className="hero-ed-grid">
        {/* Left Column: Ready To Build Big Ideas, Greeting & Bio, Distinct Projects CTA */}
        <div className="hero-ed-left" ref={leftRef}>
          <div className="hero-ed-left-main">
            <h1 className="hero-ed-headline">
              <span className="hero-ed-line1">
                <span>READY TO</span>
              </span>
              <span className="hero-ed-line2">BUILD BIG</span>
              <span className="hero-ed-line3">IDEAS.</span>
            </h1>

            <div className="hero-ed-about">
              <div className="hero-ed-about-kicker">
                <span className="hero-ed-dot" aria-hidden="true" />
                <span>(ABOUT)</span>
                <span className="hero-ed-hi">
                  Hi, I&rsquo;m <strong>Herald</strong>
                </span>
              </div>
              <p className="hero-ed-about-copy">
                I&rsquo;m a graduating Computer Science student and AWS Certified AI
                Practitioner with a passion for front-end development and UI/UX
                design. I love bringing machine learning concepts together with
                clean design to build web apps that are fast, responsive, and easy
                to use.
              </p>
            </div>
          </div>

          <div className="hero-ed-cta-row">
            <a
              className="hero-ed-primary-btn"
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const target = document.getElementById("projects");
                if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              <span>Explore Projects</span>
              <Lucide.ArrowUpRight size={16} strokeWidth={2.2} />
            </a>
          </div>
        </div>

        {/* Right Column: Credential Pill, Core Craft Focus, Secondary Metadata + Year */}
        <div className="hero-ed-right" ref={rightRef}>
          <div className="hero-ed-badge-pill">
            <span className="hero-ed-badge-icon" aria-hidden="true">
              <Lucide.CheckCircle2 size={18} strokeWidth={2.2} />
            </span>
            <span className="hero-ed-badge-label">AWS Certified AI Practitioner</span>
          </div>

          <div className="hero-ed-focus-list">
            <span className="hero-ed-focus-kicker">
              <span className="hero-ed-dot" aria-hidden="true" />
              <span>(FOCUS)</span>
            </span>
            <span className="hero-ed-focus-item">Front-End &amp; UI/UX</span>
            <span className="hero-ed-focus-item hero-ed-focus-item--green">
              Machine Learning &amp; Web Apps
            </span>
            <span className="hero-ed-focus-item hero-ed-focus-item--orange">
              Software Engineering
            </span>
          </div>

          <div className="hero-ed-footer-right">
            <div className="hero-ed-identity">
              <span className="hero-ed-identity-kicker">BS Computer Science</span>
              <span className="hero-ed-identity-name">Map&uacute;a MCM &middot; Davao City</span>
            </div>
            <span className="hero-ed-year-pill">2026</span>
          </div>
        </div>
      </div>

      {/* Contact Modal (Displays Email & WhatsApp with One-Click Copy + Direct Links) */}
      {contactOpen && (
        <div
          className="contact-modal-backdrop"
          onClick={() => setContactOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <div className="contact-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="contact-modal-top">
              <span className="contact-modal-tag">Direct Contact</span>
              <button
                type="button"
                className="contact-modal-close"
                onClick={() => setContactOpen(false)}
                aria-label="Close contact details"
              >
                <Lucide.X size={18} />
              </button>
            </div>

            <h3 id="contact-modal-title" className="contact-modal-title">
              Get in <em>touch</em>
            </h3>
            <p className="contact-modal-sub">
              Click to reach me directly or copy my email and WhatsApp details below.
            </p>

            <div className="contact-modal-list">
              <div className="contact-modal-row">
                <div className="contact-row-icon" aria-hidden="true">
                  <Lucide.Mail size={18} />
                </div>
                <div className="contact-row-body">
                  <span className="contact-row-label">Email</span>
                  <a
                    className="contact-row-value"
                    href="mailto:heraldvannalalim@gmail.com"
                  >
                    heraldvannalalim@gmail.com
                  </a>
                </div>
                <div className="contact-row-actions">
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => handleCopy("email", "heraldvannalalim@gmail.com")}
                    aria-label="Copy email address"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Lucide.Check size={14} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Lucide.Copy size={14} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="contact-modal-row">
                <div className="contact-row-icon contact-row-icon--orange" aria-hidden="true">
                  <Lucide.MessageCircle size={18} />
                </div>
                <div className="contact-row-body">
                  <span className="contact-row-label">WhatsApp</span>
                  <a
                    className="contact-row-value"
                    href="https://wa.me/639664403997"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    09664403997
                  </a>
                </div>
                <div className="contact-row-actions">
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => handleCopy("whatsapp", "09664403997")}
                    aria-label="Copy WhatsApp number"
                  >
                    {copiedField === "whatsapp" ? (
                      <>
                        <Lucide.Check size={14} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Lucide.Copy size={14} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const VERTEX_FAN_CARDS = [
  { companyIdx: 0, title: "KPO Architecture", img: "./Image/company logo/KPOarchitecture.jpg", tone: "#f5ebe0" },
  { companyIdx: 1, title: "Santa Ana Gin", img: "./Image/company logo/Santa Ana Gin.jpg", tone: "#1c1917", dark: true },
  { companyIdx: 2, title: "JDL Deliveries", img: "./Image/company logo/JDL-Logo.png", tone: "#0f2744", dark: true },
  { companyIdx: 3, title: "LuckyCat", img: "./Image/company logo/LuckyCat.png", tone: "#18181b", dark: true },
];

const EXPERIENCE_URLS = {
  "kpo-architecture": "kpoarchitecture.co.uk / architectural media",
  "santa-ana": "santaanagin.com / brand video",
  jdl: "jdldeliveries.com / 30 UK location pages",
  luckycat: "luckycat.app / QA & social management",
};

/* 2. WORK EXPERIENCE — Vertex-Style Dark Galaxy + Curved Logo Fan + White Browser Showcase */
function ExperienceSection() {
  const sectionRef = React.useRef(null);
  const fanCardRefs = React.useRef([]);
  const fanPausedRef = React.useRef(false);
  const [activeIdx, setActiveIdx] = React.useState(-1); // -1 = search welcome, 0..3 -> EXPERIENCES[activeIdx]
  const [activeRegion, setActiveRegion] = React.useState("All");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [welcomeQuery, setWelcomeQuery] = React.useState("");

  const regions = ["All", "Kent", "South West", "Midlands", "Yorkshire"];
  const stepLabels = ["KPO Architecture", "Santa Ana Gin", "JDL", "LuckyCat"];

  const welcomeMatches = EXPERIENCES.map((exp, idx) => ({ exp, idx })).filter(({ exp }) => {
    const q = welcomeQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      exp.company.toLowerCase().includes(q) ||
      exp.role.toLowerCase().includes(q) ||
      exp.badge.toLowerCase().includes(q) ||
      exp.skills.some((s) => s.toLowerCase().includes(q))
    );
  });

  const filteredLocations = JDL_LOCATIONS.filter((loc) => {
    const matchesRegion = activeRegion === "All" || loc.region === activeRegion;
    const matchesSearch =
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.region.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  React.useEffect(() => {
    const count = VERTEX_FAN_CARDS.length;
    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let phase = 0;
    let lastTime = performance.now();
    let rafId = null;
    let isVisible = true;

    const layoutFan = () => {
      const vw = window.innerWidth || 1440;
      const spacing = Math.min(380, Math.max(204, (vw - 120) / 4.15));
      const mid = (count - 1) / 2;
      const sway = reducedMotion ? 0 : Math.sin(phase) * 14;

      for (let i = 0; i < count; i++) {
        const el = fanCardRefs.current[i];
        if (!el) continue;
        const rel = i - mid; // -1.5, -0.5, +0.5, +1.5
        const x = rel * spacing + sway;
        const absR = Math.abs(rel);
        const y = Math.pow(absR, 1.55) * 10 - 6;
        const z = -Math.pow(absR, 1.45) * 28;
        const rotY = -rel * 11;
        const opacity = absR > 1 ? 0.92 : 1;

        el.style.transform = `translate3d(-50%, 0, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`;
        el.style.opacity = opacity.toFixed(3);
      }
    };

    const animateFan = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!fanPausedRef.current) {
        phase += dt * 0.65;
      }
      layoutFan();
      rafId = window.requestAnimationFrame(animateFan);
    };

    layoutFan();
    window.addEventListener("resize", layoutFan, { passive: true });
    if (reducedMotion) {
      return () => window.removeEventListener("resize", layoutFan);
    }

    let observer = null;
    if ("IntersectionObserver" in window && sectionRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible && rafId === null) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(animateFan);
          }
        },
        { rootMargin: "200px" }
      );
      observer.observe(sectionRef.current);
    }

    rafId = window.requestAnimationFrame(animateFan);
    return () => {
      window.removeEventListener("resize", layoutFan);
      if (observer) observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  React.useEffect(() => {
    const vids = document.querySelectorAll(".vertex-video");
    vids.forEach((v) => {
      const idx = Number(v.getAttribute("data-company-idx"));
      if (idx === activeIdx) {
        v.play().catch(() => { });
      } else if (!v.paused) {
        v.pause();
      }
    });
  }, [activeIdx]);

  function selectCompany(targetIdx) {
    if (document.activeElement && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setActiveIdx(targetIdx);
  }

  return (
    <section className="vertex-exp-section" id="experience" ref={sectionRef} aria-label="Work Experience">
      <div className="vertex-sticky-viewport">
        {/* Single Restrained Upper Watermark Over Open Canvas */}
        <div className="vertex-exp-watermark" aria-hidden="true">EXPERIENCE</div>

        <div className="vertex-inner">
          {/* Top Swiss Editorial Header */}
          <header className="vertex-header">
            <div className="kpo-white-glow" style={{ marginTop: 0, marginBottom: "8px" }}>
              <h2 className="kpo-title">
                <span className="vertex-title-work">
                  {"Work".split("").map((ch, idx) => (
                    <span key={`w-${idx}`} className="kpo-letter" style={{ "--li": idx }}>
                      <span className="kpo-letter-stroke" aria-hidden="true">{ch}</span>
                      <span className="kpo-letter-fill">{ch}</span>
                    </span>
                  ))}
                </span>{" "}
                <span className="vertex-title-accent">
                  {"Experience".split("").map((ch, idx) => (
                    <span key={`e-${idx}`} className="kpo-letter" style={{ "--li": idx + 4 }}>
                      <span className="kpo-letter-stroke" aria-hidden="true">{ch}</span>
                      <span className="kpo-letter-fill">{ch}</span>
                    </span>
                  ))}
                </span>
              </h2>
            </div>

            <p className="vertex-subtitle">
              Client work completed from August to October 2026 covering digital media, local SEO, and QA testing.
            </p>
          </header>

          {/* Balanced 4-Card Curved Arc (Each Company Appears Once) */}
          <div className="vertex-stage-area">
            <div
              className="vertex-fan-row"
              aria-label="Company Showcase Frames"
              onMouseEnter={() => {
                fanPausedRef.current = true;
              }}
              onMouseLeave={() => {
                fanPausedRef.current = false;
              }}
            >
              {VERTEX_FAN_CARDS.map((card, i) => (
                <button
                  key={`${card.title}-${i}`}
                  type="button"
                  ref={(el) => {
                    fanCardRefs.current[i] = el;
                  }}
                  className={`vertex-fan-card ${activeIdx === card.companyIdx ? "is-highlighted" : ""}`}
                  onClick={() => selectCompany(card.companyIdx)}
                >
                  <img src={card.img} alt={card.title} className="vertex-fan-img" />
                  <span className="vertex-fan-label">{card.title}</span>
                </button>
              ))}
            </div>

            {/* Mobile-Only Quick Switcher (shown when 3D fan is hidden below 900px) */}
            <div className="vertex-mobile-switcher" role="tablist" aria-label="Choose company">
              <button
                type="button"
                className={`vertex-step-btn ${activeIdx === -1 ? "is-active" : ""}`}
                onClick={() => selectCompany(-1)}
              >
                Search
              </button>
              {stepLabels.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  className={`vertex-step-btn ${activeIdx === idx ? "is-active" : ""}`}
                  onClick={() => selectCompany(idx)}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Crisp 1px Hairline Framing Above Browser */}
            <div className="vertex-browser-frame-wrap">
              {/* Per-Company macOS Browser Windows */}
              <div className="vertex-browser-stack">
                {/* Search-Engine Welcoming Landing Page */}
                <article
                  key="vertex-browser-welcome"
                  className={`vertex-browser ${activeIdx === -1 ? "is-active" : "is-past"}`}
                  aria-hidden={activeIdx !== -1}
                  inert={activeIdx !== -1 ? "" : undefined}
                >
                  <div className="vertex-browser-chrome">
                    <div className="mac-dots" aria-hidden="true">
                      <span className="mac-dot mac-dot--close" />
                      <span className="mac-dot mac-dot--min" />
                      <span className="mac-dot mac-dot--max" />
                    </div>
                    <div className="vertex-url-pill">
                      <Lucide.Search size={12} />
                      <span>Work Experience Search</span>
                    </div>
                    <span className="vertex-chrome-tag">Experience Index</span>
                  </div>

                  <div className="vertex-browser-white vertex-welcome-body">
                    <div className="vertex-welcome-hero">
                      <h3 className="vertex-welcome-title">
                        Take a look at <span className="vertex-welcome-accent">where I&rsquo;ve worked</span>
                      </h3>
                      <p className="vertex-welcome-sub">
                        Search by company, role, or skill to inspect my resume experience, or choose a company below.
                      </p>
                    </div>

                    <form
                      className="vertex-welcome-searchbar"
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (welcomeMatches.length > 0) {
                          selectCompany(welcomeMatches[0].idx);
                        }
                      }}
                    >
                      <Lucide.Search size={16} className="vertex-welcome-search-icon" />
                      <input
                        id="welcome-exp-search"
                        name="welcome-exp-search"
                        type="text"
                        value={welcomeQuery}
                        onChange={(e) => setWelcomeQuery(e.target.value)}
                        placeholder="Search company, role, or skill..."
                        aria-label="Search work experience"
                      />
                      {welcomeQuery && (
                        <button
                          type="button"
                          className="vertex-welcome-clear"
                          onClick={() => setWelcomeQuery("")}
                          aria-label="Clear search"
                        >
                          Clear
                        </button>
                      )}
                      <button type="submit" className="vertex-welcome-submit">
                        Open
                      </button>
                    </form>

                    {welcomeQuery.trim() ? (
                      <div className="vertex-welcome-results" role="list" aria-label="Search results">
                        {welcomeMatches.length > 0 ? (
                          welcomeMatches.map(({ exp, idx }) => (
                            <button
                              key={`welcome-result-${exp.id}`}
                              type="button"
                              role="listitem"
                              className="vertex-welcome-result-item"
                              onClick={() => selectCompany(idx)}
                            >
                              <span>{exp.company}</span>
                              <span className="vertex-welcome-result-role">{exp.role}</span>
                            </button>
                          ))
                        ) : (
                          <div className="vertex-welcome-empty">
                            <span>No matching company for &ldquo;{welcomeQuery}&rdquo;.</span>
                            <button type="button" onClick={() => setWelcomeQuery("")}>
                              Reset search
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="vertex-quick-chips" role="group" aria-label="Quick company shortcuts">
                        {[
                          { label: "JDL Deliveries", idx: 2 },
                          { label: "Santa Ana Gin", idx: 1 },
                          { label: "LuckyCat", idx: 3 },
                          { label: "KPO Architecture", idx: 0 },
                        ].map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            className="vertex-quick-chip"
                            onClick={() => selectCompany(item.idx)}
                          >
                            <span>{item.label}</span>
                            <Lucide.ArrowUpRight size={13} strokeWidth={2.2} />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </article>

              {EXPERIENCES.map((exp, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <article
                    key={`vertex-browser-${exp.id}`}
                    className={`vertex-browser ${isActive ? "is-active" : idx < activeIdx ? "is-past" : "is-next"}`}
                    aria-hidden={!isActive}
                    inert={!isActive ? "" : undefined}
                  >
                    {/* Dark macOS Top Bar */}
                    <div className="vertex-browser-chrome">
                      <div className="mac-dots" aria-hidden="true">
                        <span className="mac-dot mac-dot--close" />
                        <span className="mac-dot mac-dot--min" />
                        <span className="mac-dot mac-dot--max" />
                      </div>
                      <div className="vertex-url-pill">
                        <Lucide.Search size={12} />
                        <span>{EXPERIENCE_URLS[exp.id] || `~/brand/${exp.id}`}</span>
                      </div>
                      <button
                        type="button"
                        className="vertex-chrome-back"
                        onClick={() => selectCompany(-1)}
                        aria-label="Back to Work Experience search"
                      >
                        &larr; Search
                      </button>
                    </div>

                    {/* Crisp White Editorial Browser Interior */}
                    <div className="vertex-browser-white">
                      <div className="vertex-white-top">
                        <div className="vertex-company-head">
                          <img
                            src={exp.image}
                            alt={`${exp.company} logo`}
                            className="vertex-company-logo"
                          />
                          <div>
                            <span className="vertex-company-kicker">
                              0{idx + 1} · {exp.period}
                            </span>
                            <h3 className="vertex-company-name">{exp.company}</h3>
                            <p className="vertex-company-role">{exp.role}</p>
                          </div>
                        </div>

                        {exp.contact && (
                          <div className="vertex-white-contacts">
                            {exp.contact.email && (
                              <a href={`mailto:${exp.contact.email}`} className="vertex-white-contact">
                                <Lucide.Mail size={13} />
                                <span>{exp.contact.email}</span>
                              </a>
                            )}
                            {exp.contact.whatsapp && (
                              <a
                                href={exp.contact.whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="vertex-white-contact"
                              >
                                <Lucide.MessageCircle size={13} />
                                <span>{exp.contact.whatsapp}</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      <div
                        className={`vertex-white-grid ${!exp.video && !exp.hasLiveLinks ? "is-single" : ""
                          }`}
                      >
                        <div className="vertex-white-details">
                          <p className="vertex-white-lead">{exp.lead}</p>
                          <p className="vertex-white-summary">{exp.contributionSummary}</p>

                          <ul className="vertex-white-bullets">
                            {exp.contributions.map((c, cIdx) => (
                              <li key={cIdx}>
                                <Lucide.CheckCircle2 size={15} className="vertex-white-check" />
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="vertex-white-skills">
                            {exp.skills.map((s) => (
                              <span key={s} className="vertex-white-chip">
                                {s}
                              </span>
                            ))}
                            {exp.profileTag && (
                              <span className="vertex-white-chip is-highlight">
                                <Lucide.AtSign size={12} />
                                {exp.profileTag}
                              </span>
                            )}
                          </div>
                        </div>

                        {exp.video && (
                          <div className="vertex-white-media">
                            <video
                              src={exp.video}
                              data-company-idx={idx}
                              loop
                              muted
                              playsInline
                              controls
                              preload="metadata"
                              className="vertex-video"
                              title={`${exp.company} Video`}
                            />
                          </div>
                        )}

                        {exp.hasLiveLinks && (
                          <div className="vertex-white-jdl">
                            <div className="vertex-jdl-controls">
                              <div className="vertex-jdl-tabs">
                                {regions.map((region) => (
                                  <button
                                    key={region}
                                    type="button"
                                    className={`vertex-jdl-tab ${activeRegion === region ? "is-active" : ""}`}
                                    onClick={() => setActiveRegion(region)}
                                  >
                                    {region}
                                  </button>
                                ))}
                              </div>
                              <div className="vertex-jdl-search">
                                <Lucide.Search size={13} />
                                <input
                                  id="jdl-location-search"
                                  name="jdl-location-search"
                                  type="text"
                                  value={searchQuery}
                                  onChange={(e) => setSearchQuery(e.target.value)}
                                  placeholder="Filter 30 URLs..."
                                  aria-label="Filter locations"
                                />
                              </div>
                            </div>

                            <div className="vertex-jdl-list">
                              {filteredLocations.map((loc) => (
                                <a
                                  key={loc.url}
                                  href={loc.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="vertex-jdl-pill"
                                >
                                  <span>
                                    <Lucide.MapPin size={12} /> {loc.name}
                                  </span>
                                  <Lucide.ExternalLink size={11} />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CROFTU_ROLES = [
  {
    id: "everyone",
    label: "For Everyone",
    badge: "7 Screens",
    screens: [
      {
        title: "Starting Page",
        src: "./Image/Croftu/forEveryone/startingpage.svg",
        description:
          "Welcome landing screen introducing Croftu ('A place to satisfy your cravings, unwind, and explore new things') with quick Get Started onboarding and direct account login.",
      },
      {
        title: "Social Feed",
        src: "./Image/Croftu/forEveryone/socialPage.svg",
        description:
          "Community discovery feed featuring location-tagged posts (ZIP code + area), reviewer badges (Connoisseur, Bibliophile, Literary Scholar), 5-star ratings, likes, comments, saves, and a quick Post composer.",
      },
      {
        title: "Connect — Ghost Reader",
        src: "./Image/Croftu/forEveryone/connectPage.svg",
        description:
          "Pseudonymous neighborhood buddy matcher ('Witness the Unwritten Page') where users pick or randomize a Ghost Reader alias and optional ZIP code to connect safely with local peers.",
      },
      {
        title: "Food Discovery",
        src: "./Image/Croftu/forEveryone/foodPage.svg",
        description:
          "Local food directory with meal-time category filters (ALL, Breakfast, Lunch, Dinner, Snack, Beverage), ₱ pricing, shop attribution, save counts, and community comments.",
      },
      {
        title: "Products Directory",
        src: "./Image/Croftu/forEveryone/productPage.svg",
        description:
          "Handcrafted and local goods marketplace filterable by ALL, Soap, Bag, Apparel, Snacks, and Accessories — highlighting Verified Shop vs. Shared by People listings.",
      },
      {
        title: "Local Services",
        src: "./Image/Croftu/forEveryone/servicesPage.svg",
        description:
          "Neighborhood service directory with category cards for Room Rentals, Staycation, Online Coaching, Studio, and Spa and Salon listings.",
      },
      {
        title: "18+ House Rules",
        src: "./Image/Croftu/forEveryone/houseRules.svg",
        description:
          "Enforced 18+ community guidelines and legal terms covering No NSFW content, welcomed Food/Products/Services, Fair Trade & Anti-Scam rules, Data Privacy & Anti-Doxxing, and Anti-Defamation.",
      },
    ],
  },
  {
    id: "owner",
    label: "For Shop Owner",
    badge: "12 Screens",
    screens: [
      {
        title: "Owner Dashboard",
        src: "./Image/Croftu/forShopowner/dashboardPage.svg",
        description:
          "Real-time merchant command center displaying Active Orders, Revenue (₱), Reservations, Catalog Items with low-stock indicators, Quick Access shortcuts, and Recent Orders.",
      },
      {
        title: "Analytics & Low Stock",
        src: "./Image/Croftu/forShopowner/analyticsPage.svg",
        description:
          "Live business performance view tracking income, sales volume, and reservation counts with Food, Products, and Services category filters plus Low Stock Alerts.",
      },
      {
        title: "Customer POS",
        src: "./Image/Croftu/forShopowner/customerPOSpage.svg",
        description:
          "Self-service customer point-of-sale checkout interface designed for quick in-store browsing, item selection, and streamlined order submission.",
      },
      {
        title: "Staff POS & Queues",
        src: "./Image/Croftu/forShopowner/staffPospage.svg",
        description:
          "Full cashier terminal with category filters, quick item creation, discount controls, cash received & change calculation, order notes, and live Staff Order & Reservation Queues.",
      },
      {
        title: "Order Monitoring",
        src: "./Image/Croftu/forShopowner/orderMonitorpage.svg",
        description:
          "Live kitchen and counter fulfillment board tracking incoming orders through preparation and pickup status updates in real time.",
      },
      {
        title: "Inventory & Ingredients",
        src: "./Image/Croftu/forShopowner/inventoryPage.svg",
        description:
          "Stock and ingredient management tracker helping shop owners monitor quantities, catch low-stock items early, and keep menu/catalog availability accurate.",
      },
      {
        title: "Reservations",
        src: "./Image/Croftu/forShopowner/reservationPage.svg",
        description:
          "Booking and appointment manager paired with daily slot scheduling so merchants can confirm, track, and organize upcoming customer reservations.",
      },
      {
        title: "Shop Catalog",
        src: "./Image/Croftu/forShopowner/shopPage.svg",
        description:
          "Merchant catalog manager for organizing, editing, and publishing Food, Products, and Services offerings under the shop's storefront.",
      },
      {
        title: "Shop Profile",
        src: "./Image/Croftu/forShopowner/shopProfilepage.svg",
        description:
          "Store identity editor where owners configure business details, location/ZIP code, operating info, and branding displayed across Croftu.",
      },
      {
        title: "Public Storefront",
        src: "./Image/Croftu/forShopowner/storeFrontprofilepage.svg",
        description:
          "Customer-facing verified merchant storefront showcasing the Verified Shop badge, community review score, location tag, and tabbed Food, Products, and Services listings.",
      },
      {
        title: "Customer Chat",
        src: "./Image/Croftu/forShopowner/chatPage.svg",
        description:
          "Direct shop-to-customer messaging inbox with automatic 24-hour ephemeral message deletion for quick, privacy-first order and inquiry support.",
      },
      {
        title: "Settings",
        src: "./Image/Croftu/forShopowner/settingsPage.svg",
        description:
          "Merchant account configuration panel for managing shop preferences, security credentials, and operational defaults.",
      },
    ],
  },
  {
    id: "dev",
    label: "For Dev (Admin)",
    badge: "5 Screens",
    screens: [
      {
        title: "Moderator Control Suite",
        src: "./Image/Croftu/forDev/dashboradPage.svg",
        description:
          "Platform-wide developer dashboard tracking Shop Owners Awaiting Verification, Support Tickets, Community Suggested Shops, User Accounts to Approve, Active Authenticated Users (2-minute heartbeat), Priority Action Queue, and Security Hardening Status.",
      },
      {
        title: "Community Moderation",
        src: "./Image/Croftu/forDev/communityPage.svg",
        description:
          "Tabbed moderation queue for Item Suggestions, Community Suggested Shops, and Shop Owner Listings with search, Pending/Approved/Declined filters, and Approve & Release to Public or Decline actions.",
      },
      {
        title: "Shop Owner Accounts",
        src: "./Image/Croftu/forDev/shopOwneraccountspage.svg",
        description:
          "Merchant directory and verification manager for reviewing shop owner profiles, updating approval status, issuing warnings, and moderating store accounts.",
      },
      {
        title: "User Accounts",
        src: "./Image/Croftu/forDev/useraAccountpage.svg",
        description:
          "Searchable customer account administration table for reviewing registered users, managing approvals, handling warnings, and maintaining platform safety.",
      },
      {
        title: "Moderator Profile & Security",
        src: "./Image/Croftu/forDev/myProfilepage.svg",
        description:
          "Developer/moderator profile showing role privileges, password update controls, Argon2id & signed JWT security status, 2FA protection, and New Moderator Account provisioning.",
      },
    ],
  },
];

/* 3. PROJECTS — 3D Pastel Clay Folders (Click-to-Open Only) */
function PersonalProjectsSection() {
  const [openFolder, setOpenFolder] = React.useState(null); // "academic" | "personal" | null
  const [croftuRole, setCroftuRole] = React.useState(null); // null until user clicks a role
  const [screenIndex, setScreenIndex] = React.useState(0);

  React.useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpenFolder(null);
    }
    if (openFolder) {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [openFolder]);

  const activeRoleData = croftuRole ? CROFTU_ROLES.find((r) => r.id === croftuRole) : null;
  const activeScreen = activeRoleData
    ? activeRoleData.screens[screenIndex] || activeRoleData.screens[0]
    : null;

  const handleOpenPersonal = () => {
    setCroftuRole(null);
    setScreenIndex(0);
    setOpenFolder("personal");
  };

  const handleSelectRole = (roleId) => {
    setCroftuRole(roleId);
    setScreenIndex(0);
  };

  const handlePrevScreen = () => {
    if (!activeRoleData) return;
    setScreenIndex((prev) => (prev - 1 + activeRoleData.screens.length) % activeRoleData.screens.length);
  };

  const handleNextScreen = () => {
    if (!activeRoleData) return;
    setScreenIndex((prev) => (prev + 1) % activeRoleData.screens.length);
  };

  return (
    <section className="proj-dark-section" id="projects" aria-label="Projects">
      <div className="proj-dark-container">
        {/* Left Editorial Intro (Separated by 1px Swiss Hairline Rule) */}
        <header className="proj-intro">
          <h2 className="proj-intro-title">
            Projects built for
            <br />
            <em>web and AI</em>
          </h2>

          <p className="proj-intro-sub">
            School research and personal builds made to help <span className="proj-u">people</span>, support{" "}
            <span className="proj-u">local shops</span>, and solve practical <span className="proj-u">problems</span>.
          </p>

          <a
            href="#project-cards"
            className="proj-cta-pill"
            onClick={(e) => {
              e.preventDefault();
              handleOpenPersonal();
            }}
          >
            <span className="proj-cta-circle" aria-hidden="true">
              <Lucide.ArrowRight size={16} />
            </span>
            <span>Start Exploring Now</span>
          </a>

          <span className="proj-count-line">02 Selected Builds</span>
        </header>

        {/* Two Rebalanced 2-Column Editorial Build Cards */}
        <div className="proj-cards-grid" id="project-cards">
          {/* Card 01: Academic Build */}
          <div
            className="proj-square-wrap proj-square-wrap--coral"
            onClick={() => setOpenFolder("academic")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOpenFolder("academic")}
          >
            <div className="proj-square-card">
              <div className="proj-card-left">
                <div className="proj-square-icon proj-square-icon--coral">
                  <Lucide.FolderOpen size={64} strokeWidth={1.5} />
                </div>
                <div className="proj-square-copy">
                  <span className="proj-card-kicker">Capstone &middot; Computer Vision</span>
                  <h3 className="proj-square-title">Academic Build</h3>
                  <p className="proj-square-desc">
                    BioScan is a school capstone web app built to detect different types of biomedical waste.
                  </p>
                </div>
              </div>

              <div className="proj-card-right">
                <span className="proj-card-arrow" aria-hidden="true">
                  <Lucide.ArrowUpRight size={18} strokeWidth={2} />
                </span>
                <div className="proj-card-tags" aria-label="BioScan technologies">
                  <span>React</span>
                  <span>FastAPI</span>
                  <span>Computer Vision</span>
                  <span>Vercel</span>
                </div>
              </div>

              <span className="proj-card-index" aria-hidden="true">01</span>
            </div>
          </div>

          {/* Card 02: Personal Build */}
          <div
            className="proj-square-wrap proj-square-wrap--cyan"
            onClick={handleOpenPersonal}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleOpenPersonal()}
          >
            <div className="proj-square-card">
              <div className="proj-card-left">
                <div className="proj-square-icon proj-square-icon--cyan">
                  <Lucide.Layers size={64} strokeWidth={1.5} />
                </div>
                <div className="proj-square-copy">
                  <span className="proj-card-kicker">Marketplace &middot; Edge Web App</span>
                  <h3 className="proj-square-title">Personal Build</h3>
                  <p className="proj-square-desc">
                    Croftu is a local community marketplace and shop management app running on Cloudflare Workers.
                  </p>
                </div>
              </div>

              <div className="proj-card-right">
                <span className="proj-card-arrow" aria-hidden="true">
                  <Lucide.ArrowUpRight size={18} strokeWidth={2} />
                </span>
                <div className="proj-card-tags" aria-label="Croftu technologies">
                  <span>Cloudflare Workers</span>
                  <span>D1 SQL</span>
                  <span>React</span>
                  <span>3-Role UI</span>
                </div>
              </div>

              <span className="proj-card-index" aria-hidden="true">02</span>
            </div>
          </div>
        </div>
      </div>

      {/* Opened Folder Modal (Uniform Dark Neon Card UI) */}
      {openFolder && (
        <div
          className="proj-modal-backdrop"
          onClick={() => setOpenFolder(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`proj-modal-wrap ${openFolder === "academic" ? "proj-modal-wrap--coral" : "proj-modal-wrap--cyan"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="proj-modal-card">
              <div className="proj-modal-top">
                <span className={`proj-modal-tag ${openFolder === "academic" ? "is-coral" : "is-cyan"}`}>
                  {openFolder === "academic" ? "Academic Build" : "Personal Build"}
                </span>
                <button
                  type="button"
                  className="proj-modal-close"
                  onClick={() => setOpenFolder(null)}
                  aria-label="Close folder"
                >
                  <Lucide.X size={18} />
                </button>
              </div>

              {openFolder === "academic" ? (
                <div className="proj-modal-grid">
                  <div>
                    <h3 className="proj-modal-title">BioScan</h3>
                    <p className="proj-modal-desc">
                      BioScan is a web application built to identify and classify biomedical waste from uploaded images for academic research and capstone demonstration.
                    </p>

                    <ul className="proj-modal-list">
                      {CONSOLE_POINTS.map((p) => (
                        <li key={p}>
                          <Lucide.CheckCircle2 size={17} className="proj-modal-list-icon is-coral" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      className="proj-modal-cta"
                      href="https://bio-scan-pigh.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="proj-cta-circle" aria-hidden="true">
                        <Lucide.ExternalLink size={14} />
                      </span>
                      <span>Open BioScan</span>
                    </a>
                  </div>

                  <div className="proj-modal-visual">
                    <img
                      src="./Image/BioScan.png"
                      alt="BioScan dashboard preview"
                      className="proj-modal-image"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <div className="proj-croftu-header">
                    <div>
                      <h3 className="proj-modal-title">Croftu</h3>
                      <p className="proj-modal-desc">
                        Croftu is a community marketplace and store operations platform hosted on Cloudflare Workers. It connects neighborhood buyers with food, handmade items, and services alongside merchant POS, inventory, reservation, and moderation tools.
                      </p>
                    </div>
                    <a
                      className="proj-modal-cta"
                      href="https://croftu.heraldalalim2.workers.dev/#/dev"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="proj-cta-circle" aria-hidden="true">
                        <Lucide.ExternalLink size={14} />
                      </span>
                      <span>Open Croftu</span>
                    </a>
                  </div>

                  {/* Role Selector (For Everyone / For Shop Owner / For Dev (Admin)) */}
                  <div className="proj-role-tabs" role="tablist" aria-label="Croftu roles">
                    {CROFTU_ROLES.map((role) => (
                      <button
                        key={role.id}
                        type="button"
                        role="tab"
                        aria-selected={croftuRole === role.id}
                        className={`proj-role-tab ${croftuRole === role.id ? "is-active" : ""}`}
                        onClick={() => handleSelectRole(role.id)}
                      >
                        <span>{role.label}</span>
                        <span className="proj-role-count">{role.badge}</span>
                      </button>
                    ))}
                  </div>

                  {/* Active Role Screen Explanation + Preview Stage (Only Shown When Clicked) */}
                  {activeRoleData && activeScreen ? (
                    <div className="proj-role-panel">
                      <p className="proj-role-intro">
                        <strong>{activeScreen.title}:</strong> {activeScreen.description}
                      </p>

                      <div className="proj-croftu-stage">
                        <div className="proj-croftu-preview">
                          <button
                            type="button"
                            className="proj-nav-btn proj-nav-btn--prev"
                            onClick={handlePrevScreen}
                            aria-label="Previous screen"
                          >
                            &#8249;
                          </button>
                          <img
                            src={activeScreen.src}
                            alt={`${activeRoleData.label} ${activeScreen.title}`}
                            className="proj-croftu-img"
                          />
                          <button
                            type="button"
                            className="proj-nav-btn proj-nav-btn--next"
                            onClick={handleNextScreen}
                            aria-label="Next screen"
                          >
                            &#8250;
                          </button>
                        </div>
                        <div className="proj-croftu-caption">
                          <span>
                            {activeRoleData.label} · <strong>{activeScreen.title}</strong>
                          </span>
                          <span>
                            {screenIndex + 1} / {activeRoleData.screens.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="proj-role-placeholder">
                      <Lucide.Layers size={20} />
                      <span>
                        Choose <strong>For Everyone</strong>, <strong>For Shop Owner</strong>, or{" "}
                        <strong>For Dev (Admin)</strong> above to view interface screens.
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function describePhWeather(code) {
  if (code === 0) return "Clear Sky";
  if (code >= 1 && code <= 2) return "Partly Cloudy";
  if (code === 3) return "Overcast";
  if (code === 45 || code === 48) return "Morning Haze";
  if (code >= 51 && code <= 57) return "Light Drizzle";
  if (code >= 61 && code <= 67) return "Tropical Rain";
  if (code >= 80 && code <= 82) return "Rain Showers";
  if (code >= 95) return "Thunderstorm";
  return "Partly Cloudy";
}

function formatZoneClock(nowMs, timeZone) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(nowMs));
  } catch (e) {
    return "--:--";
  }
}

function formatIssueMonthYear(nowMs) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      month: "short",
      year: "numeric",
    })
      .format(new Date(nowMs))
      .toUpperCase();
  } catch (e) {
    return "DEC 2026";
  }
}

const BARCODE_BARS = [
  4, 2, 2, 6, 3, 2, 4, 2, 2, 5, 2, 3, 2, 6, 2, 2, 4, 3, 2, 5, 2, 2, 3, 4, 2, 6, 2, 2, 4, 2, 5, 3, 2, 2, 4, 3, 2, 6, 2, 4,
];

function MagazineBarcode() {
  let y = 0;
  const rects = [];
  BARCODE_BARS.forEach((w, idx) => {
    const gap = idx % 3 === 0 ? 4 : 2;
    rects.push(<rect key={idx} x="0" y={y} width="54" height={w} fill="#141413" />);
    y += w + gap;
  });

  return (
    <div className="mag-barcode-wrap" aria-hidden="true">
      <svg
        className="mag-barcode-svg"
        viewBox={`0 0 54 ${y}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {rects}
      </svg>
      <span className="mag-barcode-digits">2 02608 15048 0</span>
    </div>
  );
}

/* 4. TOOLS & TECHNOLOGIES — Minimal High-Contrast Magazine Spread + 3D Globe */
function ToolsSection() {
  const [selectedToolIdx, setSelectedToolIdx] = React.useState(null);
  const [clockNow, setClockNow] = React.useState(() => Date.now());
  const [phWeather, setPhWeather] = React.useState({
    status: "loading",
    tempC: null,
    code: 1,
  });
  const sectionRef = React.useRef(null);
  const stageRef = React.useRef(null);
  const cardRefs = React.useRef([]);
  const renderNowRef = React.useRef(null);
  const globeState = React.useRef({
    rotX: 0.24,
    rotY: 0.15,
    velX: 0,
    velY: 0,
    autoFactor: 1,
    isHovered: false,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    moved: false,
  });

  React.useEffect(() => {
    const timer = window.setInterval(() => setClockNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  React.useEffect(() => {
    let active = true;
    const ctrl = new AbortController();
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=14.5995&longitude=120.9842&current=temperature_2m,weather_code&timezone=Asia%2FManila",
      { signal: ctrl.signal }
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("weather status"))))
      .then((json) => {
        if (!active || !json || !json.current) return;
        const c = json.current;
        setPhWeather({
          status: "ready",
          tempC: Math.round(c.temperature_2m),
          code: Number.isFinite(c.weather_code) ? c.weather_code : 1,
        });
      })
      .catch(() => {
        if (!active) return;
        setPhWeather((prev) => (prev.status === "ready" ? prev : { ...prev, status: "fallback" }));
      });
    return () => {
      active = false;
      ctrl.abort();
    };
  }, []);

  // Uniformly spaced points across a true unit sphere S^2 (Thomson repulsion for max equal separation)
  const globeItems = React.useMemo(() => {
    const n = FEATURES.length;
    const pts = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = n === 1 ? 0 : 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const t = goldenAngle * i;
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }

    const forces = Array.from({ length: n }, () => [0, 0, 0]);
    for (let step = 0; step < 360; step++) {
      for (let i = 0; i < n; i++) {
        forces[i][0] = 0;
        forces[i][1] = 0;
        forces[i][2] = 0;
      }
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const dx = pts[i][0] - pts[j][0];
          const dy = pts[i][1] - pts[j][1];
          const dz = pts[i][2] - pts[j][2];
          const d2 = Math.max(1e-5, dx * dx + dy * dy + dz * dz);
          const inv = 1 / (d2 * Math.sqrt(d2));
          const fx = dx * inv;
          const fy = dy * inv;
          const fz = dz * inv;
          forces[i][0] += fx;
          forces[i][1] += fy;
          forces[i][2] += fz;
          forces[j][0] -= fx;
          forces[j][1] -= fy;
          forces[j][2] -= fz;
        }
      }
      for (let i = 0; i < n; i++) {
        const nx = pts[i][0] + 0.01 * forces[i][0];
        const ny = pts[i][1] + 0.01 * forces[i][1];
        const nz = pts[i][2] + 0.01 * forces[i][2];
        const norm = Math.hypot(nx, ny, nz) || 1;
        pts[i][0] = nx / norm;
        pts[i][1] = ny / norm;
        pts[i][2] = nz / norm;
      }
    }

    return FEATURES.map((feature, i) => ({
      featureIdx: i,
      feature,
      x: pts[i][0],
      y: pts[i][1],
      z: pts[i][2],
    }));
  }, []);

  React.useEffect(() => {
    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastTime = performance.now();
    let rafId = null;
    let isVisible = true;
    let resizeTimer = null;

    const layoutGlobe = () => {
      const st = globeState.current;
      const cosY = Math.cos(st.rotY);
      const sinY = Math.sin(st.rotY);
      const cosX = Math.cos(st.rotX);
      const sinX = Math.sin(st.rotX);

      // Equal radius R across X, Y, Z sized generously for a bold, commanding 3D globe
      const vw = window.innerWidth;
      const stageW = stageRef.current ? stageRef.current.clientWidth : vw;
      const stageH = stageRef.current ? stageRef.current.clientHeight : 520;
      const fitDim = Math.min(stageW, stageH + 90);
      const R =
        vw < 640
          ? Math.max(92, Math.min(130, (stageW - 116) / 2.24))
          : vw < 900
            ? Math.max(134, Math.min(196, (stageW - 100) / 2.15))
            : Math.min(340, Math.max(205, (fitDim - 72) / 2));
      const baseScale =
        vw >= 1100
          ? Math.min(1.12, Math.max(0.9, fitDim / 480))
          : vw < 640
            ? Math.max(0.86, Math.min(0.96, vw / 410))
            : Math.max(0.76, vw / 1020);

      const toolsEl = sectionRef.current;
      const rawToolsP = toolsEl ? parseFloat(toolsEl.style.getPropertyValue("--tools-p") || "1") : 1;
      const toolsP = Number.isFinite(rawToolsP) ? rawToolsP : 1;
      const radiusExpand = reducedMotion ? 1 : 0.62 + 0.38 * toolsP;
      const effectiveR = R * radiusExpand;

      for (let i = 0; i < globeItems.length; i++) {
        const item = globeItems[i];
        const el = cardRefs.current[i];
        if (!el) continue;

        // Horizontal left-to-right arc yaw, then bottom-to-top vertical pitch
        const x1 = item.x * cosY + item.z * sinY;
        const z1 = -item.x * sinY + item.z * cosY;
        const y2 = item.y * cosX - z1 * sinX;
        const z2 = item.y * sinX + z1 * cosX;

        const px = x1 * effectiveR * 1.12;
        const py = y2 * effectiveR * 0.94;
        const pz = z2 * effectiveR;

        const depthNorm = (z2 + 1) / 2; // 0 (receding back) .. 1 (front center)
        const scale = (0.68 + depthNorm * 0.32) * baseScale;
        const opacity = 0.42 + depthNorm * 0.58;
        const blurPx = !reducedMotion && depthNorm < 0.28 ? ((0.28 - depthNorm) / 0.28) * 0.7 : 0;

        // Subtle globe tangent tilt (kept within ±20deg so cards remain crisp and legible)
        const tiltY = x1 * 20;
        const tiltX = -y2 * 16;

        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, ${pz.toFixed(1)}px) rotateY(${tiltY.toFixed(1)}deg) rotateX(${tiltX.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = blurPx > 0.06 ? `blur(${blurPx.toFixed(2)}px)` : "none";
        el.style.zIndex = String(10 + Math.round(depthNorm * 90));
      }
    };

    renderNowRef.current = layoutGlobe;

    const tick = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const st = globeState.current;

      // Smoothly pause/decelerate on hover or hold, smoothly accelerate back on release
      const targetAuto = st.isHovered || st.isDragging || reducedMotion ? 0 : 1;
      st.autoFactor += (targetAuto - st.autoFactor) * Math.min(1, dt * 6.5);

      if (!st.isDragging) {
        // Auto bottom-to-top rotation (rotX) + subtle left-to-right arc sweep (rotY)
        st.rotX += dt * 0.34 * st.autoFactor + st.velX * dt;
        st.rotY += dt * 0.21 * st.autoFactor + st.velY * dt;

        // Smooth inertial damping after drag release
        const decay = Math.exp(-5.0 * dt);
        st.velX *= decay;
        st.velY *= decay;
        if (Math.abs(st.velX) < 0.002) st.velX = 0;
        if (Math.abs(st.velY) < 0.002) st.velY = 0;
      }

      layoutGlobe();

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    layoutGlobe();

    let observer = null;
    if (!reducedMotion && "IntersectionObserver" in window && sectionRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible && rafId === null) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(tick);
          }
        },
        { rootMargin: "200px" }
      );
      observer.observe(sectionRef.current);
    }

    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(layoutGlobe, 70);
    };
    let lastScrollY = window.scrollY;
    const onScrollSpin = () => {
      if (!isVisible || reducedMotion) return;
      const curY = window.scrollY;
      const delta = curY - lastScrollY;
      lastScrollY = curY;
      const st = globeState.current;
      if (!st.isDragging && Math.abs(delta) > 0.5) {
        st.rotX += delta * 0.0022;
        st.rotY += delta * 0.0014;
        st.velX = Math.max(-2.5, Math.min(2.5, st.velX + delta * 0.0065));
        st.velY = Math.max(-2.0, Math.min(2.0, st.velY + delta * 0.0034));
        layoutGlobe();
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScrollSpin, { passive: true });
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScrollSpin);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      if (observer) observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [globeItems]);

  React.useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setSelectedToolIdx(null);
    }
    if (selectedToolIdx !== null) {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [selectedToolIdx]);

  const onGlobePointerEnter = () => {
    globeState.current.isHovered = true;
  };

  const onGlobePointerDown = (e) => {
    const st = globeState.current;
    st.isDragging = true;
    st.moved = false;
    st.velX = 0;
    st.velY = 0;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
  };

  const onGlobePointerMove = (e) => {
    const st = globeState.current;
    if (!st.isDragging) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) st.moved = true;

    const dRotY = dx * 0.0055;
    const dRotX = -dy * 0.0055;
    st.rotY += dRotY;
    st.rotX += dRotX;
    // Capture inertial velocity (rad/s) capped safely
    st.velY = Math.max(-2.6, Math.min(2.6, dRotY * 45));
    st.velX = Math.max(-2.6, Math.min(2.6, dRotX * 45));

    st.lastX = e.clientX;
    st.lastY = e.clientY;
    if (renderNowRef.current) renderNowRef.current();
  };

  const onGlobePointerUp = () => {
    globeState.current.isDragging = false;
  };

  const onGlobePointerLeave = () => {
    globeState.current.isDragging = false;
    globeState.current.isHovered = false;
  };

  const activeTool = selectedToolIdx !== null ? FEATURES[selectedToolIdx] : null;
  const weatherLabel = describePhWeather(phWeather.code);
  const phClock = formatZoneClock(clockNow, "Asia/Manila");
  const issueDate = formatIssueMonthYear(clockNow);

  return (
    <section
      ref={sectionRef}
      className="orbit-tools-section"
      id="tools"
      aria-label="Tools and Technologies"
    >
      {/* Minimal Top Masthead: Title Left, Magazine Issue Stamp Right */}
      <div className="orbit-top-row">
        <div className="orbit-top-left">
          <span className="orbit-eyebrow">
            <Lucide.Cpu size={14} />
            TOOLS &amp; TECHNOLOGIES
          </span>
          <h2 className="orbit-headline">
            <em>Tools</em> I
            <br />
            Can Build With
          </h2>
          <button
            type="button"
            className="orbit-orb-link"
            onClick={() => setSelectedToolIdx(0)}
          >
            <span>Always Exploring More</span>
          </button>
        </div>

        <div className="orbit-top-right">
          <span className="mag-issue-no">NO. {String(FEATURES.length).padStart(3, "0")}</span>
          <span className="mag-issue-date">{issueDate}</span>
        </div>
      </div>

      {/* Editorial Cover Spread: Left Spine + Barcode | Center 3D Globe | 3 Minimal Right Blocks */}
      <div className="orbit-magazine-spread">
        {/* Left Spine Column: Rotated Display Wordmark + Retail Barcode */}
        <aside className="orbit-mag-col orbit-mag-col--left" aria-hidden="true">
          <div className="mag-spine-lockup">
            <div className="mag-spine-kicker">
              <span>PORTFOLIO</span>
              <span>FEATURE</span>
            </div>
            <div className="mag-spine-title">
              <span className="mag-spine-the">THE</span>
              <span className="mag-spine-word">STACK</span>
            </div>
          </div>
          <MagazineBarcode />
        </aside>

        {/* Center Feature Column: Larger 3D Rotating Sphere with Subtle Watermark (No Circle) */}
        <div className="orbit-mag-center">
          <div
            ref={stageRef}
            className="orbit-sphere-stage"
            onPointerEnter={onGlobePointerEnter}
            onPointerDown={onGlobePointerDown}
            onPointerMove={onGlobePointerMove}
            onPointerUp={onGlobePointerUp}
            onPointerCancel={onGlobePointerUp}
            onPointerLeave={onGlobePointerLeave}
          >
            <div className="orbit-stack-watermark" aria-hidden="true">STACK</div>
            <div className="orbit-sphere-origin">
              {globeItems.map((item, i) => (
                <button
                  key={`globe-tool-${i}`}
                  type="button"
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="orbit-tool-card"
                  onClick={() => {
                    if (!globeState.current.moved) setSelectedToolIdx(item.featureIdx);
                  }}
                  title={item.feature.title}
                >
                  <div className="orbit-tool-logo">{item.feature.icon}</div>
                  <span className="orbit-tool-name">{item.feature.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side Column: 3 Sparse High-Contrast Data Blocks Separated by 1px Hairline Dividers */}
        <aside className="orbit-mag-col orbit-mag-col--right" aria-label="Featured Stack Info">
          <div className="mag-feature-block">
            <span className="mag-feature-tag">WEATHER &middot; PHILIPPINES</span>
            <strong className="mag-feature-big">
              {phWeather.tempC !== null ? `${phWeather.tempC}°C Manila` : "Manila, PH"}
            </strong>
            <span className="mag-feature-sub">
              {phWeather.status === "ready" ? `${weatherLabel} · ${phClock}` : `PHT · ${phClock}`}
            </span>
          </div>

          <div className="mag-feature-block">
            <span className="mag-feature-tag">CORE BUILD</span>
            <strong className="mag-feature-big">UI, API &amp; Cloud</strong>
            <span className="mag-feature-sub">React, FastAPI &amp; Cloudflare</span>
          </div>

          <div className="mag-feature-block">
            <span className="mag-feature-tag">DIRECTORY</span>
            <button
              type="button"
              className="mag-feature-btn"
              onClick={() => setSelectedToolIdx(0)}
            >
              Inspect {FEATURES.length} Tools &#8599;
            </button>
            <span className="mag-feature-sub">480h Client Work &middot; 15 Core Tools</span>
          </div>
        </aside>
      </div>

      {/* Bottom Magazine Colophon + Center Pill */}
      <div className="orbit-bottom-row">
        <p className="orbit-bottom-desc">
          A modular stack combining clean interfaces, Python APIs, cloud tooling, and interactive prototypes.
        </p>

        <button
          type="button"
          className="orbit-center-pill"
          onClick={() => setSelectedToolIdx(0)}
        >
          <span className="orbit-plus-circle" aria-hidden="true">+</span>
          <span>
            Stack <sup>{FEATURES.length}</sup>
          </span>
          <span className="orbit-pill-sep" aria-hidden="true" />
          <span>Explore Tools</span>
        </button>

        <div className="orbit-bottom-right" aria-hidden="true">
          <span className="orbit-pixel-word">Stack</span>
          <span className="orbit-bottom-sub">Built to Ship</span>
        </div>
      </div>

      {/* Tool Detail Modal (Click Any Tile or CTA) */}
      {activeTool && (
        <div
          className="clay-modal-backdrop"
          onClick={() => setSelectedToolIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="clay-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="clay-modal-top">
              <span className="clay-tag">Tools &amp; Technologies</span>
              <button
                type="button"
                className="clay-close-btn"
                onClick={() => setSelectedToolIdx(null)}
                aria-label="Close tool details"
              >
                <Lucide.X size={18} />
              </button>
            </div>

            <div className="orbit-modal-body">
              <div className="orbit-modal-icon">{activeTool.icon}</div>
              <div className="orbit-modal-info">
                <h3 className="clay-project-name">{activeTool.title}</h3>
                <p className="clay-desc">{activeTool.text}</p>
                <div className="orbit-modal-nav">
                  <button
                    type="button"
                    className="clay-btn"
                    onClick={() =>
                      setSelectedToolIdx((prev) => (prev - 1 + FEATURES.length) % FEATURES.length)
                    }
                  >
                    &#8249; Previous
                  </button>
                  <button
                    type="button"
                    className="clay-btn"
                    onClick={() => setSelectedToolIdx((prev) => (prev + 1) % FEATURES.length)}
                  >
                    Next &#8250;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const FOLIO_STAGE_CARDS = [
  // Wave 1 (Primary 9 cards matching the exact asymmetric layout at ~0.45 progress)
  {
    certIdx: 0,
    wave: 1,
    title: "AWS Certified AI Practitioner",
    sub: "Amazon Web Services",
    bg: "#ef4423",
    ink: "#111111",
    badge: "./Image/certificates/aws-certified-ai-practitioner.png",
    posClass: "folio-card--tl",
    baseRot: -9,
    side: -1,
    depth: "outer",
    inwardX: 125,
    inwardY: 78,
    arrivalRot: -8,
    parallaxY: -152,
    driftRot: -5.2,
    topRow: true,
  },
  {
    certIdx: 1,
    wave: 1,
    title: "IT Specialist: Data Analytics",
    sub: "Certiport · Credly",
    bg: "#1d4ed8",
    ink: "#ffffff",
    badge: "./Image/certificates/it-specialist-data-analytics.png",
    posClass: "folio-card--ml",
    baseRot: 7,
    side: -1,
    depth: "outer",
    inwardX: 120,
    inwardY: -64,
    arrivalRot: 7,
    parallaxY: -136,
    driftRot: 4.6,
    topRow: false,
  },
  {
    certIdx: 2,
    wave: 1,
    title: "Excel Associate (2019)",
    sub: "Microsoft Office Specialist",
    bg: "#cbb4f6",
    ink: "#111111",
    badge: "./Image/certificates/microsoft-office-specialist-excel-associate-office-2019.png",
    posClass: "folio-card--bl",
    baseRot: -6,
    side: -1,
    depth: "outer",
    inwardX: 88,
    inwardY: -82,
    arrivalRot: -6,
    parallaxY: -116,
    driftRot: -4.2,
    topRow: false,
  },
  {
    certIdx: 3,
    wave: 1,
    title: "Foundations of UX Design",
    sub: "Google · Coursera",
    bg: "#d4d4d8",
    ink: "#111111",
    badge: "./Image/certificates/Foundations of User Experience (UX) Design.jpg",
    posClass: "folio-card--tcl",
    baseRot: 9,
    side: -1,
    depth: "inner",
    inwardX: 74,
    inwardY: 84,
    arrivalRot: 7,
    parallaxY: -64,
    driftRot: 3.5,
    topRow: true,
  },
  {
    certIdx: 7,
    wave: 1,
    title: "Intro to Machine Learning",
    sub: "Duke University · Coursera",
    bg: "#141414",
    ink: "#d9f932",
    badge: "./Image/certificates/Introduction to Machine Learning.jpg",
    posClass: "folio-card--tcr",
    baseRot: -9,
    side: 1,
    depth: "inner",
    inwardX: -74,
    inwardY: 84,
    arrivalRot: -7,
    parallaxY: -62,
    driftRot: -3.5,
    topRow: true,
  },
  {
    certIdx: 8,
    wave: 1,
    title: "Data Mining Methods",
    sub: "CU Boulder · Coursera",
    bg: "#ffffff",
    ink: "#111111",
    accentLine: "#ef4423",
    badge: "./Image/certificates/Data Mining Methods.jpg",
    posClass: "folio-card--tr",
    baseRot: 7,
    side: 1,
    depth: "outer",
    inwardX: -128,
    inwardY: 42,
    arrivalRot: 8,
    parallaxY: -148,
    driftRot: 5.4,
    topRow: true,
  },
  {
    certIdx: 9,
    wave: 1,
    title: "Software Engineering",
    sub: "IBM · Coursera",
    bg: "#e7f128",
    ink: "#111111",
    badge: "./Image/certificates/Introduction to Software Engineering.jpg",
    posClass: "folio-card--mr",
    baseRot: -6,
    side: 1,
    depth: "outer",
    inwardX: -92,
    inwardY: -82,
    arrivalRot: -7,
    parallaxY: -134,
    driftRot: -4.6,
    topRow: false,
  },
  {
    certIdx: 12,
    wave: 1,
    title: "Virtual Internship Certificate",
    sub: "KPO Architecture · 480h",
    bg: "#13584f",
    ink: "#f8fafc",
    badge: "./Image/certificates/internship certification.jpg",
    posClass: "folio-card--bc1",
    baseRot: 6,
    side: -1,
    depth: "inner",
    inwardX: 38,
    inwardY: -90,
    arrivalRot: 5,
    parallaxY: -54,
    driftRot: 3.2,
    topRow: false,
  },
  {
    certIdx: 11,
    wave: 1,
    title: "Programming IoT Boards",
    sub: "POSTECH · Coursera",
    bg: "#f3f4f6",
    ink: "#111111",
    badge: "./Image/certificates/Introduction and Programming with IoT Boards.jpg",
    posClass: "folio-card--bc2",
    baseRot: -5,
    side: 1,
    depth: "inner",
    inwardX: -38,
    inwardY: -90,
    arrivalRot: -5,
    parallaxY: -56,
    driftRot: -3.2,
    topRow: false,
  },
  // Wave 2 (Extra 4 credentials entering gently from below in the outer lanes during 0.47 -> 0.72)
  {
    certIdx: 4,
    wave: 2,
    w2Idx: 0,
    title: "Start the UX Design Process",
    sub: "Google · Coursera",
    bg: "#fde68a",
    ink: "#111111",
    badge: "./Image/certificates/Start the UX Design Process Empathize Define and Ideate.jpg",
    posClass: "folio-card--w2-l1",
    baseRot: -6,
    side: -1,
    depth: "outer",
  },
  {
    certIdx: 5,
    wave: 2,
    w2Idx: 1,
    title: "Conduct UX Research",
    sub: "Google · Coursera",
    bg: "#bae6fd",
    ink: "#111111",
    badge: "./Image/certificates/Conduct UX Research and Test Early Concepts.jpg",
    posClass: "folio-card--w2-l2",
    baseRot: 5,
    side: -1,
    depth: "inner",
  },
  {
    certIdx: 6,
    wave: 2,
    w2Idx: 2,
    title: "UX for Social Good",
    sub: "Google · Coursera",
    bg: "#bbf7d0",
    ink: "#111111",
    badge: "./Image/certificates/Design a User Experience for Social Good & Prepare for Jobs.jpg",
    posClass: "folio-card--w2-r1",
    baseRot: -5,
    side: 1,
    depth: "inner",
  },
  {
    certIdx: 10,
    wave: 2,
    w2Idx: 3,
    title: "Networking & Storage",
    sub: "IBM · Coursera",
    bg: "#1b4332",
    ink: "#f8fafc",
    badge: "./Image/certificates/Introduction to Networking and Storage.jpg",
    posClass: "folio-card--w2-r2",
    baseRot: 6,
    side: 1,
    depth: "outer",
  },
];

function smooth01(t) {
  const c = t < 0 ? 0 : t > 1 ? 1 : t;
  return c * c * (3 - 2 * c);
}

function rangeP(p, a, b) {
  return clamp01((p - a) / (b - a));
}

/* 5. CERTIFICATIONS — Sticky Scroll-Scrubbed Folio Room Orbit Gallery */
function CertificationsSection() {
  const [query, setQuery] = React.useState("");
  const [selectedCert, setSelectedCert] = React.useState(null);
  const [isDesktop, setIsDesktop] = React.useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  const sectionRef = React.useRef(null);
  const stageRef = React.useRef(null);
  const centerRef = React.useRef(null);
  const slotRefs = React.useRef([]);

  const trimmedQuery = query.trim().toLowerCase();
  const isFiltered = Boolean(trimmedQuery);

  const filteredCerts = React.useMemo(() => {
    return CERTIFICATIONS.filter((cert) => {
      return (
        !trimmedQuery ||
        cert.title.toLowerCase().includes(trimmedQuery) ||
        cert.issuer.toLowerCase().includes(trimmedQuery) ||
        cert.description.toLowerCase().includes(trimmedQuery)
      );
    });
  }, [trimmedQuery]);

  const displayedOrbitCards = React.useMemo(() => {
    if (!isFiltered) {
      return FOLIO_STAGE_CARDS.map((card) => ({
        ...card,
        cert: CERTIFICATIONS[card.certIdx],
      }));
    }
    return filteredCerts.map((cert, i) => {
      const origIdx = CERTIFICATIONS.indexOf(cert);
      const matchedSlot =
        FOLIO_STAGE_CARDS.find((s) => s.certIdx === origIdx) ||
        FOLIO_STAGE_CARDS[i % FOLIO_STAGE_CARDS.length];
      return {
        ...matchedSlot,
        cert,
        title: matchedSlot.title || cert.title,
        sub: matchedSlot.sub || cert.issuer,
        badge: cert.badge,
      };
    });
  }, [isFiltered, filteredCerts]);

  slotRefs.current = slotRefs.current.slice(0, displayedOrbitCards.length);

  React.useEffect(() => {
    const onResize = () => {
      const next = window.innerWidth >= 1024;
      setIsDesktop((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  React.useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resetInlineStyles = (showWave2) => {
      if (centerRef.current) {
        centerRef.current.style.transform = "";
        centerRef.current.style.opacity = "";
      }
      slotRefs.current.forEach((slotEl, i) => {
        if (!slotEl) return;
        const card = displayedOrbitCards[i];
        slotEl.style.transform = "";
        if (!showWave2 && card && card.wave === 2) {
          slotEl.style.opacity = "0";
          slotEl.style.pointerEvents = "none";
        } else {
          slotEl.style.opacity = "";
          slotEl.style.pointerEvents = "";
        }
      });
    };

    if (isFiltered || reducedMotion) {
      sectionEl.dataset.certProgress = "0.4500";
      resetInlineStyles(isFiltered);
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
      return;
    }

    if (!isDesktop) {
      sectionEl.dataset.certProgress = "0.4500";
      resetInlineStyles(true);
      let rafId = null;
      const updateMobileParallax = () => {
        rafId = null;
        const rect = sectionEl.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const shift = Math.max(-1, Math.min(1, (vh * 0.45 - rect.top) / (vh * 1.1)));
        slotRefs.current.forEach((slotEl, i) => {
          if (!slotEl) return;
          const dir = i % 2 === 0 ? -1 : 1;
          const y = shift * dir * 8;
          slotEl.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        });
      };
      const schedule = () => {
        if (rafId === null) rafId = window.requestAnimationFrame(updateMobileParallax);
      };
      updateMobileParallax();
      window.addEventListener("scroll", schedule, { passive: true });
      return () => {
        window.removeEventListener("scroll", schedule);
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }

    // Desktop (>= 1024px) continuous 0 -> 1 scroll-scrubbed choreography
    const parAnchor = smooth01(rangeP(0.45, 0.28, 0.72));

    const applyProgress = (rawP) => {
      const p = clamp01(rawP);
      sectionEl.dataset.certProgress = p.toFixed(4);

      if (centerRef.current) {
        const tArr = smooth01(rangeP(p, 0.0, 0.28));
        const tExit = smooth01(rangeP(p, 0.7, 1.0));
        const cScale = (0.94 + 0.06 * tArr) * (1 - 0.03 * tExit);
        const cY = (1 - tArr) * 22 - 52 * tExit;
        const cOp = (0.38 + 0.62 * tArr) * (1 - 0.42 * tExit);
        centerRef.current.style.transform = `translate3d(0, ${cY.toFixed(2)}px, 0) scale(${cScale.toFixed(4)})`;
        centerRef.current.style.opacity = cOp.toFixed(3);
      }

      for (let i = 0; i < displayedOrbitCards.length; i++) {
        const slotEl = slotRefs.current[i];
        const card = displayedOrbitCards[i];
        if (!slotEl || !card) continue;

        if (card.wave === 1) {
          const stagger = i * 0.011;
          const tIn = smooth01(rangeP(p, stagger, 0.3 + stagger));
          const parRaw = smooth01(rangeP(p, 0.28, 0.72)) - parAnchor;
          const parDelta = parRaw * tIn;
          const tOut = smooth01(rangeP(p, 0.7, 1.0));

          const dx =
            card.inwardX * (1 - tIn) +
            card.side * (card.depth === "outer" ? 68 : 42) * tOut;
          const dy =
            card.inwardY * (1 - tIn) +
            card.parallaxY * parDelta -
            (card.depth === "outer" ? 168 : 118) * tOut;
          const scale = (0.85 + 0.15 * tIn) * (1 - 0.06 * tOut);
          const rot =
            card.arrivalRot * (1 - tIn) +
            card.driftRot * (parDelta / (1 - parAnchor)) +
            card.side * 5.5 * tOut;
          const topFade = card.topRow ? 1 - 0.36 * smooth01(rangeP(p, 0.5, 0.72)) : 1;
          const opacity = (0.48 + 0.52 * tIn) * topFade * (1 - 0.92 * tOut);

          slotEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          slotEl.style.opacity = opacity.toFixed(3);
          slotEl.style.pointerEvents = opacity > 0.18 ? "auto" : "none";
        } else {
          const w = card.w2Idx || 0;
          const tW2 = smooth01(rangeP(p, 0.47 + w * 0.024, 0.67 + w * 0.018));
          const tOut = smooth01(rangeP(p, 0.72, 1.0));

          const dx =
            card.side *
            (-26 * (1 - tW2) + (card.depth === "outer" ? 64 : 40) * tOut);
          const dy =
            (1 - tW2) * 195 -
            tW2 * (card.depth === "outer" ? 36 : 18) -
            (card.depth === "outer" ? 155 : 115) * tOut;
          const scale = (0.85 + 0.15 * tW2) * (1 - 0.06 * tOut);
          const rot = card.side * (-7 * (1 - tW2) + 5 * tOut);
          const opacity = tW2 * (1 - 0.92 * tOut);

          slotEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          slotEl.style.opacity = opacity.toFixed(3);
          slotEl.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
        }
      }
    };

    const computeRawProgress = () => {
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startTop = vh * 0.28;
      const endTop = vh * 0.96 - rect.height;
      const total = startTop - endTop;
      return total > 0 ? clamp01((startTop - rect.top) / total) : 0;
    };

    if (window.gsap) {
      const proxy = { p: computeRawProgress() };
      applyProgress(proxy.p);

      const scrubTo = window.gsap.quickTo(proxy, "p", {
        duration: 0.72,
        ease: "power2.out",
        onUpdate: () => applyProgress(proxy.p),
      });

      const onScroll = () => {
        scrubTo(computeRawProgress());
      };

      const onResize = () => {
        const nextP = computeRawProgress();
        proxy.p = nextP;
        applyProgress(nextP);
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });

      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        window.gsap.killTweensOf(proxy);
      };
    }

    // Zero-dependency critically-damped lerp fallback if GSAP CDN is offline
    let currentP = computeRawProgress();
    let targetP = currentP;
    let rafId = null;
    applyProgress(currentP);

    const tick = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.0006) {
        currentP = targetP;
        applyProgress(currentP);
        rafId = null;
        return;
      }
      currentP += diff * 0.14;
      applyProgress(currentP);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetP = computeRawProgress();
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isFiltered, isDesktop, displayedOrbitCards]);

  const modalPool = isFiltered && filteredCerts.length > 0 ? filteredCerts : CERTIFICATIONS;
  const activeModalIdx = selectedCert
    ? modalPool.findIndex((c) => c.title === selectedCert.title)
    : -1;

  function stepModal(delta) {
    if (!modalPool.length) return;
    const baseIdx = activeModalIdx >= 0 ? activeModalIdx : 0;
    const nextIdx = (baseIdx + delta + modalPool.length) % modalPool.length;
    setSelectedCert(modalPool[nextIdx]);
  }

  function openCredentialBrowser() {
    if (modalPool.length > 0) setSelectedCert(modalPool[0]);
  }

  React.useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setSelectedCert(null);
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
    }
    if (selectedCert) {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [selectedCert, activeModalIdx, modalPool]);

  return (
    <section
      ref={sectionRef}
      className={`folio-section ${isFiltered ? "is-filtered" : ""}`}
      id="certifications"
      aria-label="Certification and Micro Credential"
    >
      <div className="folio-sticky-stage" ref={stageRef}>
        {/* Top Meta Bar (Pinned cleanly above floating cards) */}
        <div className="folio-top-bar">
          <div className="folio-meta-left">
            <span>{CERTIFICATIONS.length} verified micro credentials</span>
            <span>Credly &amp; Coursera</span>
          </div>

          <div className="folio-search-wrap">
            <Lucide.Search size={14} />
            <input
              id="cert-search"
              name="cert-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search certifications & micro credentials..."
              aria-label="Search certifications and micro credentials"
            />
            {query && (
              <button
                type="button"
                className="folio-search-clear"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <Lucide.X size={13} />
              </button>
            )}
          </div>

          <button
            type="button"
            className="folio-shelf-pill"
            onClick={openCredentialBrowser}
          >
            <span>All Micro Credentials</span>
            <span className="folio-shelf-count">{CERTIFICATIONS.length}</span>
          </button>
        </div>

        {/* Orbiting Perimeter Micro Credential Cards (Nested Scroll Slot + Hover Card) */}
        <div className="folio-stage">
          <div className="folio-orbit-layer" aria-label="Certification and Micro Credential Gallery">
            {displayedOrbitCards.map((card, i) => (
              <div
                key={`${card.title}-${i}`}
                ref={(el) => {
                  slotRefs.current[i] = el;
                }}
                className={`folio-card-slot ${!isFiltered ? card.posClass : "folio-card-slot--filtered"} ${card.wave === 2 && !isFiltered ? "is-wave2" : ""}`}
              >
                <button
                  type="button"
                  className="folio-card"
                  style={{
                    backgroundColor: card.bg,
                    color: card.ink,
                    "--base-rot": isFiltered ? "0deg" : `${card.baseRot || 0}deg`,
                  }}
                  onClick={() => setSelectedCert(card.cert)}
                >
                  {card.badge && (
                    <img src={card.badge} alt="" className="folio-card-badge" />
                  )}
                  <div className="folio-card-copy">
                    <span className="folio-card-title">{card.title}</span>
                    {card.accentLine && (
                      <span
                        className="folio-card-rule"
                        style={{ backgroundColor: card.accentLine }}
                      />
                    )}
                    <span className="folio-card-sub">{card.sub}</span>
                  </div>
                </button>
              </div>
            ))}
          </div>

          <div className="folio-center" ref={centerRef}>
            <h2 className="folio-title">
              Certification &amp;
              <br />
              <span className="folio-title-accent">Micro Credential.</span>
            </h2>
            <p className="folio-sub">
              Verified badges and course certificates across cloud AI, UX design, data analytics, and software systems.
            </p>

            <button
              type="button"
              className="folio-cta"
              onClick={openCredentialBrowser}
            >
              <span>View Micro Credentials</span>
              <span>&#8594;</span>
            </button>

            {isFiltered && filteredCerts.length === 0 && (
              <p className="folio-sub" style={{ marginTop: "12px", fontSize: "0.84rem" }}>
                No matching micro credentials found. Clear the search box to see all badges.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Corner Hint */}
        <div className="folio-bottom-bar">
          <span className="folio-hint">Click any card to preview micro credential</span>
        </div>
      </div>

      {/* Micro Credential & Certificate Preview Modal */}
      {selectedCert && (
        <div
          className="clay-modal-backdrop"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`clay-modal-card ${
              selectedCert.kind === "certificate" ? "clay-modal-card--cert" : ""
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="clay-modal-top">
              <span className="clay-tag">
                {selectedCert.issuer} &bull; {selectedCert.date}
              </span>
              <div className="clay-modal-actions">
                <div className="clay-modal-nav" role="group" aria-label="Browse micro credentials">
                  <button
                    type="button"
                    className="cert-modal-nav-btn"
                    onClick={() => stepModal(-1)}
                    aria-label="Previous micro credential"
                  >
                    <Lucide.ChevronLeft size={16} />
                  </button>
                  <span className="clay-nav-count">
                    {(activeModalIdx >= 0 ? activeModalIdx : 0) + 1} / {modalPool.length}
                  </span>
                  <button
                    type="button"
                    className="cert-modal-nav-btn"
                    onClick={() => stepModal(1)}
                    aria-label="Next micro credential"
                  >
                    <Lucide.ChevronRight size={16} />
                  </button>
                </div>
                <button
                  type="button"
                  className="clay-close-btn"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close micro credential"
                >
                  <Lucide.X size={18} />
                </button>
              </div>
            </div>
            <div className="clay-modal-grid">
              <div>
                <h3 className="clay-project-name">{selectedCert.title}</h3>
                <p className="clay-desc">{selectedCert.description}</p>
                <a
                  className="clay-btn"
                  href={selectedCert.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{selectedCert.verifyLabel || "Verify Micro Credential"}</span>
                  <Lucide.ExternalLink size={16} />
                </a>
              </div>
              <div
                className={`clay-visual ${
                  selectedCert.kind === "certificate" ? "clay-visual--cert" : ""
                }`}
              >
                <img src={selectedCert.badge} alt={selectedCert.alt} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* Swiss Editorial Custom Cursor (Fine Pointer Desktop Only, Zero Re-renders) */
function CustomCursor() {
  const rootRef = React.useRef(null);
  const dotRef = React.useRef(null);
  const ringRef = React.useRef(null);
  const rippleRef = React.useRef(null);

  React.useEffect(() => {
    const finePointer =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!finePointer || reducedMotion) {
      document.body.classList.remove("has-custom-cursor");
      return;
    }

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const ripple = rippleRef.current;
    if (!root || !dot || !ring) return;

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;
    let rafId = null;

    const INTERACTIVE_SEL =
      'a, button, [role="button"], .proj-square-wrap, .folio-card, .orbit-tool-card, .vertex-fan-card, .vertex-quick-chip';
    const TEXT_SEL = 'input, textarea, [contenteditable="true"]';
    const DARK_SEL =
      '.hero-ed-nameplate, .hero-ed-contact-btn, .hero-ed-pill-link--primary, .proj-cta-pill, .folio-cta, .nav-links a.is-active, .vertex-step-btn.is-active, .vertex-welcome-submit, .clay-btn, .hero-ed-year-pill, .proj-modal-cta';
    const ORANGE_SEL = '.hero-ed-primary-btn';

    const updateContext = (target) => {
      if (!target || !(target instanceof Element)) return;
      const isNative = Boolean(target.closest("video"));
      const isText = !isNative && Boolean(target.closest(TEXT_SEL));
      const isInteractive = !isNative && !isText && Boolean(target.closest(INTERACTIVE_SEL));
      const isDrag =
        !isNative &&
        !isText &&
        !isInteractive &&
        Boolean(target.closest(".orbit-sphere-stage"));
      const isDark = !isNative && Boolean(target.closest(DARK_SEL));
      const isOnOrange = !isNative && Boolean(target.closest(ORANGE_SEL));

      root.classList.toggle("is-native", isNative);
      root.classList.toggle("is-text", isText);
      root.classList.toggle("is-hover", isInteractive);
      root.classList.toggle("is-drag", isDrag);
      root.classList.toggle("is-dark", isDark);
      root.classList.toggle("is-on-orange", isOnOrange);
    };

    const tick = () => {
      const dx = tx - rx;
      const dy = ty - ry;
      rx += dx * 0.2;
      ry += dy * 0.2;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rx = tx;
        ry = ty;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
        rafId = null;
      }
    };

    const wakeLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        document.body.classList.remove("has-custom-cursor");
        root.classList.remove("is-visible");
        visible = false;
        return;
      }
      tx = e.clientX;
      ty = e.clientY;
      dot.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;

      if (!visible) {
        visible = true;
        rx = tx;
        ry = ty;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
        document.body.classList.add("has-custom-cursor");
        root.classList.add("is-visible");
      } else {
        wakeLoop();
      }
      updateContext(e.target);
    };

    const onPointerDown = (e) => {
      if (!visible || (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen")) {
        return;
      }
      root.classList.add("is-down");
      if (ripple && !root.classList.contains("is-native")) {
        ripple.style.transform = `translate3d(${e.clientX.toFixed(1)}px, ${e.clientY.toFixed(1)}px, 0)`;
        ripple.classList.remove("is-pulsing");
        void ripple.offsetWidth;
        ripple.classList.add("is-pulsing");
      }
    };

    const onPointerUp = () => {
      root.classList.remove("is-down");
    };

    const onPointerLeave = () => {
      visible = false;
      root.classList.remove("is-visible", "is-down");
    };

    const onPointerOver = (e) => {
      if (visible) updateContext(e.target);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave, { passive: true });
    window.addEventListener("blur", onPointerLeave, { passive: true });

    return () => {
      document.body.classList.remove("has-custom-cursor");
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
    };
  }, []);

  return (
    <div className="custom-cursor" ref={rootRef} aria-hidden="true">
      <div className="custom-cursor-ripple" ref={rippleRef} />
      <div className="custom-cursor-ring" ref={ringRef}>
        <span className="custom-cursor-ring-shape">
          <span className="custom-cursor-label">DRAG</span>
        </span>
      </div>
      <div className="custom-cursor-dot" ref={dotRef}>
        <span className="custom-cursor-dot-core" />
      </div>
    </div>
  );
}

function App() {
  const progressRef = useScrollProgress();
  useScrollReveal();
  useSectionScrollMotion();

  React.useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const overlay = document.getElementById("launch-preloader");
    if (!overlay) {
      document.documentElement.dataset.preloaderState = "done";
      document.documentElement.classList.add("is-launched");
      return;
    }

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progressEl = document.getElementById("launch-preloader-progress");
    const fillEl = document.getElementById("launch-preloader-fill");
    const pctEl = document.getElementById("launch-preloader-pct");

    document.documentElement.dataset.preloaderState = "loading";

    let rafId = null;
    let holdTimer = null;
    let removeTimer = null;
    let cancelled = false;
    let fontsSettled = false;

    const fontsDone = () => {
      fontsSettled = true;
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fontsDone).catch(fontsDone);
    } else {
      fontsSettled = true;
    }
    const fontFallbackTimer = window.setTimeout(fontsDone, 1400);

    const minDuration = reducedMotion ? 180 : 1050;
    const startTime = performance.now();

    const setPercent = (pct) => {
      const clamped = Math.max(0, Math.min(100, pct));
      const whole = Math.round(clamped);
      if (progressEl) progressEl.value = whole;
      if (fillEl) fillEl.style.transform = `scaleX(${(clamped / 100).toFixed(4)})`;
      if (pctEl) pctEl.textContent = `${String(whole).padStart(2, "0")}%`;
    };

    const finishPreloader = () => {
      if (cancelled) return;
      setPercent(100);
      holdTimer = window.setTimeout(() => {
        if (cancelled) return;
        document.documentElement.dataset.preloaderState = "exiting";
        document.documentElement.classList.add("is-launched");
        overlay.classList.add("is-exiting");
        removeTimer = window.setTimeout(() => {
          if (cancelled) return;
          document.documentElement.dataset.preloaderState = "done";
          if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        }, reducedMotion ? 60 : 440);
      }, reducedMotion ? 20 : 110);
    };

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const raw = clamp01(elapsed / minDuration);
      const eased = 1 - Math.pow(1 - raw, 3);
      const displayPct = fontsSettled ? eased * 100 : Math.min(92, eased * 94);
      setPercent(displayPct);

      if (raw >= 1 && fontsSettled) {
        finishPreloader();
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.clearTimeout(fontFallbackTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (holdTimer !== null) window.clearTimeout(holdTimer);
      if (removeTimer !== null) window.clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>
      <CustomCursor />
      <Navbar />
      <main>
        <HomeHero />
        <ExperienceSection />
        <PersonalProjectsSection />
        <CertificationsSection />
        <ToolsSection />
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
