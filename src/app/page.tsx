import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import MobileNavigation from "@/components/MobileNavigation";
import SiteAnimations from "@/components/SiteAnimations";
import MorphingMark from "@/components/MorphingMark";

const navigation = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
];

const capabilities = [
  {
    title: "Backend engineering",
    description:
      "Reliable APIs, authentication, integrations, and application architecture.",
    tools: "FastAPI / Django / NestJS",
  },
  {
    title: "AI & intelligent systems",
    description:
      "Practical AI integrations, machine learning workflows, search, and automation.",
    tools: "Python / PyTorch / scikit-learn",
  },
  {
    title: "Product development",
    description:
      "Turning ideas into useful interfaces and maintainable software.",
    tools: "React / Next.js / TypeScript",
  },
  {
    title: "Infrastructure & delivery",
    description:
      "Data systems, containers, deployment pipelines, and engineering operations.",
    tools: "PostgreSQL / Docker / CI/CD",
  },
];

const experience = [
  {
    role: "Backend Engineer",
    organization: "Ajoti",
    location: "Fintech · Remote",
    dates: "Jan 2026 – Present",
    highlights: [
      "Maintain services for wallets, rotating savings groups, target savings, and early payouts.",
      "Build role-based authentication and permissions, implement three-tier KYC verification, and contribute to AML features.",
      "Manage CI/CD across staging and production, with deployments on AWS and VPS.",
    ],
  },
  {
    role: "Backend Engineer",
    organization: "Ibadan Digital Academy",
    location: "Ibadan",
    dates: "Sept 2025 – Present",
    highlights: [
      "Contribute to TradePadi, a WhatsApp-first bookkeeping assistant for Nigerian small businesses to track sales, expenses, and customer debts.",
      "Integrate and test the Meta WhatsApp Cloud API with an existing NestJS, Prisma, and PostgreSQL backend.",
    ],
  },
  {
    role: "Backend Developer",
    organization: "AI Video & Education Platform",
    location: null,
    dates: "Sept 2025 – Nov 2025",
    highlights: [
      "Built the backend from scratch with async microservices, caching, and CI/CD to AWS.",
      "Designed FastAPI pipelines for video, audio, and PDF processing using Redis, Celery, and pgvector.",
      "Integrated OpenAI GPT and Sentence Transformers for semantic search across content formats.",
    ],
  },
  {
    role: "Software Engineer",
    organization: "DVCSSS",
    location: null,
    dates: "Apr 2025 – Sept 2025",
    highlights: [
      "Improved performance by 52% by modernising legacy PHP systems.",
      "Added AI-powered assignment generation and built a computer-based testing platform with FastAPI and React, containerised with Docker.",
    ],
  },
  {
    role: "Backend Developer · Contract",
    organization: "Davak Consult",
    location: null,
    dates: "Jun 2025",
    highlights: [
      "Built an education and career platform with FastAPI and PostgreSQL for multiple user types.",
      "Delivered role-based access, dashboards, analytics, and collaboration tools for educators and industry partners.",
    ],
  },
  {
    role: "Backend Engineer",
    organization: "EduJobsNG",
    location: "Remote",
    dates: "Sept 2022 – Jun 2024",
    highlights: [
      "Built Django REST Framework APIs for job search and real-time messaging with Channels and Daphne.",
      "Delivered a Moodle-based learning platform and a real-time driver-tracking API with authentication and access controls.",
    ],
  },
];

function BrandMark() {
  return (
    <span className="brand-lockup">
      <Image src="/timihack-mark.svg" width={32} height={32} alt="" priority />
      <span>
        TIMIHACK<span className="brand-period">.</span>
      </span>
    </span>
  );
}

function SectionIndex({ number, label }: { number: string; label: string }) {
  return (
    <div className="section-index">
      <span className="section-number" aria-hidden="true">
        {number}
      </span>
      <span>{label}</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteAnimations />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="page-shell" id="top">
        <header className="site-header">
          <div className="container header-inner">
            <a href="#top" className="logo-link" aria-label="TIMIHACK home">
              <BrandMark />
            </a>
            <nav className="desktop-nav" aria-label="Primary navigation">
              {navigation.map((link) => (
                <a href={link.href} key={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
            <a className="header-contact" href="mailto:timihack.it@gmail.com">
              Let&apos;s talk <ArrowUpRight size={17} />
            </a>
            <MobileNavigation links={navigation} />
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          <section className="hero container" aria-labelledby="hero-title">
            <div className="hero-topline">
              <span>Software engineer</span>
              <span className="hero-location">
                <span className="location-dot" />
                Based in Nigeria
              </span>
            </div>
            <div className="hero-layout">
              <div className="hero-name">
                <p className="hero-intro">Hello, I&apos;m</p>
                <h1 id="hero-title">
                  <span className="hero-line">
                    <span className="hero-line-text">Adeniran</span>
                  </span>{" "}
                  <span className="hero-line">
                    <span className="hero-line-text">
                      John<span className="accent">.</span>
                    </span>
                  </span>
                </h1>
              </div>
              <div className="hero-copy">
                <MorphingMark />
                <h2>
                  Backend &amp;
                  <br /> <span className="accent">AI engineer.</span>
                </h2>
                <p>
                  I build dependable systems, intelligent products, and
                  developer tools that solve real problems.
                </p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#work">
                    Explore my work <ArrowUpRight size={19} />
                  </a>
                  <a
                    className="text-link"
                    href="https://github.com/timihack"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={17} />
                    GitHub <ArrowUpRight size={15} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-bottom">
              <span>APIs. Intelligent systems. Open source.</span>
              <a href="#work">
                Selected work <ArrowDown size={17} />
              </a>
            </div>
          </section>

          <section
            className="section container section-grid"
            id="about"
            aria-labelledby="about-title"
          >
            <SectionIndex number="01" label="About" />
            <div className="section-content">
              <h2 className="about-statement" id="about-title">
                Thoughtful engineering.
                <br />
                <span className="text-muted">Useful software.</span>
              </h2>
              <div className="about-body">
                <p>
                  I&apos;m Adeniran John, a software engineer working across
                  backend engineering, artificial intelligence, and product
                  development.
                </p>
                <div>
                  <p>
                    I care about clear architecture, practical problem-solving,
                    and the details that turn an idea into dependable software.
                  </p>
                  <a className="text-link" href="mailto:timihack.it@gmail.com">
                    Start a conversation <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section
            className="section container section-grid"
            id="work"
            aria-labelledby="work-title"
          >
            <SectionIndex number="02" label="Selected work" />
            <div className="section-content">
              <div className="section-heading">
                <h2 id="work-title">
                  Built to be useful<span className="accent">.</span>
                </h2>
                <span className="section-note">Open-source software</span>
              </div>
              <article className="project-feature">
                <div className="project-overview">
                  <span className="project-category">
                    Python / FastAPI / Authentication
                  </span>
                  <h3>
                    AuthWarden<span className="accent">.</span>
                  </h3>
                  <p className="project-lead">
                    Authentication, with the building blocks already in place.
                  </p>
                  <p className="project-description">
                    An open-source authentication library for FastAPI. Bring
                    registration, login, permissions, and multi-factor
                    authentication into your application with a configurable
                    router.
                  </p>
                  <ul
                    className="project-features"
                    aria-label="AuthWarden features"
                  >
                    <li>JWT &amp; OAuth2</li>
                    <li>Role-based permissions</li>
                    <li>Multi-factor authentication</li>
                    <li>Pluggable user storage</li>
                  </ul>
                  <div className="project-actions">
                    <a
                      className="button button-primary"
                      href="https://timihack.github.io/authwarden/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read the docs <ArrowUpRight size={18} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <a
                      className="text-link"
                      href="https://github.com/timihack/authwarden"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source code <ArrowUpRight size={17} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </div>
                <div className="project-example">
                  <div className="example-header">
                    <span className="example-heading">
                      <MorphingMark mode="svg" />
                      Protect a FastAPI route
                    </span>
                    <span>Python</span>
                  </div>
                  <div className="example-code">
                    <pre
                      tabIndex={0}
                      aria-label="Python code excerpt showing an AuthWarden protected route"
                    >
                      <code>
                        <span className="code-keyword">from</span> fastapi{" "}
                        <span className="code-keyword">import</span> FastAPI,
                        Depends{"\n\n"}app = FastAPI(){"\n"}
                        app.include_router(warden.router, prefix=
                        <span className="code-string">&quot;/auth&quot;</span>)
                        {"\n\n"}
                        <span className="code-keyword">@app.get</span>(
                        <span className="code-string">
                          &quot;/profile&quot;
                        </span>
                        ){"\n"}
                        <span className="code-keyword">async def</span>{" "}
                        profile(user=Depends(warden.current_user)):{"\n"}
                        {"    "}
                        <span className="code-keyword">return</span> {"{"}
                        <span className="code-string">&quot;id&quot;</span>:
                        user.id,{" "}
                        <span className="code-string">&quot;email&quot;</span>:
                        user.email{"}"}
                      </code>
                    </pre>
                  </div>
                  <p className="example-caption">
                    Excerpt from the{" "}
                    <a
                      href="https://github.com/timihack/authwarden#quickstart"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      AuthWarden quickstart
                      <ArrowUpRight size={13} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    . Assumes a configured <code>warden</code> instance.
                  </p>
                  <div className="project-example-footer">
                    <span>Built for the FastAPI ecosystem</span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </div>
                </div>
              </article>
              <article className="project-feature project-ajoti">
                <div className="project-overview">
                  <span className="project-category">
                    Fintech / Backend engineering
                  </span>
                  <h3>
                    Ajoti<span className="accent">.</span>
                  </h3>
                  <p className="project-lead">
                    The systems behind everyday saving.
                  </p>
                  <p className="project-description">
                    Backend services for wallets, rotating savings groups,
                    target savings, and early payouts. My work covers role-based
                    access, three-tier KYC verification, contributions to AML
                    features, and reliable releases.
                  </p>
                  <ul
                    className="project-features"
                    aria-label="My work on Ajoti"
                  >
                    <li>Wallet &amp; savings services</li>
                    <li>Role-based access</li>
                    <li>Three-tier KYC verification</li>
                    <li>CI/CD on AWS &amp; VPS</li>
                  </ul>
                  <a
                    className="button button-primary"
                    href="https://ajoti.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Ajoti <ArrowUpRight size={18} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
                <div className="ajoti-scope">
                  <div className="example-header">
                    <span>Backend engineering</span>
                    <span>Jan 2026 – Present</span>
                  </div>
                  <div className="scope-body">
                    <h4>
                      From wallet services
                      <br />
                      to release pipelines<span className="accent">.</span>
                    </h4>
                    <dl className="scope-list">
                      <div>
                        <dt>Money movement</dt>
                        <dd>Wallets &amp; early payouts</dd>
                      </div>
                      <div>
                        <dt>Saving</dt>
                        <dd>Rotating groups &amp; target savings</dd>
                      </div>
                      <div>
                        <dt>Verification</dt>
                        <dd>Three-tier KYC &amp; AML contributions</dd>
                      </div>
                      <div>
                        <dt>Delivery</dt>
                        <dd>Staging &amp; production CI/CD</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="project-example-footer">
                    <span>My contribution: backend engineering</span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </div>
                </div>
              </article>
              <a
                className="more-work text-link"
                href="https://github.com/timihack?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
              >
                More projects on GitHub <ArrowUpRight size={18} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </section>

          <section
            className="section container section-grid"
            id="expertise"
            aria-labelledby="expertise-title"
          >
            <SectionIndex number="03" label="Expertise" />
            <div className="section-content">
              <div className="section-heading">
                <h2 id="expertise-title">
                  From system to product<span className="accent">.</span>
                </h2>
              </div>
              <div className="capability-grid">
                {capabilities.map((capability, index) => (
                  <article className="capability-card" key={capability.title}>
                    <span className="capability-number">0{index + 1}</span>
                    <h3>{capability.title}</h3>
                    <p>{capability.description}</p>
                    <span className="capability-tools">{capability.tools}</span>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="section container section-grid"
            id="experience"
            aria-labelledby="experience-title"
          >
            <SectionIndex number="04" label="Experience" />
            <div className="section-content">
              <div className="section-heading">
                <h2 id="experience-title">
                  Work along the way<span className="accent">.</span>
                </h2>
              </div>
              <div className="experience-list">
                {experience.map((item) => (
                  <article className="experience-row" key={item.organization}>
                    <div className="experience-role">
                      <h3>{item.organization}</h3>
                      <p>{item.role}</p>
                      {item.location && (
                        <span className="experience-location">
                          {item.location}
                        </span>
                      )}
                    </div>
                    <ul className="experience-detail">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    <span className="experience-date">{item.dates}</span>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="contact-section"
            id="contact"
            aria-labelledby="contact-title"
          >
            <div className="container section-grid">
              <SectionIndex number="05" label="Contact" />
              <div className="section-content">
                <p className="contact-intro">Have a project in mind?</p>
                <h2 id="contact-title">
                  Let&apos;s build
                  <br />
                  something useful<span className="accent">.</span>
                </h2>
                <div className="contact-bottom">
                  <p>
                    Products, open source, or an interesting engineering
                    problem.
                    <br />
                    I&apos;d like to hear what you&apos;re working on.
                  </p>
                  <a
                    className="contact-email"
                    href="mailto:timihack.it@gmail.com"
                  >
                    timihack.it@gmail.com <ArrowUpRight size={27} />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer container">
          <div className="footer-top">
            <a href="#top" aria-label="TIMIHACK home">
              <BrandMark />
            </a>
            <div className="footer-links">
              <a
                href="https://github.com/timihack"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} />
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href="https://www.linkedin.com/in/timihack"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={16} />
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href="mailto:timihack.it@gmail.com">
                <Mail size={16} />
                Email
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} TIMIHACK</span>
            <a href="#top">
              Back to top <ArrowUp size={15} />
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
