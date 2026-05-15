import { site } from './siteContent'
import './App.css'

const navIds = [
  { id: 'home', label: 'Intro' },
  { id: 'overview', label: 'Start here' },
  { id: 'about', label: 'Story' },
  { id: 'strengths', label: 'Fit' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

function skimLinkAttrs(navigate) {
  switch (navigate) {
    case 'resume':
      return {
        href: site.resumePath,
        download: site.resumeDownloadName,
        target: undefined,
        rel: undefined,
      }
    case 'linkedin':
      return { href: site.links.linkedin, target: '_blank', rel: 'noreferrer' }
    case 'github':
      return { href: site.links.github, target: '_blank', rel: 'noreferrer' }
    default:
      return { href: navigate, target: undefined, rel: undefined }
  }
}

function App() {
  return (
    <div className="portfolio">
      <div className="portfolio__ambient" aria-hidden="true">
        <span className="portfolio__orb portfolio__orb--a" />
        <span className="portfolio__orb portfolio__orb--b" />
        <span className="portfolio__orb portfolio__orb--c" />
      </div>
      <div className="portfolio__grid-bg" aria-hidden="true" />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <div className="site-header__brand-row">
            <a className="brand" href="#home">
              <span className="brand__name">{site.name}</span>
              <span className="brand__muted"> · profile</span>
            </a>
            <span className="site-header__badge">For hiring teams</span>
          </div>
          <nav className="site-nav" aria-label="Primary">
            <ul>
              {navIds.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="home" className="section section--hero" aria-labelledby="hero-heading">
          <p className="recruiter-banner" role="status">
            <span className="recruiter-banner__dot" aria-hidden="true" />
            {site.recruiterBanner}
          </p>

          <div className="hero-layout">
            <div className="hero-main">
              <p className="eyebrow">Hello — quick context for your screen</p>
              <h1 id="hero-heading">{site.name}</h1>
              <p className="hero-role">{site.title}</p>
              <p className="hero-hiring-line">{site.hiringLine}</p>
              <p className="hero-tagline prose">{site.tagline}</p>
              <div className="hero-actions">
                <a className="btn btn--primary" href={site.resumePath} download={site.resumeDownloadName}>
                  Download resume
                </a>
                <a className="btn btn--ghost" href={site.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn profile
                </a>
                <a className="btn btn--ghost" href="#about">
                  Read the story
                </a>
              </div>
            </div>

            <aside className="hero-aside" aria-labelledby="glance-title">
              <p id="glance-title" className="hero-aside__title">
                At a glance
              </p>
              <p className="hero-aside__hint">Built for a 20-second skim — then scroll for depth.</p>
              <ul className="glance-list" role="list">
                {site.glance.map((row) => (
                  <li key={row.label}>
                    <span className="glance-list__label">{row.label}</span>
                    <span className="glance-list__value">{row.value}</span>
                  </li>
                ))}
              </ul>
              <a className="hero-aside__mini" href={`mailto:${site.links.email}`}>
                Email {site.name}
              </a>
            </aside>
          </div>
        </section>

        <section id="overview" className="section section--skim" aria-labelledby="skim-heading">
          <div className="section-head">
            <span className="section-kicker">01</span>
            <h2 id="skim-heading">How to read this page</h2>
          </div>
          <p className="section__intro prose">
            Three doors in: credentials, evidence, and social proof. Pick what your process needs first.
          </p>
          <ul className="skim-grid" role="list">
            {site.skimCards.map((card) => {
              const attrs = skimLinkAttrs(card.navigate)
              return (
                <li key={card.title}>
                  <article className="skim-card">
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                    <a className="skim-card__link" {...attrs}>
                      {card.linkLabel}
                      <span aria-hidden="true" className="skim-card__arrow">
                        →
                      </span>
                    </a>
                  </article>
                </li>
              )
            })}
          </ul>
        </section>

        <section id="about" className="section section--prose" aria-labelledby="about-heading">
          <div className="section-head">
            <span className="section-kicker">02</span>
            <h2 id="about-heading">The longer read</h2>
          </div>
          <div className="prose-stack">
            {site.aboutParagraphs.map((para, i) => (
              <p key={i} className="prose">
                {para}
              </p>
            ))}
          </div>
          <figure className="pull-quote">
            <blockquote cite="#about">{site.philosophy}</blockquote>
            <figcaption>How I think about fit</figcaption>
          </figure>
        </section>

        <section id="strengths" className="section" aria-labelledby="strengths-heading">
          <div className="section-head">
            <span className="section-kicker">03</span>
            <h2 id="strengths-heading">Why teams bring me in</h2>
          </div>
          <p className="section__intro prose">
            If you are evaluating for senior IC work, these are the outcomes I am usually hired for.
          </p>
          <ul className="value-grid" role="list">
            {site.valueProps.map((item, i) => (
              <li key={item.title}>
                <article className="value-card">
                  <span className="value-card__index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-heading">
          <div className="section-head">
            <span className="section-kicker">04</span>
            <h2 id="skills-heading">Skills — grouped for your req</h2>
          </div>
          <p className="section__intro prose">
            Mapped the way recruiters often scan reqs: backend, platform, and UI.
          </p>
          <div className="skill-groups">
            {site.skillGroups.map((group) => (
              <div key={group.title} className="skill-group">
                <h3 className="skill-group__title">{group.title}</h3>
                <ul className="skill-pills" role="list">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-heading">
          <div className="section-head">
            <span className="section-kicker">05</span>
            <h2 id="projects-heading">Projects — impact in plain language</h2>
          </div>
          <p className="section__intro prose">
            Each card is written so you can ask: “Have we solved something like this?” in your interview loop.
          </p>
          <ul className="project-grid" role="list">
            {site.projects.map((project) => (
              <li key={project.name}>
                <article className="project-card">
                  <h3>{project.name}</h3>
                  <p className="project-card__summary">{project.summary}</p>
                  <p className="project-card__outcome">
                    <span className="project-card__outcome-label">Outcome</span>
                    {project.outcome}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section id="resume" className="section section--resume" aria-labelledby="resume-heading">
          <div className="section-head">
            <span className="section-kicker">06</span>
            <h2 id="resume-heading">Resume</h2>
          </div>
          <p className="section__intro prose">{site.resumeTeaser}</p>
          <p className="section__hint prose">
            Swap the file in <code>public/</code> or update <code>resumePath</code> in{' '}
            <code>src/siteContent.js</code> when you refresh your CV.
          </p>
          <a
            className="btn btn--primary"
            href={site.resumePath}
            download={site.resumeDownloadName}
          >
            Download PDF
          </a>
        </section>

        <section id="contact" className="section" aria-labelledby="contact-heading">
          <div className="section-head">
            <span className="section-kicker">07</span>
            <h2 id="contact-heading">Contact</h2>
          </div>
          <p className="section__intro prose">{site.contactIntro}</p>
          <ul className="contact-list" role="list">
            <li>
              <span className="contact-label">Email</span>
              <a href={`mailto:${site.links.email}`}>{site.links.email}</a>
            </li>
            <li>
              <span className="contact-label">LinkedIn</span>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer">
                Profile
              </a>
            </li>
            <li>
              <span className="contact-label">GitHub</span>
              <a href={site.links.github} target="_blank" rel="noreferrer">
                Repositories
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {site.name}. Crafted as a hiring-team friendly portfolio (React +
          Vite).
        </p>
      </footer>
    </div>
  )
}

export default App
