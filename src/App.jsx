import { useState } from 'react'
import { projects, certificates, experience, languages, personalInfo } from './data/portfolio.js'
import HeroScene from './components/HeroScene.jsx'

const assets = import.meta.env.BASE_URL
const github = `https://github.com/${personalInfo.github}`
const featuredProjectIds = [6, 7, 2]
const projectPresentations = {
  6: { type: 'Computer vision · Feb 2026–present', visual: ['Capture', 'Embed', 'Match'], result: 'The scanner compares a captured muzzle pattern against enrolled cattle to surface a candidate match.' },
  7: { type: 'Predictive ML · Jan–Apr 2026', visual: ['Flood risk', 'XGBoost', 'Map'], result: 'The dashboard makes model predictions explorable through a map and charts.' },
  8: { type: 'Rental operations', visual: ['Availability', 'Fleet', 'Bookings'], result: 'Teams can check availability, manage bookings, and track departures and returns in the same workspace.' },
  2: { type: 'Applied AI', summary: 'Classifies articles by topic and enriches the results with context from a second model.', visual: ['Article', 'Classify', 'Enrich'], result: 'Caches repeated analyses and uses Gemini as a fallback if classification fails.' },
  1: { sourceAvailable: false, type: 'Multilingual platform', summary: 'Connects Moroccan workers with jobs in four languages, including Tamazight and right-to-left Arabic.', visual: ['EN', 'FR', 'العربية', 'ⵜⴰⵎⴰⵣⵉⵖⵜ'], result: 'Includes a role-based admin dashboard and a payment proof workflow.' },
  0: { type: 'Full-stack learning tool', summary: 'Helps medical laboratory students practice quizzes, track progress, and revisit saved questions.', image: 'lms.png', result: 'Saves quiz progress locally and rolls back favorite changes when the server request fails.' },
  3: { type: 'Developer tool', summary: 'Streams plain-language explanations of Python code using Gemini.', image: 'codeex.png', result: 'Shows a retry timer when rate limited and offers cached examples when the service is unavailable.' },
  5: { type: 'Dashboard prototype', summary: 'Visualizes fuel station inventory and flags stock discrepancies using demo data.', image: 'petro.png', result: 'Includes a cached-data indicator and a tabular fallback for charts.' },
}

function ProjectCard({ project }) {
  const { type, summary = project.desc, image, visual, result, sourceAvailable = Boolean(project.github) } = projectPresentations[project.id]
  const demoAvailable = project.demo && project.demo !== '#'
  return (
    <article className={`project project-${project.id}`}>
      <div className="project-art" aria-hidden="true">
        {image ? <img src={`${assets}projects/${image}`} alt="" loading="lazy" /> : (
          <div className="diagram">{visual.map((label) => <span key={label} dir="auto">{label}</span>)}</div>
        )}
      </div>
      <div className="project-body">
        <p className="eyebrow">{type}</p>
        <h3>{project.title}</h3>
        <p>{summary}</p>
        <ul className="tags" aria-label="Technologies">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <details>
          <summary>Engineering details</summary>
          <div className="project-details">
            <h4>Problem</h4><p>{project.problem}</p>
            <h4>Architecture</h4><p>{project.architecture.overview}</p>
            <h4>Key decisions</h4>
            <ul>{project.technicalDecisions.map((decision) => <li key={decision}>{decision}</li>)}</ul>
            <h4>What it delivers</h4><p>{result}</p>
          </div>
        </details>
        {(sourceAvailable || demoAvailable) && (
          <div className="project-links">
            {sourceAvailable && <a href={project.github} aria-label={`${project.title} source code`}>Source code</a>}
            {demoAvailable && <a href={project.demo} aria-label={`${project.title} live demo`}>Live demo</a>}
          </div>
        )}
      </div>
    </article>
  )
}

export default function App() {
  const [showArchive, setShowArchive] = useState(false)
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a className="brand" href="#top" aria-label="Said Elamri, home"><span>SE</span> <span className="brand-name">Said Elamri</span></a>
        <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <a className="header-github" href={github}>GitHub</a>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-role">AI engineer <span aria-hidden="true">/</span> Morocco</p>
            <h1 id="hero-title">Said<br />Elamri<span>.</span></h1>
            <p className="intro">I build computer vision and machine learning systems, along with the web applications people use to work with them.</p>
            <div className="actions"><a className="button primary" href="#work">View projects</a><a className="button" href="#contact">Get in touch</a></div>
          </div>
          <HeroScene />
        </section>
        <section className="wrap section" id="work" aria-labelledby="work-title">
          <div className="section-heading"><h2 id="work-title">Selected work</h2><p>Computer vision for livestock, flood-risk prediction, and AI-powered text analysis.</p></div>
          <div className="project-grid">{featuredProjectIds.map((id) => <ProjectCard key={id} project={projects.find((project) => project.id === id)} />)}</div>
          <button className="button archive-button" type="button" aria-expanded={showArchive} aria-controls="more-projects" onClick={() => setShowArchive((visible) => !visible)}>{showArchive ? 'Hide more projects' : 'Show more projects'}</button>
          <div className="project-grid archive-grid" id="more-projects" hidden={!showArchive}>{projects.filter((project) => !featuredProjectIds.includes(project.id)).map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </section>
        <section className="wrap section" id="experience" aria-labelledby="experience-title">
          <div className="section-heading"><h2 id="experience-title">Experience</h2></div>
          <div className="experience-list">
            {experience.map(({ title, area, description, link, linkLabel }) => (
              <article className="experience-entry" key={title}>
                <div>
                  <h3>{title}</h3>
                  <p className="eyebrow">{area}</p>
                </div>
                <div>
                  <p>{description}</p>
                  <a href={link}>{linkLabel}</a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap section about" id="about" aria-labelledby="about-title">
          <div><h2 id="about-title">About me</h2><p>I’m an AI engineer at BoviClouds, based in Morocco. My work spans React interfaces, Python and Node.js APIs, and the systems that connect them. Working on products for Moroccan users has made localization a practical part of my work, from right-to-left Arabic layouts to registration flows that are easy to complete on a phone.</p><p><strong>Languages</strong><br />{languages.map(({ name }) => name).join(' · ')}</p></div>
          <div className="about-details">
            <h3>Engineering focus</h3>
            <dl><div><dt>Interfaces</dt><dd>React, Vite, Tailwind CSS, i18n</dd></div><div><dt>APIs &amp; data</dt><dd>FastAPI, Node.js, PostgreSQL, Supabase</dd></div><div><dt>Applied AI</dt><dd>YOLOv8, ONNX, XGBoost, Hugging Face, Gemini</dd></div><div><dt>Orchestration</dt><dd>Apache Airflow, AI agents, LLM workflows</dd></div></dl>
            <h3>Training &amp; credentials</h3>
            <ul className="credentials">
              {certificates.map(({ id, title, date, issuer, image }) => (
                <li key={id}>
                  <div>
                    {image ? <a href={`${assets}${image.replace(/^\.\//, '')}`}>{title}</a> : title}
                    <small>{issuer}</small>
                  </div>
                  <span>{date}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="wrap section contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Let’s talk.</h2><p>Have a project or role in mind? Send me an email.</p>
          <a className="contact-email" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
          <div className="project-links"><a href={github}>GitHub</a><a href={`https://www.linkedin.com/in/${personalInfo.linkedin}/`}>LinkedIn</a></div>
        </section>
      </main>
      <footer className="wrap footer"><span>Said Elamri</span><a href="#top">Back to top</a></footer>
    </>
  )
}
