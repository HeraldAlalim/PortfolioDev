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

  const isOverDark = activeId === "experience" || activeId === "projects";

  return (
    <header className={`navbar liquid-glass-nav ${isOverDark ? "is-over-dark" : "is-over-light"}`}>
      <nav aria-label="Primary" className="nav-links">
        {navItems.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className={activeId === id ? "is-active" : ""}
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
            <Icon size={17} />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}

/* 1. HOME — Retro Orange Poster Hero (Exact 16:9 Artboard Spacing + Texture Front) */
function HomeHero() {
  const tickerItems = ["MEET", "PLAN", "DESIGN", "BUILD", "TEST", "DEBUG", "DEPLOY", "MAINTAIN"];
  const renderTickerHalf = (keyPrefix) => (
    <span className="poster-marquee-half" key={keyPrefix}>
      {[0, 1].map((rep) => (
        <span className="poster-marquee-unit" key={`${keyPrefix}-${rep}`}>
          {tickerItems.map((word, idx) => (
            <span className="poster-marquee-item" key={`${keyPrefix}-${rep}-${idx}`}>
              <span className="poster-marquee-dot">&bull;</span>
              <span className="poster-marquee-word">{word}</span>
              <span className="poster-marquee-dot">&bull;</span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );

  return (
    <section className="home-section poster-home" id="home" aria-label="Home">
      {/* Main Poster Artboard (locked 16:9 Canva proportions) */}
      <div className="poster-stage">
        {/* Top Ticker (Left to Right) & Bottom Ticker (Right to Left) */}
        <div className="poster-marquee poster-marquee--top" aria-hidden="true">
          <div className="poster-marquee-track poster-marquee-track--ltr">
            {renderTickerHalf("top-a")}
            {renderTickerHalf("top-b")}
          </div>
        </div>
        <div className="poster-marquee poster-marquee--bottom" aria-hidden="true">
          <div className="poster-marquee-track poster-marquee-track--rtl">
            {renderTickerHalf("bot-a")}
            {renderTickerHalf("bot-b")}
          </div>
        </div>

        {/* READY TO SVG */}
        <img
          src="./Image/design/readytext.svg"
          alt="READY TO"
          className="poster-ready-svg"
        />

        {/* Airplane + Curlicue Trail SVG */}
        <img
          src="./Image/design/airplane.svg"
          alt=""
          className="poster-airplane-svg"
          aria-hidden="true"
        />

        {/* Bottom-Left Red Shape (behind BUILD and behind Profile) */}
        <img
          src="./Image/design/redshape.svg"
          alt=""
          className="poster-redshape-svg"
          aria-hidden="true"
        />

        {/* BUILD IDEAS SVG (sits in front of redshape right edge) */}
        <img
          src="./Image/design/buildtext.svg"
          alt="BUILD IDEAS"
          className="poster-build-svg"
        />

        {/* Herald Cutout Profile (sits in front of redshape and READY TO) */}
        <img
          src="./Image/profile/profileNobackground.svg"
          alt="Herald Vann D. Alalim"
          className="poster-profile-img"
        />

        {/* Greeting + Bio Paragraph + Green Links Block */}
        <div className="poster-copy-block">
          <div className="poster-greeting">
            <span className="poster-greeting-hi">Hi, I&rsquo;m </span>
            <span className="poster-greeting-name">Herald</span>
          </div>

          <p className="poster-bio">
            I&rsquo;m a graduating Computer Science student and AWS Certified AI{" "}
            <br />
            Practitioner with a passion for front-end development and UI/UX design.{" "}
            <br />
            I love bringing machine learning concepts together with clean design to{" "}
            <br />
            build web apps that are fast, responsive, and easy to use.
          </p>

          {/* Green Social & Email Links (No Email Icon) */}
          <div className="poster-links" aria-label="Social and Contact Links">
            <a
              className="poster-link-linkedin"
              href="https://www.linkedin.com/in/herald-vann-alalim-417b26298/"
              target="_blank"
              rel="noreferrer"
            >
              linkedin
            </a>
            <a
              className="poster-link-credly"
              href="https://www.credly.com/users/herald-alalim"
              target="_blank"
              rel="noreferrer"
            >
              Credly
            </a>
            <a
              className="poster-link-resume"
              href="./resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
            <a className="poster-link-email" href="mailto:heraldvannalalim@gmail.com">
              HERALDVANNALALIM@GMAIL.COM
            </a>
          </div>
        </div>
      </div>

      {/* Paper Grain Texture Overlay IN FRONT OF ALL Layers (including Profile) */}
      <img
        src="./Image/design/texturebackground.svg"
        alt=""
        className="poster-texture-front"
        aria-hidden="true"
      />
    </section>
  );
}

const VERTEX_FAN_CARDS = [
  { companyIdx: 0, title: "KPO Architecture", img: "./Image/company logo/KPOarchitecture.jpg", tone: "#f5ebe0" },
  { companyIdx: 1, title: "Santa Ana Gin", img: "./Image/company logo/Santa Ana Gin.jpg", tone: "#1c1917", dark: true },
  { companyIdx: 2, title: "JDL Deliveries", img: "./Image/company logo/JDL-Logo.png", tone: "#0f2744", dark: true },
  { companyIdx: 3, title: "LuckyCat", img: "./Image/company logo/LuckyCat.png", tone: "#18181b", dark: true },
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
    const spacing = 265;
    const totalWidth = count * spacing;
    const halfWidth = totalWidth / 2;
    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0;
    let lastTime = performance.now();
    let rafId = null;
    let isVisible = true;

    const layoutFan = () => {
      for (let i = 0; i < count; i++) {
        const el = fanCardRefs.current[i];
        if (!el) continue;
        const x = ((i * spacing + offset) % totalWidth) - halfWidth;
        const maxRange = 760;
        const t = Math.max(-1.15, Math.min(1.15, x / 620));
        const absT = Math.abs(t);

        const y = -Math.pow(absT, 1.6) * 42;
        const z = Math.pow(absT, 1.5) * 95 - 45;
        const rotY = -t * 32;
        const opacity = absT > 0.92 ? Math.max(0, 1 - (absT - 0.92) / 0.25) : 1;

        el.style.transform = `translate3d(-50%, 0, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`;
        el.style.opacity = Math.abs(x) > maxRange ? "0" : opacity.toFixed(3);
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
        offset = (offset + dt * 52) % totalWidth;
      }
      layoutFan();
      rafId = window.requestAnimationFrame(animateFan);
    };

    layoutFan();
    if (reducedMotion) return;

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
        <canvas id="galaxy-starfield" aria-hidden="true" />
        <div className="vertex-cyan-aura" aria-hidden="true" />

        <div className="vertex-inner">
          {/* Top Vertex Hero Header */}
          <header className="vertex-header">
            <div className="kpo-white-glow" style={{ marginTop: 0, marginBottom: "10px" }}>
              <h2 className="kpo-title">Work Experience</h2>
            </div>

            <p className="vertex-subtitle">
              Client work completed from August to October 2026 covering digital media, local SEO, and QA testing.
            </p>
          </header>

          {/* Curved Sliding Fan of Company Logo Frames Behind Browser */}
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

            {/* Per-Company macOS Browser Windows (Dark Chrome + Crisp White Body) */}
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
                      Check Out My <span className="vertex-welcome-accent">Work Experience</span> 😊
                    </h3>
                    <p className="vertex-welcome-sub">
                      Search by company, role, or skill to inspect my resume experience, or click any card above to open a showcase.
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
                      placeholder="Search KPO Architecture, Santa Ana Gin, JDL Deliveries, LuckyCat..."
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

                  {welcomeQuery.trim() && (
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
                  )}

                  <p className="vertex-welcome-hint">Click any company card above or search to open a showcase</p>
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
        {/* Top Editorial Intro */}
        <header className="proj-intro">
          <h2 className="proj-intro-title">
            Projects built for
            <br />
            web and AI tools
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
              &#8594;
            </span>
            <span>Start Exploring Now</span>
          </a>
        </header>

        {/* Two Glowing Gradient-Bordered Square Cards */}
        <div className="proj-cards-grid" id="project-cards">
          {/* Square 1: Academic Builds */}
          <div
            className="proj-square-wrap proj-square-wrap--coral"
            onClick={() => setOpenFolder("academic")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setOpenFolder("academic")}
          >
            <div className="proj-square-card">
              <div className="proj-square-icon proj-square-icon--coral">
                <Lucide.FolderOpen size={76} strokeWidth={1.45} />
              </div>
              <div className="proj-square-copy">
                <h3 className="proj-square-title">Academic Builds</h3>
                <p className="proj-square-desc">
                  BioScan is a school capstone web app built to detect different types of biomedical waste.
                </p>
              </div>
            </div>
          </div>

          {/* Square 2: Personal Builds */}
          <div
            className="proj-square-wrap proj-square-wrap--cyan"
            onClick={handleOpenPersonal}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleOpenPersonal()}
          >
            <div className="proj-square-card">
              <div className="proj-square-icon proj-square-icon--cyan">
                <Lucide.Layers size={76} strokeWidth={1.45} />
              </div>
              <div className="proj-square-copy">
                <h3 className="proj-square-title">Personal Builds</h3>
                <p className="proj-square-desc">
                  Croftu is a local community marketplace and shop management app running on Cloudflare Workers.
                </p>
              </div>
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
                  {openFolder === "academic" ? "Academic Builds" : "Personal Builds"}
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

/* 4. TOOLS & TECHNOLOGIES — 3D Rotating Geodesic Globe Card Showcase */
function ToolsSection() {
  const [selectedToolIdx, setSelectedToolIdx] = React.useState(null);
  const sectionRef = React.useRef(null);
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

      // Equal radius R across X, Y, Z for a pure spherical Earth globe (never oval)
      const vw = window.innerWidth;
      const R =
        vw < 900
          ? Math.max(122, Math.min(205, (vw - 98) / 2))
          : Math.min(252, Math.max(200, vw * 0.178));
      const baseScale = vw >= 1100 ? 1 : Math.max(0.62, vw / 1100);

      for (let i = 0; i < globeItems.length; i++) {
        const item = globeItems[i];
        const el = cardRefs.current[i];
        if (!el) continue;

        // Horizontal left-to-right arc yaw, then bottom-to-top vertical pitch
        const x1 = item.x * cosY + item.z * sinY;
        const z1 = -item.x * sinY + item.z * cosY;
        const y2 = item.y * cosX - z1 * sinX;
        const z2 = item.y * sinX + z1 * cosX;

        const px = x1 * R;
        const py = y2 * R;
        const pz = z2 * R;

        const depthNorm = (z2 + 1) / 2; // 0 (receding back) .. 1 (front center)
        const scale = (0.60 + depthNorm * 0.44) * baseScale;
        const opacity = 0.24 + depthNorm * 0.76;
        const blurPx = !reducedMotion && depthNorm < 0.34 ? ((0.34 - depthNorm) / 0.34) * 1.4 : 0;

        // Subtle globe tangent tilt (kept within ±24deg so back cards remain readable)
        const tiltY = x1 * 24;
        const tiltX = -y2 * 18;

        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, ${pz.toFixed(1)}px) rotateY(${tiltY.toFixed(1)}deg) rotateX(${tiltX.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : "none";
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
    window.addEventListener("resize", onResize, { passive: true });
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", onResize);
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

  return (
    <section
      ref={sectionRef}
      className="orbit-tools-section"
      id="tools"
      aria-label="Tools and Technologies"
    >
      {/* Top Bar Corners */}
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
          <span className="orbit-counter">
            {selectedToolIdx !== null
              ? `${String(selectedToolIdx + 1).padStart(2, "0")} / ${String(FEATURES.length).padStart(2, "0")}`
              : `00 / ${String(FEATURES.length).padStart(2, "0")}`}
          </span>
          <div className="orbit-meta-cols">
            <span>Frontend &amp; Design</span>
            <span>Backend, Cloud &amp; Data</span>
          </div>
        </div>
      </div>

      {/* Interactive 3D Rotating Geodesic Globe Card Showcase */}
      <div
        className="orbit-sphere-stage"
        onPointerEnter={onGlobePointerEnter}
        onPointerDown={onGlobePointerDown}
        onPointerMove={onGlobePointerMove}
        onPointerUp={onGlobePointerUp}
        onPointerCancel={onGlobePointerUp}
        onPointerLeave={onGlobePointerLeave}
      >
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

      {/* Bottom Row Corners + Center Pill */}
      <div className="orbit-bottom-row">
        <p className="orbit-bottom-desc">
          From semantic HTML and interactive React interfaces to cloud infrastructure and visual
          design systems, a modular stack built to ship fast applications while exploring new tools.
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

const FOLIO_ORBIT_CARDS = [
  {
    certIdx: 0,
    title: "AWS Certified AI Practitioner",
    sub: "Amazon Web Services",
    bg: "#ef4423",
    ink: "#111111",
    badge: "./Image/certificates/aws-certified-ai-practitioner.png",
    posClass: "folio-card--tl",
  },
  {
    certIdx: 1,
    title: "IT Specialist: Data Analytics",
    sub: "Certiport · Credly",
    bg: "#1d4ed8",
    ink: "#ffffff",
    badge: "./Image/certificates/it-specialist-data-analytics.png",
    posClass: "folio-card--ml",
  },
  {
    certIdx: 2,
    title: "Excel Associate (2019)",
    sub: "Microsoft Office Specialist",
    bg: "#cbb4f6",
    ink: "#111111",
    badge: "./Image/certificates/microsoft-office-specialist-excel-associate-office-2019.png",
    posClass: "folio-card--bl",
  },
  {
    certIdx: 3,
    title: "Foundations of UX Design",
    sub: "Google · Coursera",
    bg: "#d4d4d8",
    ink: "#111111",
    badge: "./Image/certificates/Foundations of User Experience (UX) Design.jpg",
    posClass: "folio-card--tcl",
  },
  {
    certIdx: 7,
    title: "Intro to Machine Learning",
    sub: "Duke University · Coursera",
    bg: "#141414",
    ink: "#d9f932",
    badge: "./Image/certificates/Introduction to Machine Learning.jpg",
    posClass: "folio-card--tcr",
  },
  {
    certIdx: 8,
    title: "Data Mining Methods",
    sub: "CU Boulder · Coursera",
    bg: "#ffffff",
    ink: "#111111",
    accentLine: "#ef4423",
    badge: "./Image/certificates/Data Mining Methods.jpg",
    posClass: "folio-card--tr",
  },
  {
    certIdx: 9,
    title: "Software Engineering",
    sub: "IBM · Coursera",
    bg: "#e7f128",
    ink: "#111111",
    badge: "./Image/certificates/Introduction to Software Engineering.jpg",
    posClass: "folio-card--mr",
  },
  {
    certIdx: 10,
    title: "Networking & Storage",
    sub: "IBM · Coursera",
    bg: "#1b4332",
    ink: "#f8fafc",
    badge: "./Image/certificates/Introduction to Networking and Storage.jpg",
    posClass: "folio-card--bc1",
  },
  {
    certIdx: 11,
    title: "Programming IoT Boards",
    sub: "POSTECH · Coursera",
    bg: "#f3f4f6",
    ink: "#111111",
    badge: "./Image/certificates/Introduction and Programming with IoT Boards.jpg",
    posClass: "folio-card--bc2",
  },
];

/* 5. CERTIFICATIONS — Folio Room Orbit Gallery */
function CertificationsSection() {
  const [query, setQuery] = React.useState("");
  const [selectedCert, setSelectedCert] = React.useState(null);

  const trimmedQuery = query.trim().toLowerCase();
  const isFiltered = Boolean(trimmedQuery);

  const filteredCerts = CERTIFICATIONS.filter((cert) => {
    return (
      !trimmedQuery ||
      cert.title.toLowerCase().includes(trimmedQuery) ||
      cert.issuer.toLowerCase().includes(trimmedQuery) ||
      cert.description.toLowerCase().includes(trimmedQuery)
    );
  });

  const displayedOrbitCards = React.useMemo(() => {
    if (!isFiltered) {
      return FOLIO_ORBIT_CARDS.map((card) => ({
        ...card,
        cert: CERTIFICATIONS[card.certIdx],
      }));
    }
    return filteredCerts.slice(0, FOLIO_ORBIT_CARDS.length).map((cert, i) => {
      const slot = FOLIO_ORBIT_CARDS[i];
      return {
        cert,
        title: cert.title,
        sub: cert.issuer,
        bg: slot.bg,
        ink: slot.ink,
        accentLine: slot.accentLine,
        badge: cert.badge,
        posClass: slot.posClass,
      };
    });
  }, [isFiltered, filteredCerts]);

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
      className="folio-section"
      id="certifications"
      aria-label="Certification and Credential"
    >
      {/* Top Meta Bar */}
      <div className="folio-top-bar">
        <div className="folio-meta-left">
          <span>{CERTIFICATIONS.length} verified credentials</span>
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
            placeholder="Search certifications & credentials..."
            aria-label="Search certifications and credentials"
          />
        </div>

        <button
          type="button"
          className="folio-shelf-pill"
          onClick={openCredentialBrowser}
        >
          <span>All Credentials</span>
          <span className="folio-shelf-count">{CERTIFICATIONS.length}</span>
        </button>
      </div>

      {/* Orbiting Perimeter Credential Cards */}
      <div className="folio-stage">
        <div className="folio-orbit-layer" aria-label="Certification and Credential Gallery">
          {displayedOrbitCards.map((card, i) => (
            <button
              key={`${card.title}-${i}`}
              type="button"
              className={`folio-card ${card.posClass}`}
              style={{ backgroundColor: card.bg, color: card.ink }}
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
          ))}
        </div>

        <div className="folio-center">
          <h2 className="folio-title">
            Certification &amp;
            <br />
            Credential.
          </h2>
          <p className="folio-sub">
            Verified badges and course certificates across cloud AI, UX design, data analytics, and software systems.
          </p>

          <button
            type="button"
            className="folio-cta"
            onClick={openCredentialBrowser}
          >
            <span>View Credentials</span>
            <span>&#8594;</span>
          </button>

          {isFiltered && filteredCerts.length === 0 && (
            <p className="folio-sub" style={{ marginTop: "12px", fontSize: "0.84rem" }}>
              No matching credentials found. Clear the search box to see all badges.
            </p>
          )}
        </div>
      </div>

      {/* Bottom Corner Hint */}
      <div className="folio-bottom-bar">
        <span className="folio-hint">Click any card to preview credential</span>
      </div>

      {/* Credential & Certificate Preview Modal */}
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
                <div className="clay-modal-nav" role="group" aria-label="Browse credentials">
                  <button
                    type="button"
                    className="cert-modal-nav-btn"
                    onClick={() => stepModal(-1)}
                    aria-label="Previous credential"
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
                    aria-label="Next credential"
                  >
                    <Lucide.ChevronRight size={16} />
                  </button>
                </div>
                <button
                  type="button"
                  className="clay-close-btn"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close credential"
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
                  <span>{selectedCert.verifyLabel || "Verify Credential"}</span>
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

function App() {
  const progressRef = useScrollProgress();
  useScrollReveal();

  React.useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>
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
