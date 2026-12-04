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
    layoutClass: "kpo-card--r1-left",
    company: "KPO Architecture",
    role: "Architectural Media & Digital Operations",
    period: "Aug 03 – Oct 28, 2026",
    badge: "Host Organization",
    image: "./Image/KPOarchitecture.jpg",
    video: "./video/Immersive Video1.mp4",
    autoPlayVideo: true,
    lead: "Started in 2020 by Andrew Cruttenden in Kent, UK, KPO Architecture connects British architectural management with designers and engineers in the Philippines to deliver 2D CAD, 3D modeling, BIM, and renderings.",
    contributionSummary: "Spearheaded digital workflow operations and produced immersive 3D architectural walkthrough media for client presentations.",
    contributions: [
      "Engineered automated, high-fidelity 3D spatial walkthrough videos featuring cinematic camera paths and architectural lighting.",
      "Coordinated with project supervisor Melissa D. across technical deliverables, digital assets, and cross-functional team pipelines.",
      "Delivered production-ready visual media assets for client architectural presentations and online showcases.",
    ],
    skills: ["3D Spatial Video", "Architectural Walkthroughs", "Immersive Media", "Motion Rendering"],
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
    period: "Aug 03 – Oct 28, 2026",
    badge: "Brand Creative",
    image: "./Image/Santa Ana Gin.jpg",
    video: "./video/Santa Ana Gin Commercial Video-WithSubs.mp4",
    autoPlayVideo: true,
    lead: "Launched in the Philippines in November 2020 by Bleeding Heart Spirits, Santa Ana Gin pays homage to Manila's 1920s Santa Ana Cabaret, pairing native Philippine botanicals with French vacuum distillation and tropical Art Deco design.",
    contributionSummary: "Created immersive, AI-generated promotional video commercials crafted to showcase brand heritage, luxury aesthetic, and cocktail mixology.",
    contributions: [
      "Produced and edited AI-powered commercial video assets aligned with the brand's tropical Art Deco visual identity.",
      "Handled narrative pacing, dynamic transitions, color correction, subtitle synchronization, and audio mastering.",
      "Delivered broadcast-ready promotional media highlighting botanical ingredients and signature cocktail serves.",
    ],
    skills: ["AI Video Generation", "Commercial Production", "Motion Design", "Visual Storytelling"],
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
    period: "Aug 03 – Oct 28, 2026",
    badge: "Web & SEO",
    image: "./Image/JDL-Logo.png",
    lead: "Started in 2001 in Kent, UK with a single van and motorcycle, JDL Deliveries has grown into a UK-wide and international courier and transport network operating a diverse commercial fleet.",
    contributionSummary: "Engineered and launched 30 SEO-optimized regional landing pages targeting Kent and key UK delivery hubs to expand organic search footprint.",
    contributions: [
      "Engineered and launched 30 SEO-optimized regional landing pages targeting Kent and key UK delivery hubs.",
      "Integrated regional schema data, optimized metadata, and implemented localized keyword routing across UK delivery corridors.",
      "Deployed mobile-first, accessible pages resulting in cleaner navigation and stronger local search visibility.",
    ],
    skills: ["HTML5 & CSS3", "Local SEO", "Technical SEO", "URL Architecture", "30 Live Pages"],
    hasLiveLinks: true,
    contact: {
      email: "melissad@kpoarchitecture.co.uk",
      whatsapp: "+44 7741 654362",
      whatsappLink: "https://wa.me/447741654362",
    },
  },
  {
    id: "luckycat",
    layoutClass: "kpo-card--r2-right",
    company: "LuckyCat",
    role: "QA & Social Management",
    period: "Aug 03 – Oct 28, 2026",
    badge: "QA & Social",
    image: "./Image/LuckyCat.png",
    lead: "A digital gaming and social media brand focused on interactive entertainment, product quality, and engaging short-form video content.",
    contributionSummary: "Spearheaded daily quality assurance testing workflows and managed social media video publishing for the @herald_alalim profile.",
    contributions: [
      "Conducted daily cross-browser and usability QA testing, reporting defects with clear reproduction steps.",
      "Created, scheduled, and published engaging short-form video series to the official @herald_alalim profile.",
      "Monitored channel engagement metrics and refined content pacing based on audience retention.",
    ],
    skills: ["Quality Assurance (QA)", "Bug Reporting", "Social Media Management", "Video Publishing"],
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
            vid.play().catch(() => {});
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
          Projects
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
          {[0, 1, 2, 3].map((dup) => (
            <div className="home-ticker-items" key={dup} aria-hidden={dup > 0}>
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
  const sectionRef = React.useRef(null);
  const titleGlowRef = React.useRef(null);
  const [stage, setStage] = React.useState(0); // 0 = Overview, 1..4 = Client Deep Dives
  const [activeRegion, setActiveRegion] = React.useState("All");
  const [searchQuery, setSearchQuery] = React.useState("");

  const regions = ["All", "Kent", "South West", "Midlands", "Yorkshire"];
  const stepLabels = ["Overview", "KPO", "Santa Ana", "JDL", "LuckyCat"];

  const filteredLocations = JDL_LOCATIONS.filter((loc) => {
    const matchesRegion = activeRegion === "All" || loc.region === activeRegion;
    const matchesSearch =
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.region.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  React.useEffect(() => {
    let ticking = false;

    function updateStage() {
      const el = sectionRef.current;
      if (!el) {
        ticking = false;
        return;
      }
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;

      let nextStage = 0;
      if (progress >= 0.78) nextStage = 4;
      else if (progress >= 0.57) nextStage = 3;
      else if (progress >= 0.36) nextStage = 2;
      else if (progress >= 0.15) nextStage = 1;

      setStage((prev) => (prev === nextStage ? prev : nextStage));
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateStage);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    updateStage();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const vids = document.querySelectorAll(".kpo-showcase-video");
    vids.forEach((v) => {
      const idx = Number(v.getAttribute("data-stage"));
      if (idx === stage) {
        v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    });
  }, [stage]);

  function jumpToStage(targetIdx) {
    const el = sectionRef.current;
    if (!el) return;
    const sectionTop = window.scrollY + el.getBoundingClientRect().top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const ratios = [0, 0.22, 0.44, 0.66, 0.88];
    window.scrollTo({
      top: sectionTop + scrollable * ratios[targetIdx],
      behavior: "smooth",
    });
  }

  return (
    <section className="galaxy-section" id="experience" ref={sectionRef} aria-label="Work Experience">
      <div className="galaxy-sticky-viewport">
        <canvas id="galaxy-starfield" aria-hidden="true" />
        <div className="galaxy-blackhole" aria-hidden="true">
          <div className="galaxy-blackhole-ring" />
          <div className="galaxy-blackhole-streak" />
          <div className="galaxy-blackhole-core" />
        </div>

        <div className="kpo-container">
          <header className={`kpo-header ${stage > 0 ? "is-receded" : ""}`}>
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

            <div className="kpo-white-glow" ref={titleGlowRef}>
              <h2 className="kpo-title">Experience</h2>
            </div>
          </header>

          <div className="kpo-stage-layer">
            {/* STAGE 1: Preserved 2x2 Staggered Overview Grid */}
            <div className={`kpo-stage-overview ${stage > 0 ? "is-receded" : ""}`}>
              <div className="kpo-timeline">
                {EXPERIENCES.map((exp, idx) => (
                  <article
                    key={exp.id}
                    className={`kpo-card ${exp.layoutClass || ""}`}
                    onClick={() => jumpToStage(idx + 1)}
                    style={{ cursor: "pointer" }}
                    title={`Scroll or click to inspect ${exp.company}`}
                  >
                    <div className="mac-titlebar">
                      <div className="mac-dots" aria-hidden="true">
                        <span className="mac-dot mac-dot--close" />
                        <span className="mac-dot mac-dot--min" />
                        <span className="mac-dot mac-dot--max" />
                      </div>
                      <div className="mac-address-bar">
                        <Lucide.Folder size={12} />
                        <span>~/brand/{exp.id}</span>
                      </div>
                      <span className="mac-window-tag">{exp.badge}</span>
                    </div>

                    <div className="kpo-card-body">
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
                            <h3 className="kpo-company">{exp.company}</h3>
                            <h4 className="kpo-role">{exp.role}</h4>
                          </div>
                        </div>
                      </div>

                      <p className="kpo-lead" style={{ marginTop: 0, marginBottom: 0 }}>
                        {exp.lead}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Step Pill Progress Bar */}
          <nav className="kpo-step-bar" aria-label="Experience Stages">
            {stepLabels.map((label, idx) => (
              <button
                key={label}
                type="button"
                className={`kpo-step-pill ${stage === idx ? "is-active" : ""}`}
                onClick={() => jumpToStage(idx)}
              >
                <span>0{idx + 1}</span>
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* STAGES 2–5: Individual Client Deep-Dive Browser Windows (centered in full sticky viewport) */}
        <div className="kpo-showcase-overlay">
          {EXPERIENCES.map((exp, idx) => {
            const cardStage = idx + 1;
            const offset = cardStage - stage;
            let stateClass = "";
            if (stage > 0) {
              if (offset === 0) stateClass = "is-active";
              else if (offset === 1) stateClass = "is-behind-1";
              else if (offset === 2) stateClass = "is-behind-2";
              else if (offset >= 3) stateClass = "is-behind-3";
              else stateClass = "is-past";
            }

            return (
              <article
                key={`showcase-${exp.id}`}
                className={`kpo-showcase-card ${stateClass}`}
                aria-hidden={stage !== cardStage}
                onClick={() => {
                  if (stage > 0 && offset > 0) jumpToStage(cardStage);
                }}
              >
                <div className="mac-titlebar">
                  <div className="mac-dots" aria-hidden="true">
                    <span className="mac-dot mac-dot--close" />
                    <span className="mac-dot mac-dot--min" />
                    <span className="mac-dot mac-dot--max" />
                  </div>
                  <div className="mac-address-bar">
                    <Lucide.Folder size={12} />
                    <span>~/brand/{exp.id}</span>
                  </div>
                  <span className="mac-window-tag">{exp.badge}</span>
                </div>

                <div className={`kpo-showcase-body ${!exp.video && !exp.hasLiveLinks ? "kpo-showcase-body--full" : ""}`}>
                  <div>
                    <div className="kpo-title-block" style={{ marginBottom: "14px" }}>
                      <img
                        src={exp.image}
                        alt={`${exp.company} logo`}
                        className="kpo-company-img"
                      />
                      <div>
                        <h3 className="kpo-company">{exp.company}</h3>
                        <h4 className="kpo-role">{exp.role} &bull; {exp.period}</h4>
                      </div>
                    </div>

                    <p className="kpo-lead">{exp.contributionSummary}</p>

                    <ul className="kpo-showcase-bullets">
                      {exp.contributions.map((c, cIdx) => (
                        <li key={cIdx}>
                          <Lucide.CheckCircle2 size={16} className="kpo-bullet-marker" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="kpo-skills" style={{ borderTop: "none", paddingTop: 0 }}>
                      {exp.skills.map((s) => (
                        <span key={s} className="kpo-skill-chip">{s}</span>
                      ))}
                      {exp.profileTag && (
                        <span className="kpo-skill-chip kpo-skill-highlight">
                          <Lucide.AtSign size={13} />
                          Profile: {exp.profileTag}
                        </span>
                      )}
                    </div>
                  </div>

                  {exp.video && (
                    <video
                      src={exp.video}
                      data-stage={cardStage}
                      loop
                      muted
                      playsInline
                      controls
                      preload="metadata"
                      className="kpo-showcase-video"
                      title={`${exp.company} Video`}
                    />
                  )}

                  {exp.hasLiveLinks && (
                    <div className="kpo-glass-scroll" style={{ maxHeight: "340px", overflowY: "auto", paddingRight: "8px" }}>
                      <div className="kpo-filters-row" style={{ marginBottom: "12px" }}>
                        <div className="kpo-tab-pills">
                          {regions.map((region) => (
                            <button
                              key={region}
                              type="button"
                              className={`kpo-tab-btn ${activeRegion === region ? "is-active" : ""}`}
                              onClick={() => setActiveRegion(region)}
                            >
                              {region}
                            </button>
                          ))}
                        </div>
                        <div className="kpo-search-box">
                          <Lucide.Search size={13} className="kpo-search-icon" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Filter 30 URLs..."
                            aria-label="Filter locations"
                            style={{ minWidth: "160px" }}
                          />
                        </div>
                      </div>

                      <div className="kpo-locations-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(165px, 1fr))" }}>
                        {filteredLocations.map((loc) => (
                          <a
                            key={loc.url}
                            href={loc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="kpo-location-pill"
                          >
                            <div className="kpo-loc-info">
                              <Lucide.MapPin size={13} />
                              <span className="kpo-loc-name">{loc.name}</span>
                            </div>
                            <Lucide.ExternalLink size={12} />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 3. PROJECTS — 3D Pastel Clay Folders */
function PersonalProjectsSection() {
  const [openFolder, setOpenFolder] = React.useState(null); // "academic" | "experiments" | null

  React.useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpenFolder(null);
    }
    if (openFolder) {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [openFolder]);

  return (
    <section className="clay-section" id="projects" aria-label="Projects">
      <div className="clay-cloud clay-cloud--1" aria-hidden="true" />
      <div className="clay-cloud clay-cloud--2" aria-hidden="true" />
      <div className="clay-cloud clay-cloud--3" aria-hidden="true" />

      <div className="clay-container">
        <div className="clay-stage-wrap">
          {/* Tall 3D Purple "PROJECTS" Backdrop behind the folders */}
          <div className="clay-title-backdrop" aria-hidden="true">
            <h2 className="clay-title">PROJECTS</h2>
          </div>

          {/* 3D Perspective Pastel Folder Stack (2 Folders Only) */}
          <div className="clay-folder-stage reveal">
          {/* Back Folder (Pastel Mint) */}
          <div
            className="clay-folder-3d clay-folder-3d--back clay-folder--mint"
            onClick={() => setOpenFolder("experiments")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setOpenFolder("experiments")}
          >
            <div className="clay-folder-tab" />
            <div className="clay-folder-sheet" />
            <div className="clay-folder-body">
              <div className="clay-folder-left">
                <div className="clay-folder-icon-box">
                  <Lucide.Layers size={26} />
                </div>
                <div>
                  <h3 className="clay-folder-title">Web &amp; UI Systems</h3>
                  <p className="clay-folder-sub">Interactive frontend prototypes &amp; scheduling tools</p>
                </div>
              </div>
              <span className="clay-folder-pill">Open Folder</span>
            </div>
          </div>

          {/* Front Folder (Pastel Lavender) */}
          <div
            className="clay-folder-3d clay-folder-3d--front clay-folder--lavender"
            onClick={() => setOpenFolder("academic")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setOpenFolder("academic")}
          >
            <div className="clay-folder-tab" />
            <div className="clay-folder-sheet" />
            <div className="clay-folder-body">
              <div className="clay-folder-left">
                <div className="clay-folder-icon-box">
                  <Lucide.FolderOpen size={26} />
                </div>
                <div>
                  <h3 className="clay-folder-title">Academic Builds</h3>
                  <p className="clay-folder-sub">AI detection &amp; computer science capstone archive</p>
                </div>
              </div>
              <span className="clay-folder-pill">1 Project</span>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Opened Folder Modal (BioScan stays hidden until folder is clicked) */}
      {openFolder && (
        <div
          className="clay-modal-backdrop"
          onClick={() => setOpenFolder(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="clay-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="clay-modal-top">
              <span className="clay-tag">
                {openFolder === "academic" ? "Academic Builds" : "Web & UI Systems"}
              </span>
              <button
                type="button"
                className="clay-close-btn"
                onClick={() => setOpenFolder(null)}
                aria-label="Close folder"
              >
                <Lucide.X size={18} />
              </button>
            </div>

            {openFolder === "academic" ? (
              <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "28px", alignItems: "center" }}>
                <div>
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
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "28px", alignItems: "center" }}>
                <div>
                  <h3 className="clay-project-name">Course Scheduling UI</h3>
                  <p className="clay-desc">
                    A responsive academic course scheduling and timetable interface focused on clean visual
                    hierarchy, conflict-free planning, and intuitive student workflows.
                  </p>
                </div>
                <div className="clay-visual">
                  <img
                    src="./Image/coursesched.png"
                    alt="Course scheduling interface"
                    className="clay-image"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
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
