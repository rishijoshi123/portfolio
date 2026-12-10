import { useEffect, useState } from 'react';
import projects from './data/projects.json';
import { profile, about, skills, certifications, education } from './data/profile.js';
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  FileIcon,
  ExternalIcon,
  SunIcon,
  MoonIcon,
} from './Icons.jsx';

const NAV = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['certifications', 'Certifications'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b0f17' : '#ffffff');
  }, [theme]);
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable */
    }
    setTheme(next);
  };
  return [theme, toggle];
}

function Header() {
  const [theme, toggle] = useTheme();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Rishi Joshi, back to top">
          RJ<span className="brand-dot">.</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav-list">
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="icon-btn"
          onClick={toggle}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <p className="eyebrow">Hi, I’m</p>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="pitch">{profile.pitch}</p>
        <div className="actions">
          <a className="btn btn-primary" href={profile.resume} target="_blank" rel="noopener">
            <FileIcon /> Resume
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon /> GitHub
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon /> LinkedIn
          </a>
          <a className="btn" href={`mailto:${profile.email}`}>
            <MailIcon /> Email
          </a>
        </div>
      </div>
    </section>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function ProjectCard({ p }) {
  return (
    <article className="card project">
      <div className="card-body">
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <ul className="tags" aria-label="Tech used">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div className="card-links">
        {p.live ? (
          <a href={p.live} target="_blank" rel="noopener noreferrer">
            Live demo <ExternalIcon />
          </a>
        ) : (
          <span className="muted">Live demo coming soon</span>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noopener noreferrer">
            Code <GitHubIcon />
          </a>
        )}
      </div>
    </article>
  );
}

function CertCard({ c }) {
  return (
    <article className="card cert">
      <a
        className="cert-thumb"
        href={c.pdf}
        target="_blank"
        rel="noopener"
        aria-label={`Open certificate (PDF): ${c.title}`}
      >
        <img src={c.image} alt="" width={c.width} height={c.height} loading="lazy" decoding="async" />
      </a>
      <div className="card-body">
        <h3>{c.title}</h3>
        <p className="issuer">{c.issuer}</p>
        <p className="muted small">
          {c.date} · {c.detail}
        </p>
      </div>
      <div className="card-links">
        <a href={c.pdf} target="_blank" rel="noopener">
          View PDF <ExternalIcon />
        </a>
        {c.verify && (
          <a href={c.verify} target="_blank" rel="noopener noreferrer">
            Verify <ExternalIcon />
          </a>
        )}
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />

        <Section id="about" title="About">
          <div className="prose">
            {about.map((para) => (
              <p key={para.slice(0, 20)}>{para}</p>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills-grid">
            {skills.map((s) => (
              <div key={s.group} className="skill-group">
                <h3>{s.group}</h3>
                <ul className="tags">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid">
            {projects.map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </div>
        </Section>

        <Section id="certifications" title="Certifications">
          <div className="grid">
            {certifications.map((c) => (
              <CertCard key={c.pdf} c={c} />
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.title}>
                <div className="tl-head">
                  <h3>{e.title}</h3>
                  {e.period && <span className="muted small">{e.period}</span>}
                </div>
                <p>{e.place}</p>
                <p className="muted small">{e.note}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title="Contact">
          <div className="contact">
            <p>
              I’m looking for a Semester-8 internship (Jan–May 2027) in web development, backend or AI.
              The quickest way to reach me is email.
            </p>
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <MailIcon /> {profile.email}
            </a>
            <div className="actions">
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon /> LinkedIn
              </a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> GitHub
              </a>
            </div>
          </div>
        </Section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <p className="muted small">
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
        </div>
      </footer>
    </>
  );
}
