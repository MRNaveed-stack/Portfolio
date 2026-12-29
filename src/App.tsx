import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ShieldCheck,
  Cloud,
  Code2,
  Database,
  Activity,
  Terminal,
  ExternalLink,
  ChevronRight,
  LockKeyhole,
  FileText,
  Copy,
  Check,
  Sun,
  Moon,
} from "lucide-react";
import { projects, skills, credentials } from "./portfolio";
import type { Project, Category } from "./portfolio";
const github = "https://github.com/MRNaveed-stack";
const linkedin = "https://www.linkedin.com/in/muhammad-naveed-qasim-330345323/";
const email = "naveedkhosa2006@gmail.com";
const nav = [
  ["Work", "projects"],
  ["Stack", "skills"],
  ["About", "about"],
  ["Contact", "contact"],
];
const filters: ("All" | Category)[] = [
  "All",
  "Backend",
  "DevOps",
  "Security",
  "Full-stack",
  "AI",
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    el.classList.add("reveal-ready");
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className + " reveal"}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

const disciplines = [
  {
    name: "Backend",
    icon: Code2,
    tech: "GO · REST · gRPC",
    desc: "Design APIs and distributed services with performance, clarity and reliability in mind.",
  },
  {
    name: "Cloud / DevOps",
    icon: Cloud,
    tech: "AWS · DOCKER · TERRAFORM",
    desc: "Ship software with repeatable infrastructure, containers and CI/CD.",
  },
  {
    name: "Blue team",
    icon: ShieldCheck,
    tech: "IDS/IPS · LINUX · MONITORING",
    desc: "Build defensive tooling, investigate alerts and improve system visibility.",
  },
  {
    name: "Full-stack",
    icon: Database,
    tech: "REACT · TYPESCRIPT · SQL",
    desc: "Connect intuitive interfaces to secure APIs and durable data.",
  },
];
function SystemMap() {
  const [selected, setSelected] = useState(0);
  const current = disciplines[selected];
  const positions = [
    [250, 72],
    [430, 242],
    [250, 412],
    [70, 242],
  ];
  return (
    <div className="system-panel">
      <div className="panel-head">
        <span>
          <span className="signal-dot" /> SYSTEM_MAP / INTERACTIVE
        </span>
        <span>01 — 04</span>
      </div>
      <div className="map-stage">
        <svg viewBox="0 0 500 484" className="map-svg" aria-hidden="true">
          <defs>
            <radialGradient id="mapGlow">
              <stop stopColor="#c1ff6b" stopOpacity=".12" />
              <stop offset="1" stopColor="#c1ff6b" stopOpacity="0" />
            </radialGradient>
            <pattern
              id="mapGrid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M24 0H0V24"
                fill="none"
                stroke="#a9b8af"
                strokeOpacity=".08"
              />
            </pattern>
          </defs>
          <rect width="500" height="484" fill="url(#mapGrid)" />
          <circle cx="250" cy="242" r="205" fill="url(#mapGlow)" />
          {[78, 119, 161, 205].map((r, i) => (
            <circle
              key={r}
              cx="250"
              cy="242"
              r={r}
              className={i === 3 ? "orbit outer-orbit" : "orbit"}
            />
          ))}
          <path
            d="M250 15V469M23 242H477M89 81L411 403M411 81L89 403"
            className="map-axis"
          />
          <g className="orbit-spin">
            <circle className="orbit-particle" cx="250" cy="81" r="3" />
            <circle className="orbit-particle dim" cx="250" cy="403" r="2" />
            <circle className="orbit-particle" cx="411" cy="242" r="2" />
          </g>
          {positions.map(([x, y], i) => (
            <g key={i}>
              <path
                d={`M250 242 L${x} ${y}`}
                className={selected === i ? "map-link active" : "map-link"}
              />
              <circle
                cx={x}
                cy={y}
                r="35"
                className={selected === i ? "node-ring active" : "node-ring"}
              />
            </g>
          ))}
          <path
            d="M250 184 301 213 301 271 250 300 199 271 199 213Z"
            className="hex-outline"
          />
          <path
            d="M250 184 250 242 301 213M250 242 199 213M250 242V300"
            className="hex-lines"
          />
          <circle cx="250" cy="242" r="5" fill="#c1ff6b" />
        </svg>
        <div className="map-core">
          <span>NQ</span>
          <small>ENGINEER</small>
        </div>
        {disciplines.map((d, i) => (
          <button
            key={d.name}
            type="button"
            className={`map-node n${i} ${selected === i ? "selected" : ""}`}
            aria-pressed={selected === i}
            aria-label={d.name}
            onClick={() => setSelected(i)}
          >
            <d.icon size={23} />
            <span>{d.name}</span>
          </button>
        ))}
      </div>
      <div className="map-readout" aria-live="polite">
        <div>
          <span className="micro">
            0{selected + 1} / {current.tech}
          </span>
          <strong>{current.name}</strong>
          <p>{current.desc}</p>
        </div>
        <span className="map-index">0{selected + 1}</span>
      </div>
    </div>
  );
}

function ProjectVisual({ p }: { p: Project }) {
  return (
    <div className={`project-art ${p.color}`} aria-hidden="true">
      <div className="art-top">
        <span>
          <span className="art-dot" />{" "}
          {p.visual === "shield"
            ? "SECURITY / SIGNAL"
            : p.visual === "pipeline"
              ? "CLOUD / DELIVERY"
              : p.visual === "pulse"
                ? "EVENT / CORRELATION"
                : p.visual === "data"
                  ? "TELEMETRY / STREAM"
                  : "SYSTEM / ARCHITECTURE"}
        </span>
        <span>ILLUSTRATION</span>
      </div>
      {p.visual === "pipeline" ? (
        <div className="pipeline-art">
          {[Code2, Terminal, Cloud, Database].map((Icon, i) => (
            <div className="pipe-step" key={i}>
              <div className="pipe-icon">
                <Icon size={25} />
              </div>
              <small>{["SOURCE", "BUILD", "DEPLOY", "DATA"][i]}</small>
              {i < 3 && (
                <span className="pipe-track">
                  <i />
                </span>
              )}
            </div>
          ))}
        </div>
      ) : p.visual === "shield" ? (
        <div className="shield-art">
          <div className="radar">
            <div className="radar-sweep" />
            <span className="radar-point rp1" />
            <span className="radar-point rp2" />
            <span className="radar-point rp3" />
            <ShieldCheck size={42} />
          </div>
          <div className="signal-lines">
            <span>
              DETECT <i />
            </span>
            <span>
              INVESTIGATE <i />
            </span>
            <span>
              RESPOND <i />
            </span>
          </div>
        </div>
      ) : p.visual === "pulse" || p.visual === "data" ? (
        <div className="chart-art">
          <div className="chart-label">
            {p.visual === "pulse" ? "EVENT FLOW" : "SYSTEM TELEMETRY"}
            <span>●</span>
          </div>
          <svg viewBox="0 0 360 90" preserveAspectRatio="none">
            <path className="chart-grid" d="M0 20H360M0 45H360M0 70H360" />
            <path
              className="chart-curve faded"
              d="M0 63L25 59 44 72 69 39 92 58 120 43 146 67 173 22 195 42 220 29 243 58 271 20 294 45 317 12 341 33 360 18"
            />
            <path
              className="chart-curve"
              d="M0 73L20 71 45 58 69 70 92 49 120 55 147 32 173 56 195 28 220 39 243 13 271 46 294 27 317 35 341 13 360 25"
            />
          </svg>
          <div className="chart-bars">
            {Array.from({ length: 22 }, (_, i) => (
              <i
                key={i}
                style={{
                  height: `${18 + ((i * 23) % 61)}%`,
                  animationDelay: `${i * -0.17}s`,
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid-art">
          {Array.from({ length: 15 }, (_, i) => (
            <div key={i} className={i % 4 === 0 ? "lit" : ""}>
              <span />
            </div>
          ))}
        </div>
      )}
      <div className="art-footer">
        <span>ARCHITECTURE / CONCEPT</span>
        <span>{p.status.toUpperCase()}</span>
      </div>
    </div>
  );
}
function ProjectCard({
  p,
  index,
  onOpen,
}: {
  p: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <article className="project-card">
      <ProjectVisual p={p} />
      <div className="project-body">
        <div className="project-meta">
          <span>
            {String(index + 1).padStart(2, "0")} / {p.label}
          </span>
          <span className="project-status">{p.status}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <div className="tags">
          {p.tags.slice(0, 5).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-actions">
          <button className="text-button" onClick={onOpen}>
            View project <ArrowUpRight size={17} />
          </button>
          {p.private ? (
            <span className="private-label">
              <LockKeyhole size={13} /> Private code
            </span>
          ) : (
            <a
              href={p.github || p.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${p.title} ${p.github ? "GitHub repository" : "demo"}`}
            >
              {p.github ? <Github size={20} /> : <ExternalLink size={19} />}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el?.close();
      document.body.style.overflow = old;
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="dialog-inner">
        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close project"
        >
          <X />
        </button>
        <div className="micro">PROJECT / {project.label}</div>
        <h2>{project.title}</h2>
        <ProjectVisual p={project} />
        <p>{project.detail}</p>
        <div className="tags">
          {project.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {project.private ? (
          <p className="private-label">
            <LockKeyhole size={16} /> Private repository. Contact me to discuss
            the project.
          </p>
        ) : (
          <a
            className="button primary"
            href={project.github || project.demo}
            target="_blank"
            rel="noreferrer"
          >
            {project.github ? "View source code" : "Open live demo"}{" "}
            <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </dialog>
  );
}

function App() {
  const [active, setActive] = useState<"All" | Category>("All");
  const [expanded, setExpanded] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#f4f6ef" : "#10120f");
    try {
      localStorage.setItem("naveed-portfolio-theme", theme);
    } catch {
      // Storage may be disabled; the theme still works for this visit.
    }
  }, [theme]);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(active));
  const shown = active === "All" && !expanded ? filtered.slice(0, 4) : filtered;
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:" + email;
    }
  };
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="Naveed home">
            <span className="brand-mark">
              N<span>Q</span>
            </span>
            <span className="brand-name">
              naveed<span>.</span>
            </span>
          </a>
          <nav
            className={menu ? "nav-links open" : "nav-links"}
            aria-label="Main navigation"
          >
            {nav.map(([label, id]) => (
              <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <a className="nav-cta" href="#contact">
              Let's talk <ArrowUpRight size={16} />
            </a>
          </div>
          <button
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            className="mobile-toggle"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <div
          className="reading-progress"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>
      <main id="main">
        <section id="top" className="hero shell">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-kicker intro-1">
                <span className="availability">
                  <i /> OPEN TO REMOTE OPPORTUNITIES
                </span>
                <span>PK / UTC+05</span>
              </div>
              <div className="hero-name intro-2">
                MUHAMMAD NAVEED QASIM <span>↝</span>
              </div>
              <h1 className="intro-2">
                <span>Build.</span>
                <span>Ship.</span>
                <span className="accent">
                  Secure<span className="period">.</span>
                </span>
              </h1>
              <p className="hero-description intro-3">
                Backend-first full-stack engineer. I build reliable
                applications, automate cloud infrastructure, and explore
                defensive cybersecurity.
              </p>
              <div className="hero-buttons intro-4">
                <a className="button primary" href="#projects">
                  Explore my work <ArrowDown size={18} />
                </a>
                <a
                  className="button outline"
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={19} /> GitHub <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="hero-visual intro-3">
              <SystemMap />
            </div>
          </div>
          <div className="hero-bottom">
            <span className="micro">01 / INTRODUCTION</span>
            <span className="scroll-cue">
              <span /> SCROLL TO EXPLORE
            </span>
            <span className="micro">BACKEND · CLOUD · BLUE TEAM</span>
          </div>
        </section>
        <div className="ticker" aria-label="Core technologies">
          <div className="ticker-track">
            {[0, 1].map((i) => (
              <div key={i} aria-hidden={i === 1}>
                {[
                  "GO",
                  "REACT",
                  "AWS",
                  "DOCKER",
                  "TERRAFORM",
                  "POSTGRESQL",
                  "LINUX",
                  "SNORT",
                  "GITHUB ACTIONS",
                ].map((t) => (
                  <span key={t}>
                    {t}
                    <i>✳</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <section id="projects" className="section shell">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span /> 02 / SELECTED WORK
                </div>
                <h2>
                  Systems in <em>action.</em>
                </h2>
              </div>
              <p>
                From infrastructure and defensive tooling to complete web
                applications. Explore the engineering behind each project.
              </p>
            </div>
          </Reveal>
          <div className="filters" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                className={active === f ? "filter selected" : "filter"}
                aria-pressed={active === f}
                onClick={() => {
                  setActive(f);
                  setExpanded(false);
                }}
              >
                {f}
              </button>
            ))}
            <span className="filter-count">
              {shown.length} / {filtered.length} PROJECTS
            </span>
          </div>
          <div className="projects-grid">
            {shown.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 80}>
                <ProjectCard
                  p={p}
                  index={projects.indexOf(p)}
                  onOpen={() => setProject(p)}
                />
              </Reveal>
            ))}
          </div>
          {active === "All" && (
            <div className="more-wrap">
              <button
                className="button outline"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded
                  ? "Show featured work"
                  : "Explore all " + projects.length + " projects"}{" "}
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </section>
        <section id="skills" className="section stack-section">
          <div className="shell">
            <Reveal>
              <div className="section-head">
                <div>
                  <div className="eyebrow">
                    <span /> 03 / ENGINEERING STACK
                  </div>
                  <h2>
                    Tools of the <em>trade.</em>
                  </h2>
                </div>
                <p>
                  Technologies I use across the application lifecycle, organized
                  around the problems they solve.
                </p>
              </div>
            </Reveal>
            <div className="stack-grid">
              {skills.map((s, i) => (
                <Reveal key={s.title} delay={(i % 3) * 75}>
                  <div className="stack-card">
                    <span className="stack-num">/{s.icon}</span>
                    <h3>{s.title}</h3>
                    <div className="tags">
                      {s.items.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="section shell">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  <span /> 04 / ABOUT ME
                </div>
                <h2>
                  Always <em>building.</em>
                </h2>
              </div>
            </div>
          </Reveal>
          <div className="about-grid">
            <Reveal>
              <div className="portrait">
                <img
                  src="/me.jfif"
                  alt="Muhammad Naveed Qasim"
                  width="400"
                  height="400"
                  loading="lazy"
                />
                <div className="portrait-overlay" />
                <div className="portrait-caption">
                  <span>MUHAMMAD NAVEED QASIM</span>
                  <span>ENGINEER / PAKISTAN</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="about-copy">
                <h3>
                  I'm Naveed, a computer science student with a backend-first
                  approach to engineering.
                </h3>
                <p>
                  I enjoy making the invisible parts of software work well:
                  secure APIs, observability, databases and infrastructure. I'm
                  growing across full-stack development, DevOps, blue-team
                  cybersecurity and AI-enabled systems.
                </p>
                <div className="timeline">
                  <div>
                    <span>2025</span>
                    <div>
                      <strong>Backend Development Intern</strong>
                      <p>
                        Smart Fusion Company · API design and SQL performance
                      </p>
                    </div>
                  </div>
                  <div>
                    <span>2026</span>
                    <div>
                      <strong>Erasmus+ CATCH_VR Summer School</strong>
                      <p>GIK Institute · immersive technology and IoT</p>
                    </div>
                  </div>
                  <div>
                    <span>NOW</span>
                    <div>
                      <strong>Building and learning</strong>
                      <p>
                        COMSATS University Islamabad, Wah Campus · BS Computer
                        Science
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="credentials" id="certifications">
              <div className="credential-heading">
                <FileText size={20} />
                <h3>Credentials & learning</h3>
              </div>
              <div className="credential-grid">
                {credentials.map((c) => (
                  <a
                    key={c.title}
                    href={"/" + encodeURIComponent(c.file)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div>
                      <small>{c.issuer}</small>
                      <strong>{c.title}</strong>
                    </div>
                    <ArrowUpRight size={18} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
        <section id="contact" className="contact-section">
          <div className="shell">
            <Reveal>
              <div className="contact-inner">
                <div className="eyebrow">
                  <span /> 05 / CONTACT
                </div>
                <h2>
                  Let's build
                  <br />
                  <em>what's next.</em>
                </h2>
                <p>
                  Open to remote internships, part-time engineering and
                  collaborative opportunities in backend, full-stack, cloud and
                  defensive security.
                </p>
                <div className="contact-actions">
                  <a className="button primary" href={"mailto:" + email}>
                    <Mail size={19} /> Say hello <ArrowUpRight size={18} />
                  </a>
                  <button className="button outline" onClick={copyEmail}>
                    {copied ? <Check size={18} /> : <Copy size={18} />}{" "}
                    {copied ? "Copied!" : "Copy email"}
                  </button>
                </div>
                <div className="socials">
                  <a href={linkedin} target="_blank" rel="noreferrer">
                    <Linkedin size={19} /> LinkedIn <ArrowUpRight size={15} />
                  </a>
                  <a href={github} target="_blank" rel="noreferrer">
                    <Github size={19} /> GitHub <ArrowUpRight size={15} />
                  </a>
                  <a
                    href="https://wa.me/923297729363"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp <ArrowUpRight size={15} />
                  </a>
                </div>
                <div className="contact-decoration" aria-hidden="true">
                  <Activity size={230} />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <span>© {new Date().getFullYear()} Muhammad Naveed Qasim</span>
        <span>MADE WITH INTENT · REACT + TYPESCRIPT</span>
        <a href="#top">
          Back to top <ChevronRight size={15} />
        </a>
      </footer>
      {project && (
        <ProjectModal project={project} onClose={() => setProject(null)} />
      )}
    </>
  );
}
export default App;
