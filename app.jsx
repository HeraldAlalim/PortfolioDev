/* ---------------------------------------------------------------------- */
/* Lucide Icons — Official pixel-perfect SVG icons                        */
/* ---------------------------------------------------------------------- */

const Lucide = {
  Home: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  Briefcase: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  ),
  FolderGit2: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2"/>
      <circle cx="13" cy="12" r="2"/>
      <circle cx="18" cy="18" r="2"/>
      <circle cx="13" cy="18" r="2"/>
      <path d="M13 14v2"/>
      <path d="M15 18h1"/>
    </svg>
  ),
  Cpu: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="16" height="16" x="4" y="4" rx="2"/>
      <rect width="6" height="6" x="9" y="9" rx="1"/>
      <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>
    </svg>
  ),
  Award: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/>
      <circle cx="12" cy="8" r="6"/>
    </svg>
  ),
  AtSign: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="4"/>
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>
    </svg>
  ),
  CheckCircle2: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
  ),
  CheckCircle: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <path d="m9 11 3 3L22 4"/>
    </svg>
  ),
  Calendar: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M8 2v4M16 2v4"/>
      <rect width="18" height="18" x="3" y="4" rx="2"/>
      <path d="M3 10h18"/>
    </svg>
  ),
  Folder: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 8 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>
    </svg>
  ),
  FolderOpen: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>
    </svg>
  ),
  ChevronDown: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m6 9 6 6 6-6"/>
    </svg>
  ),
  MapPin: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  ExternalLink: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    </svg>
  ),
  Search: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.3-4.3"/>
    </svg>
  ),
  X: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18M6 6l12 12"/>
    </svg>
  ),
  Sparkles: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    </svg>
  ),
  Mail: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  ),
  MessageCircle: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
    </svg>
  ),
  Layers: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/>
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>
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
    icon: <img src="./Image/HTML.png" alt="HTML logo" className="tactile-logo" />,
    title: "HTML",
    text: "Building the core structure and semantic framework of web pages to ensure content is accessible, well-organized, and properly interpreted by browsers.",
  },
  {
    icon: <img src="./Image/CSS.png" alt="CSS logo" className="tactile-logo" />,
    title: "CSS",
    text: "Designing modern visual layouts, applying custom typography and brand styling, and creating responsive UI interfaces that adapt seamlessly across devices.",
  },
  {
    icon: <img src="./Image/JavaScript.png" alt="JavaScript logo" className="tactile-logo" />,
    title: "JAVASCRIPT",
    text: "Implementing dynamic client-side logic, handling user interactions, manipulating the browser DOM, and integrating asynchronous API communication.",
  },
  {
    icon: <img src="./Image/REACT.png" alt="React logo" className="tactile-logo" />,
    title: "REACT",
    text: "Developing reusable component-based user interfaces, managing complex frontend state efficiently, and building interactive single-page web applications.",
  },
  {
    icon: <img src="./Image/AWS.png" alt="AWS logo" className="tactile-logo" />,
    title: "AWS SERVICES",
    text: "Deploying cloud backend applications, managing database storage, setting up scalable hosting, and configuring secure serverless infrastructure.",
  },
  {
    icon: <img src="./Image/FIGMA.png" alt="Figma logo" className="tactile-logo" />,
    title: "FIGMA",
    text: "Creating interactive UI/UX wireframes, building high-fidelity visual prototypes, and collaborating on design systems before frontend implementation.",
  },
  {
    icon: <img src="./Image/CANVA.png" alt="Canva logo" className="tactile-logo" />,
    title: "CANVA",
    text: "Designing fast promotional assets, social media graphics, presentation decks, logos, and digital media templates.",
  },
  {
    icon: <img src="./Image/NOTION.png" alt="Notion logo" className="tactile-logo" />,
    title: "NOTION",
    text: "Centralizing project documentation, managing workflow roadmaps, tracking task backlogs, and maintaining personal or team knowledge bases.",
  },
];

const CONSOLE_POINTS = [
  "Upload an image to begin analyze the objects",
  "Capture and detect in real time",
  "Review AI-powered results in one workflow",
];

const CERTIFICATIONS = [
  {
    title: "AWS Certified AI Practitioner",
    badge: "./Image/aws-certified-ai-practitioner.png",
    alt: "AWS Certified AI Practitioner badge",
    accent: "brutal-card--yellow",
    description:
      "AWS Training and Certification builds your competence, confidence, and credibility as an AI practitioner by equipping you with practical cloud and machine learning skills to innovate and advance your career. Earning AWS Certifications and digital badges validates your ability to build scalable, real-world AI solutions with an industry-recognized credential.",
    url: "https://www.credly.com/badges/fd0983ce-4b73-4f33-835c-2c7e44f59b56/public_url",
  },
  {
    title: "IT Specialist - Data Analytics",
    badge: "./Image/it-specialist-data-analytics.png",
    alt: "IT Specialist - Data Analytics badge",
    accent: "brutal-card--cyan",
    description:
      "Validates core proficiency in analyzing, transforming, and visualizing data to extract actionable insights, demonstrating foundational readiness for data analytics roles using industry-standard tools and methodologies.",
    url: "https://www.credly.com/badges/913ff2ea-9769-4aa3-ac44-a5ede8eb4871/public_url",
  },
  {
    title: "Microsoft Office Specialist: Excel Associate (Office 2019)",
    badge: "./Image/microsoft-office-specialist-excel-associate-office-2019.png",
    alt: "Excel Associate badge",
    accent: "brutal-card--coral",
    description:
      "Validates foundational expertise in creating, managing, and structuring Excel worksheets, leveraging formulas and functions, and visualizing data through charts and tables to solve everyday business problems efficiently.",
    url: "https://www.credly.com/badges/007148c5-3809-4ba8-a294-575542d90652/public_url",
  },
];

const JDL_LOCATIONS = [
  // Kent Core Hubs
  { name: "Ramsgate", region: "Kent", url: "https://www.jdldeliveries.com/locations/ramsgate" },
  { name: "Sidcup", region: "Kent", url: "https://www.jdldeliveries.com/locations/sidcup" },
  { name: "Southfleet", region: "Kent", url: "https://www.jdldeliveries.com/locations/southfleet" },
  { name: "Strood", region: "Kent", url: "https://www.jdldeliveries.com/locations/strood" },
  { name: "Swanley", region: "Kent", url: "https://www.jdldeliveries.com/locations/swanley" },
  { name: "Tenterden", region: "Kent", url: "https://www.jdldeliveries.com/locations/tenterden" },
  { name: "Teynham", region: "Kent", url: "https://www.jdldeliveries.com/locations/teynham" },

  // South West & South Coast
  { name: "Cornwall", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/cornwall/" },
  { name: "Devon", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/devon/" },
  { name: "Dorset", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/dorset/" },
  { name: "Gloucestershire", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/gloucestershire/" },
  { name: "Gloucester", region: "South West", url: "https://www.jdldeliveries.com/delivery-locations/gloucester" },
  { name: "Somerset", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/somerset/" },
  { name: "Wiltshire", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/wiltshire/" },
  { name: "St Austell", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/st-austell/" },
  { name: "Exmouth", region: "South West", url: "https://www.jdldeliveries.com/terms/other-locations/exmouth/" },
  { name: "Bournemouth", region: "South Coast", url: "https://www.jdldeliveries.com/terms/other-locations/bournemouth/" },

  // Midlands & Central West
  { name: "Herefordshire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/herefordshire/" },
  { name: "Hereford", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/hereford" },
  { name: "Shropshire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/shropshire/" },
  { name: "Staffordshire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/staffordshire/" },
  { name: "Stafford", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/stafford" },
  { name: "Warwickshire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/warwickshire/" },
  { name: "Worcestershire", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/worcestershire/" },
  { name: "Worcester", region: "Midlands", url: "https://www.jdldeliveries.com/terms/other-locations/worcester" },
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
    company: "KPO Architecture",
    role: "Architectural Media & Digital Operations",
    period: "August 03, 2026 – October 28, 2026",
    badge: "Host Organization",
    image: "./Image/KPOarchitecture.jpg",
    video: "./video/Immersive Video1.mp4",
    autoPlayVideo: true,
    videoLabel: "Immersive 3D Walkthrough • Autoplay",
    lead: "Spearheaded digital workflow operations and produced immersive architectural walkthrough media rendering spatial blueprints into dynamic visual presentations.",
    bullets: [
      "Engineered automated, high-fidelity 3D spatial walkthrough videos featuring cinematic camera paths and architectural lighting.",
      "Coordinated with project supervisor Melissa D. across technical deliverables, digital assets, and cross-functional team pipelines.",
      "Delivered production-ready visual media assets for client architectural presentations and online showcases.",
    ],
    skills: ["3D Spatial Video", "Architectural Walkthroughs", "Immersive Media", "Motion Rendering", "Client Coordination"],
    hasLiveLinks: false,
    contact: {
      email: "melissad@kpoarchitecture.co.uk",
      whatsapp: "+44 7741 654362",
      whatsappLink: "https://wa.me/447741654362",
    },
  },
  {
    id: "santa-ana",
    company: "Santa Ana Gin",
    role: "Content Creation",
    period: "August 03, 2026 – October 28, 2026",
    badge: "AI-Generated Video",
    image: "./Image/Santa Ana Gin.jpg",
    video: "./video/Santa Ana Gin Commercial Video-WithSubs.mp4",
    autoPlayVideo: true,
    videoLabel: "AI-Generated Promotional Commercial • With Subs",
    lead: "Created immersive, AI-generated promotional video commercials crafted to showcase brand heritage, luxury aesthetic, and cocktail mixology.",
    bullets: [
      "Produced and edited AI-powered commercial video assets aligned with the brand's premium tropical art-deco visual identity.",
      "Conducted narrative pacing, dynamic transitions, color correction, subtitle synchronization, and audio mastering.",
      "Delivered broadcast-ready creative video assets highlighting botanical ingredients and signature cocktail serves.",
    ],
    skills: ["AI Video Generation", "Commercial Video Production", "Motion Design", "Visual Storytelling", "Brand Marketing"],
    hasLiveLinks: false,
    contact: {
      email: "melissad@kpoarchitecture.co.uk",
      whatsapp: "+44 7741 654362",
      whatsappLink: "https://wa.me/447741654362",
    },
  },
  {
    id: "jdl",
    company: "JDL Deliveries",
    role: "Web Development & SEO",
    period: "August 03, 2026 – October 28, 2026",
    badge: "30 Live Pages",
    image: "./Image/JDL-Logo.png",
    lead: "Engineered and launched 30 SEO-optimized regional landing pages targeting Kent and key UK delivery hubs to expand organic search footprint.",
    bullets: [
      "Built semantically structured, mobile-first landing pages tailored for local SEO visibility and rapid indexing.",
      "Integrated regional schema data, optimized metadata, and implemented localized keyword routing across UK delivery corridors.",
      "Deployed high-performance, accessible pages resulting in cleaner site navigation and improved local lead generation.",
    ],
    skills: ["HTML5", "CSS3 / Flex & Grid", "Local SEO", "Technical SEO", "URL Architecture", "Responsive UI"],
    hasLiveLinks: true,
    contact: {
      email: "melissad@kpoarchitecture.co.uk",
      whatsapp: "+44 7741 654362",
      whatsappLink: "https://wa.me/447741654362",
    },
  },
  {
    id: "luckycat",
    company: "LuckyCat",
    role: "QA & Social Management",
    period: "August 03, 2026 – October 28, 2026",
    badge: "QA & Social Media",
    image: "./Image/LuckyCat.png",
    lead: "Spearheaded daily quality assurance testing workflows and handled social media video publishing for the @herald_alalim profile.",
    bullets: [
      "Conducted daily cross-browser and usability quality assurance, reporting software bugs with reproduction steps to improve product stability.",
      "Created, scheduled, and published engaging video content series to the official profile @herald_alalim.",
      "Monitored social channel metrics and refined video content strategies based on audience engagement feedback.",
    ],
    skills: ["Quality Assurance (QA)", "Bug Tracking & Reporting", "Social Media Management", "Video Publishing", "Content Strategy"],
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
    return () => observer.disconnect();
  }, []);
}

/* ---------------------------------------------------------------------- */
/* Components                                                             */
/* ---------------------------------------------------------------------- */

function Navbar() {
  return (
    <header className="navbar">
      <nav aria-label="Primary" className="nav-links">
        <a href="#home">
          <Lucide.Home size={15} />
          Home
        </a>
        <a href="#experience">
          <Lucide.Briefcase size={15} />
          Experience
        </a>
        <a href="#projects">
          <Lucide.FolderGit2 size={15} />
          Personal Projects
        </a>
        <a href="#certifications">
          <Lucide.Award size={15} />
          Certifications
        </a>
        <a href="#tools">
          <Lucide.Cpu size={15} />
          Tools
        </a>
      </nav>
    </header>
  );
}

/* 1. HOME — Minimalist Editorial */
function HomeHero() {
  return (
    <section className="home-section" id="home" aria-label="Home">
      <div className="home-inner">
        <div className="home-copy">
          <h1 className="home-hello">Hello there!</h1>

          <div className="home-name-row">
            <span className="home-im">I&rsquo;M</span>
            <span className="home-herald-box">HERALD</span>
          </div>

          <p className="home-tagline">
            READY TO BUILD <strong>BIG</strong> IDEAS
          </p>

          <div className="home-divider" aria-hidden="true" />

          <p className="home-bio">
            A graduating Computer Science student and AWS Certified AI
            Practitioner aiming to be a front-end web developer or UI/UX
            designer. I combine machine learning knowledge with modern
            design principles to build responsive, intuitive, and
            high-performing web applications.
          </p>

          <div className="home-contact-strip" aria-label="Social and Contact Links">
            <a
              className="home-pill-linkedin"
              href="https://www.linkedin.com/in/herald-vann-alalim-417b26298/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="home-pill-in" aria-hidden="true">in</span>
              <span>linkedin</span>
            </a>

            <a
              className="home-pill-credly"
              href="https://www.credly.com/users/herald-alalim"
              target="_blank"
              rel="noreferrer"
            >
              Credly
            </a>

            <a
              className="home-pill-email"
              href="mailto:heraldvannalalim@gmail.com"
            >
              <Lucide.Mail size={14} />
              <span>HERALDVANNALALIM@GMAIL.COM</span>
            </a>
          </div>
        </div>

        <div className="home-visual">
          <img
            src="./Image/profile.svg?v=20261202"
            alt="Herald Vann D. Alalim"
            className="home-profile-svg"
          />
        </div>
      </div>

      <div className="home-ticker-bar" aria-label="Development Process">
        <div className="home-ticker-track">
          {[0, 1].map((dup) => (
            <div className="home-ticker-items" key={dup} aria-hidden={dup === 1}>
              {WORKFLOW_STEPS.map((step) => (
                <React.Fragment key={`${dup}-${step}`}>
                  <span className="home-ticker-dot">&bull;</span>
                  <span>{step}</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 2. WORK EXPERIENCE — Black & White Galaxy Glassmorphism */
function ExperienceSection() {
  const [activeRegion, setActiveRegion] = React.useState("All");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isListExpanded, setIsListExpanded] = React.useState(false);

  const regions = ["All", "Kent", "South West", "Midlands", "Yorkshire"];

  const filteredLocations = JDL_LOCATIONS.filter((loc) => {
    const matchesRegion = activeRegion === "All" || loc.region === activeRegion;
    const matchesSearch =
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.region.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <section className="galaxy-section" id="experience" aria-label="Work Experience">
      <canvas id="galaxy-starfield" aria-hidden="true" />
      <div className="galaxy-nebula galaxy-nebula--top" aria-hidden="true" />
      <div className="galaxy-nebula galaxy-nebula--bottom" aria-hidden="true" />

      <div className="kpo-container">
        <header className="kpo-header reveal">
          <div className="kpo-kicker-wrap">
            <span className="kpo-kicker">
              <Lucide.Briefcase size={14} />
              KPO Work Experience
            </span>
            <span className="kpo-dates-pill">
              <Lucide.Calendar size={13} />
              Aug 03, 2026 – Oct 28, 2026
            </span>
          </div>
          <h2 className="kpo-title">Experience</h2>
          <p className="kpo-subtitle">
            A comprehensive record of client projects completed during the August – October 2026 KPO cycle,
            spanning SEO web architecture, QA defect triage, and AI-powered digital media.
          </p>

          <div className="kpo-contact-bar" aria-label="KPO Contacts">
            <a
              href="mailto:melissad@kpoarchitecture.co.uk"
              className="kpo-contact-pill"
              title="Email Melissa D. at melissad@kpoarchitecture.co.uk"
            >
              <Lucide.Mail size={14} />
              <span>melissad@kpoarchitecture.co.uk</span>
            </a>
            <a
              href="https://wa.me/447741654362"
              target="_blank"
              rel="noopener noreferrer"
              className="kpo-contact-pill"
              title="Chat on WhatsApp +44 7741 654362"
            >
              <Lucide.MessageCircle size={14} />
              <span>WhatsApp: +44 7741 654362</span>
            </a>
          </div>
        </header>

        <div className="kpo-timeline">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="kpo-card reveal">
              <div className="kpo-card-top">
                <div className="kpo-title-block">
                  <img
                    src={exp.image}
                    alt={`${exp.company} logo`}
                    className="kpo-company-img"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  <div>
                    <div className="kpo-company-line">
                      <h3 className="kpo-company">{exp.company}</h3>
                      <span className="kpo-type-badge">{exp.badge}</span>
                    </div>
                    <h4 className="kpo-role">{exp.role}</h4>
                  </div>
                </div>
                <time className="kpo-card-date">
                  <Lucide.Calendar size={13} />
                  {exp.period}
                </time>
              </div>

              <p className="kpo-lead">{exp.lead}</p>

              {exp.video && (
                <div className="kpo-video-container">
                  <div className="kpo-video-badge">
                    <Lucide.Sparkles size={13} />
                    <span>{exp.videoLabel}</span>
                  </div>
                  <video
                    src={exp.video}
                    autoPlay={exp.autoPlayVideo}
                    loop={exp.autoPlayVideo}
                    muted={exp.autoPlayVideo}
                    playsInline
                    controls
                    preload="metadata"
                    className="kpo-video-player"
                    title={`${exp.company} Video Presentation`}
                  />
                </div>
              )}

              <ul className="kpo-bullets">
                {exp.bullets.map((b, idx) => (
                  <li key={idx}>
                    <Lucide.CheckCircle2 size={16} className="kpo-bullet-marker" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="kpo-skills" aria-label="Key Technologies & Competencies">
                {exp.skills.map((skill) => (
                  <span key={skill} className="kpo-skill-chip">{skill}</span>
                ))}
                {exp.profileTag && (
                  <span className="kpo-skill-chip kpo-skill-highlight">
                    <Lucide.AtSign size={13} />
                    Profile: {exp.profileTag}
                  </span>
                )}
              </div>

              {exp.hasLiveLinks && (
                <div className="kpo-collapsible-wrapper">
                  <div className="kpo-collapsible-card">
                    <button
                      type="button"
                      className="kpo-collapsible-trigger"
                      onClick={() => setIsListExpanded((prev) => !prev)}
                      aria-expanded={isListExpanded}
                      aria-controls="jdl-locations-grid"
                    >
                      <div className="kpo-trigger-left">
                        {isListExpanded ? (
                          <Lucide.FolderOpen size={20} className="kpo-folder-icon" />
                        ) : (
                          <Lucide.Folder size={20} className="kpo-folder-icon" />
                        )}
                        <div>
                          <strong>View Live SEO Landing Pages</strong>
                          <span className="kpo-trigger-sub">30 location pages built &amp; indexed across the UK</span>
                        </div>
                      </div>
                      <div className="kpo-trigger-right">
                        <span className="kpo-counter-badge">{JDL_LOCATIONS.length} URLs</span>
                        <Lucide.ChevronDown
                          size={18}
                          className={`kpo-chevron ${isListExpanded ? "is-open" : ""}`}
                        />
                      </div>
                    </button>

                    {isListExpanded && (
                      <div id="jdl-locations-grid" className="kpo-drawer-content">
                        <div className="kpo-filters-row">
                          <div className="kpo-tab-pills" role="tablist" aria-label="Location Regions">
                            {regions.map((region) => (
                              <button
                                key={region}
                                type="button"
                                className={`kpo-tab-btn ${activeRegion === region ? "is-active" : ""}`}
                                onClick={() => setActiveRegion(region)}
                              >
                                {region}
                                {region === "All" && ` (${JDL_LOCATIONS.length})`}
                              </button>
                            ))}
                          </div>

                          <div className="kpo-search-box">
                            <Lucide.Search size={14} className="kpo-search-icon" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="Search location..."
                              aria-label="Filter locations"
                            />
                            {searchQuery && (
                              <button
                                type="button"
                                className="kpo-search-clear"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                              >
                                <Lucide.X size={14} />
                              </button>
                            )}
                          </div>
                        </div>

                        {filteredLocations.length > 0 ? (
                          <div className="kpo-locations-grid">
                            {filteredLocations.map((loc) => (
                              <a
                                key={loc.url}
                                href={loc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="kpo-location-pill"
                              >
                                <div className="kpo-loc-info">
                                  <Lucide.MapPin size={14} />
                                  <span className="kpo-loc-name">{loc.name}</span>
                                </div>
                                <div className="kpo-loc-meta">
                                  <span className="kpo-loc-region">{loc.region}</span>
                                  <Lucide.ExternalLink size={13} />
                                </div>
                              </a>
                            ))}
                          </div>
                        ) : (
                          <p className="kpo-no-results">No matching locations found for "{searchQuery}".</p>
                        )}

                        <div className="kpo-drawer-footer">
                          <span>Verified live URL directory for JDL Deliveries client deployment.</span>
                          <span className="kpo-verified-badge">
                            <Lucide.CheckCircle size={14} />
                            30 Pages Validated
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="kpo-card-contacts" aria-label={`Contacts for ${exp.company}`}>
                <span className="kpo-contact-label">Contact:</span>
                <a href={`mailto:${exp.contact.email}`} className="kpo-contact-pill">
                  <Lucide.Mail size={13} />
                  <span>{exp.contact.email}</span>
                </a>
                <a
                  href={exp.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kpo-contact-pill"
                >
                  <Lucide.MessageCircle size={13} />
                  <span>WhatsApp: {exp.contact.whatsapp}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3. PERSONAL PROJECTS — Claymorphism */
function PersonalProjectsSection() {
  return (
    <section className="clay-section" id="projects" aria-label="Personal Projects">
      <div className="clay-container">
        <header className="clay-header reveal">
          <span className="clay-kicker">
            <Lucide.FolderGit2 size={14} />
            Personal Projects
          </span>
          <h2 className="clay-title">Personal Projects</h2>
          <p className="clay-subtitle">
            Independent academic and experimental builds crafted with soft, tactile interfaces and AI workflows.
          </p>
        </header>

        <div className="clay-card reveal">
          <div>
            <div className="clay-badge-row">
              <span className="clay-tag">Academic Project</span>
              <span className="clay-tag">AI Detection</span>
            </div>
            <h3 className="clay-project-name">BioScan</h3>
            <p className="clay-desc">
              BioScan is a web application designed to detect different types of biomedical waste.
              This website has not been evaluated by experts or professionals and is intended solely
              for academic purposes.
            </p>

            <ul className="clay-list">
              {CONSOLE_POINTS.map((p) => (
                <li key={p}>
                  <Lucide.CheckCircle2 size={18} className="clay-list-icon" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <a
              className="clay-btn"
              href="https://bio-scan-pigh.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              <span>Open BioScan</span>
              <Lucide.ExternalLink size={16} />
            </a>
          </div>

          <div className="clay-visual">
            <img
              src="./Image/BioScan.png"
              alt="BioScan dashboard preview"
              className="clay-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 4. TOOLS & TECHNOLOGIES — Tactile 3D & Shader Web Style */
function ToolsSection() {
  return (
    <section className="shader-section" id="tools" aria-label="Tools and Technologies">
      <div className="shader-mesh" aria-hidden="true" />
      <div className="shader-grid-overlay" aria-hidden="true" />

      <div className="shader-container">
        <header className="shader-header reveal">
          <span className="shader-kicker">
            <Lucide.Layers size={14} />
            Tools &amp; Technologies
          </span>
          <h2 className="shader-title">
            Excited to grow, learn, and build with modern stacks.
          </h2>
          <p className="shader-subtitle">
            Tactile engineering toolkit spanning frontend architecture, cloud services, and visual design systems.
          </p>
        </header>

        <div className="tactile-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="tactile-card reveal">
              <div className="tactile-keycap">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5. CERTIFICATIONS — Neo-Brutalism */
function CertificationsSection() {
  return (
    <section className="brutal-section" id="certifications" aria-label="Certifications and Trainings">
      <div className="brutal-container">
        <header className="brutal-header reveal">
          <span className="brutal-kicker">
            <Lucide.Award size={15} />
            Verified Credentials
          </span>
          <h2 className="brutal-title">Certifications &amp; Trainings</h2>
        </header>

        <div className="brutal-list">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.title} className={`brutal-card ${cert.accent} reveal`}>
              <div className="brutal-badge-box">
                <img src={cert.badge} alt={cert.alt} />
              </div>
              <div>
                <h3 className="brutal-card-title">{cert.title}</h3>
                <p className="brutal-card-copy">{cert.description}</p>
                <a
                  className="brutal-btn"
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>View Credential Source</span>
                  <Lucide.ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="portfolio-footer">
      HERALD VANN D. ALALIM &bull; PORTFOLIO 2026
    </footer>
  );
}

function App() {
  const progressRef = useScrollProgress();
  useScrollReveal();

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
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
