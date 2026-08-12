/* ---------------------------------------------------------------------- */
/* Icons — tiny inline SVGs, no external icon library needed              */
/* ---------------------------------------------------------------------- */

const Icon = {
  radar: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dff0ff" strokeWidth="1.6">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 12 L18 7" />
      <circle cx="12" cy="12" r="1.4" fill="#dff0ff" />
    </svg>
  ),
  pulse: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dff0ff" strokeWidth="1.6">
      <path d="M3 12h4l2 6 4-14 2 8h6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  crew: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dff0ff" strokeWidth="1.6">
      <circle cx="9" cy="8" r="3" />
      <circle cx="16" cy="9" r="2.4" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" strokeLinecap="round" />
      <path d="M15 14.2c2.4.4 4 2.4 4 5.8" strokeLinecap="round" />
    </svg>
  ),
  control: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dff0ff" strokeWidth="1.6">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" strokeLinecap="round" />
    </svg>
  ),
};

/* ---------------------------------------------------------------------- */
/* Static data                                                            */
/* ---------------------------------------------------------------------- */

const FEATURES = [
  {
    icon: <img src="./Image/HTML.png" alt="HTML logo" className="feature-logo" />,
    title: "HTML",
    text: "Building the core structure and semantic framework of web pages to ensure content is accessible, well-organized, and properly interpreted by browsers.",
  },
  {
    icon: <img src="./Image/CSS.png" alt="CSS logo" className="feature-logo" />,
    title: "CSS",
    text: "Designing modern visual layouts, applying custom typography and brand styling, and creating responsive UI interfaces that adapt seamlessly across devices.",
  },
  {
    icon: <img src="./Image/JavaScript.png" alt="JavaScript logo" className="feature-logo" />,
    title: "JAVASCRIPT",
    text: "Implementing dynamic client-side logic, handling user interactions, manipulating the browser DOM, and integrating asynchronous API communication.",
  },
  {
    icon: <img src="./Image/REACT.png" alt="React logo" className="feature-logo" />,
    title: "REACT",
    text: "Developing reusable component-based user interfaces, managing complex frontend state efficiently, and building interactive single-page web applications.",
  },
  {
    icon: <img src="./Image/AWS.png" alt="AWS logo" className="feature-logo" />,
    title: "AWS SERVICES",
    text: "Deploying cloud backend applications, managing database storage, setting up scalable hosting, and configuring secure serverless infrastructure.",
  },
  {
    icon: <img src="./Image/FIGMA.png" alt="Figma logo" className="feature-logo" />,
    title: "FIGMA",
    text: "Creating interactive UI/UX wireframes, building high-fidelity visual prototypes, and collaborating on design systems before frontend implementation.",
  },
  {
    icon: <img src="./Image/CANVA.png" alt="Canva logo" className="feature-logo" />,
    title: "CANVA",
    text: "Designing fast promotional assets, social media graphics, presentation decks, logos, and digital media templates.",
  },
  {
    icon: <img src="./Image/NOTION.png" alt="Notion logo" className="feature-logo" />,
    title: "NOTION",
    text: "Centralizing project documentation, managing workflow roadmaps, tracking task backlogs, and maintaining personal or team knowledge bases.",
  },
];

const CONSOLE_POINTS = [
  "Upload an image to begin analyze the objects",
  "Capture and detect in real time",
  "Review AI-powered results in one workflow",
];

/* ---------------------------------------------------------------------- */
/* Components                                                             */
/* ---------------------------------------------------------------------- */

function Navbar() {
  return (
    <header className="navbar glass">
      <nav aria-label="Primary" className="nav-links">
        <a href="#features">
          <span className="nav-icon" aria-hidden="true">⚡</span>
          Tools
        </a>
        <a href="#console">
          <span className="nav-icon" aria-hidden="true">✦</span>
          Projects
        </a>
        <a href="#cta">
          <span className="nav-icon" aria-hidden="true">◎</span>
          Certifications
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>
            Hi there! I'm <span className="accent">Herald Vann D. Alalim</span>
          </h1>

          <p className="lede">
            A graduating Computer Science student and AWS Certified AI
            Practitioner specializing in front-end web development and
            UI/UX design. I combine machine learning knowledge with modern
            design principles to build responsive, intuitive, and
            high-performing web applications.
          </p>

          <div className="social-links" aria-label="Social profiles">
            <a
              className="social-link"
              href="https://www.linkedin.com/in/herald-vann-alalim-417b26298/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
                <path d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.4a1.56 1.56 0 0 1 0 3.1ZM5.5 9.7h2.9V18H5.5V9.7Zm5.1 0h2.8v1.13h.04c.39-.74 1.35-1.52 2.78-1.52 2.96 0 3.51 1.95 3.51 4.48V18h-2.9v-16.8c0-1.16-.02-2.66-1.62-2.66-1.63 0-1.88 1.27-1.88 2.58V18h-2.9V9.7Z"/>
              </svg>
              LinkedIn
            </a>
            <a
              className="social-link"
              href="https://www.credly.com/users/herald-alalim"
              target="_blank"
              rel="noreferrer"
              aria-label="Credly profile"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
                <path d="M12 2.8 4.5 6.1v6.1c0 4.1 2.9 8 7.5 9.9 4.6-1.9 7.5-5.8 7.5-9.9V6.1L12 2.8Zm4.7 7.3-5.3 5.3-2.9-2.9 1.4-1.4 1.5 1.5 3.8-3.8 1.5 1.3Z"/>
              </svg>
              Credly
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="./Image/Herald.jpg"
            alt="Herald Vann D. Alalim portrait"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div className="feature-card glass">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Features() {
  return (
    <section className="features" id="features">
      <div className="section-head">
        <span className="kicker">Tools and Technologies</span>
        <h2> Excited for the opportunity to grow, learn, and succeed with the team.</h2>
      </div>
      <div className="feature-grid">
        {FEATURES.map((f) => (
          <FeatureCard key={f.title} {...f} />
        ))}
      </div>
    </section>
  );
}

function OrbitVisual() {
  return (
    <div className="orbit-visual" aria-hidden="true">
      <img
        src="./Image/BioScan.png"
        alt="BioScan dashboard preview"
        className="bioscan-image"
      />
    </div>
  );
}

function ConsoleSection() {
  return (
    <section className="console glass" id="console">
      <div className="console-copy">
        <span className="kicker">Academic Project</span>
        <h2>BioScan</h2>
        <p>
          BioScan is a web application designed to detect 
          different types of biomedical waste. This website
           has not been evaluated by experts or professionals 
           and is intended solely for academic purposes.
        </p>
        <ul className="console-list">
          {CONSOLE_POINTS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <a
          className="btn btn-ghost"
          href="https://bio-scan-pigh.vercel.app/"
          target="_blank"
          rel="noreferrer"
          style={{ textDecoration: "none" }}
        >
          Open BioScan
        </a>
      </div>
      <OrbitVisual />
    </section>
  );
}

function CtaBand() {
  return (
    <section className="cta-band glass" id="cta">
      <h2>Certifications and Trainings</h2>

      <div className="cta-project-card">
        <div className="cta-project-image">
          <img src="./Image/aws-certified-ai-practitioner.png" alt="AWS Certified AI Practitioner badge" />
        </div>
        <div className="cta-project-copy">
          <p>
           AWS Training and Certification builds your competence, confidence,
           and credibility as an AI practitioner by equipping you with practical
           cloud and machine learning skills to innovate and advance your career.
           Whether you are exploring generative AI, refining model deployment
           strategies, mastering AWS ML services, or preparing for certification,
           targeted training helps you achieve your goals. Earning AWS
           Certifications and digital badges validates your ability to build
           scalable, real-world AI solutions with an industry-recognized
           credential.
          </p>
          <a
           className="source-link"
           href="https://www.credly.com/badges/fd0983ce-4b73-4f33-835c-2c7e44f59b56/public_url"
           target="_blank"
           rel="noreferrer"
          >
           View credential source
          </a>
        </div>

      </div>
            <div className="cta-project-card">
        <div className="cta-project-image">
          <img src="./Image/it-specialist-data-analytics.png" alt="IT Specialist - Data Analytics badge" />
        </div>
        <div className="cta-project-copy">
          <p>
           IT Specialist - Data Analytics
            Validates core proficiency in analyzing, 
            transforming, and visualizing data to extract 
            actionable insights, demonstrating foundational 
            readiness for data analytics roles using 
            industry-standard tools and methodologies.
          </p>
          <a
           className="source-link"
           href="https://www.credly.com/badges/913ff2ea-9769-4aa3-ac44-a5ede8eb4871/public_url"
           target="_blank"
           rel="noreferrer"
          >
           View credential source
          </a>
        </div>
      </div>

      <div className="cta-project-card">
        <div className="cta-project-image">
          <img src="./Image/microsoft-office-specialist-excel-associate-office-2019.png" alt="BioScan project preview" />
        </div>
        <div className="cta-project-copy">
          <p>
          Microsoft Office Specialist: Excel Associate (Office 2019)
          Validates foundational expertise in creating, managing, 
          and structuring Excel worksheets, leveraging formulas 
          and functions, and visualizing data through charts and 
          tables to solve everyday business problems efficiently.
          </p>
          <a
           className="source-link"
           href="https://www.credly.com/badges/007148c5-3809-4ba8-a294-575542d90652/public_url"
           target="_blank"
           rel="noreferrer"
          >
           View credential source
          </a>
        </div>
      </div>


    </section>
  );
}

function Footer() {
  return <footer className="footer glass" />;
}

function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Hero />
        <Features />
        <ConsoleSection />
        <CtaBand />
        <Footer />
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
