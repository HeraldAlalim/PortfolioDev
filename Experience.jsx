import React, { useState, useMemo } from "react";

/* ---------------------------------------------------------------------- */
/* Lucide Icons — Official pixel-perfect SVG icons                        */
/* ---------------------------------------------------------------------- */

const Lucide = {
  Briefcase: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  ),
  Globe: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
      <path d="M2 12h20"/>
    </svg>
  ),
  Video: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/>
      <rect x="2" y="6" width="14" height="12" rx="2"/>
    </svg>
  ),
  Sparkles: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/>
      <path d="M19 17v4"/>
      <path d="M3 5h4"/>
      <path d="M17 19h4"/>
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
  Bug: ({ size = 18, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>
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
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 8 3H4a2 2 0 0 0-2 2v13a2 2 0 0 2 2Z"/>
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
};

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
    image: "./Image/company logo/KPOarchitecture.jpg",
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
    id: "jdl",
    company: "JDL Deliveries",
    role: "Web Development & SEO",
    period: "August 03, 2026 – October 28, 2026",
    badge: "30 Live Pages",
    image: "./Image/company logo/JDL-Logo.png",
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
    id: "santa-ana",
    company: "Santa Ana Gin",
    role: "Content Creation",
    period: "August 03, 2026 – October 28, 2026",
    badge: "AI-Generated Video",
    image: "./Image/company logo/Santa Ana Gin.jpg",
    video: "./video/Santa Ana Gin Commercial Video-WithSubs.mp4",
    autoPlayVideo: false,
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
    id: "luckycat",
    company: "LuckyCat",
    role: "QA & Social Management",
    period: "August 03, 2026 – October 28, 2026",
    badge: "QA & Social Media",
    image: "./Image/company logo/LuckyCat.png",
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

export default function ExperienceSection() {
  const [activeRegion, setActiveRegion] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isListExpanded, setIsListExpanded] = useState(false);

  const regions = useMemo(() => ["All", "Kent", "South West", "Midlands", "Yorkshire"], []);

  const filteredLocations = useMemo(() => {
    return JDL_LOCATIONS.filter((loc) => {
      const matchesRegion = activeRegion === "All" || loc.region === activeRegion;
      const matchesSearch =
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.region.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRegion && matchesSearch;
    });
  }, [activeRegion, searchQuery]);

  return (
    <section className="experience-section-wrapper" id="experience" aria-label="Work Experience">
      <div className="kpo-container">
        
        {/* Section Header */}
        <header className="kpo-header">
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

          {/* Unified Contacts Bar */}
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
              className="kpo-contact-pill kpo-contact-whatsapp"
              title="Chat on WhatsApp +44 7741 654362"
            >
              <Lucide.MessageCircle size={14} />
              <span>WhatsApp: +44 7741 654362</span>
            </a>
          </div>
        </header>

        {/* Experience Timeline Cards */}
        <div className="kpo-timeline">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="kpo-card">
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

              {/* Autoplaying or Interactive Video Player */}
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

              {/* Skills Tags */}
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

              {/* JDL 30 Landing Pages Collapsible Grid */}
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
                        {/* Filter Bar */}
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
                              placeholder="Search location (e.g. Sidcup, Devon)..."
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

                        {/* Responsive Grid of Live URLs */}
                        {filteredLocations.length > 0 ? (
                          <div className="kpo-locations-grid">
                            {filteredLocations.map((loc) => (
                              <a
                                key={loc.url}
                                href={loc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="kpo-location-pill"
                                title={`Open ${loc.name} Landing Page in new tab`}
                              >
                                <div className="kpo-loc-info">
                                  <Lucide.MapPin size={14} className="kpo-loc-pin" />
                                  <span className="kpo-loc-name">{loc.name}</span>
                                </div>
                                <div className="kpo-loc-meta">
                                  <span className="kpo-loc-region">{loc.region}</span>
                                  <Lucide.ExternalLink size={13} className="kpo-loc-arrow" />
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

              {/* Card Direct Contacts */}
              <div className="kpo-card-contacts" aria-label={`Contacts for ${exp.company}`}>
                <span className="kpo-contact-label">Contact:</span>
                <a
                  href={`mailto:${exp.contact.email}`}
                  className="kpo-contact-pill"
                  title={`Email ${exp.contact.email}`}
                >
                  <Lucide.Mail size={13} />
                  <span>{exp.contact.email}</span>
                </a>
                <a
                  href={exp.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kpo-contact-pill kpo-contact-whatsapp"
                  title={`WhatsApp ${exp.contact.whatsapp}`}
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
