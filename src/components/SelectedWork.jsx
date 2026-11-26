import { useState } from 'react'
import { projects } from '../data/portfolio'
import boviscanField from '../assets/boviscan-field.webp'
import atlasContours from '../assets/atlas-contours.webp'
import './Work.css'

const featuredIds = [6, 7, 2]

const summaries = {
  6: {
    type: 'Computer vision',
    dates: 'Feb 2026–present',
    summary: 'I built a system that identifies cattle from phone photos of their muzzles and managed a dataset of more than 1,470 images for the recognition project.',
    result: 'The scanner compares a muzzle pattern against enrolled cattle and returns a candidate match.',
  },
  7: {
    type: 'Predictive machine learning',
    dates: 'Jan–Apr 2026',
    summary: 'I developed an XGBoost model for flood-risk prediction and built a responsive dashboard to explore its estimates through maps and charts.',
    result: 'The dashboard makes model predictions explorable through a map and charts.',
  },
  2: {
    type: 'Natural language processing',
    summary: 'I connected Hugging Face and Gemini in a FastAPI service that classifies an article by topic, then adds context to the result.',
    result: 'Caches repeated analyses and uses Gemini as a fallback if classification fails.',
  },
  8: {
    type: 'Rental operations',
    result: 'Teams can check availability, manage bookings, and track departures and returns in the same workspace.',
  },
  1: {
    type: 'Multilingual platform',
    summary: 'Connects Moroccan workers with jobs in four languages, including Tamazight and right-to-left Arabic.',
    result: 'Includes a role-based admin dashboard and a payment proof workflow.',
    hideSource: true,
  },
  0: {
    type: 'Full-stack learning tool',
    summary: 'Helps medical laboratory students practice quizzes, track progress, and revisit saved questions.',
    image: 'lms.png',
    result: 'Saves quiz progress locally and rolls back favorite changes when the server request fails.',
  },
  3: {
    type: 'Developer tool',
    summary: 'Streams plain-language explanations of Python code using Gemini.',
    image: 'codeex.png',
    result: 'Shows a retry timer when rate limited and offers cached examples when the service is unavailable.',
  },
  5: {
    type: 'Dashboard prototype',
    summary: 'Visualizes fuel station inventory and flags stock discrepancies using demo data.',
    image: 'petro.png',
    result: 'Includes a cached-data indicator and a tabular fallback for charts.',
  },
}

function ProjectArt({ id }) {
  if (id === 2) {
    return (
      <div className="work-art language-art">
        <div className="language-sheet">
          <span className="language-label">Example input</span>
          <p>A river rose after three days of heavy rainfall.</p>
          <div className="language-result"><span className="language-label">Example topic</span><strong>Environment</strong></div>
        </div>
      </div>
    )
  }

  return (
    <div className={`work-art ${id === 6 ? 'cattle-art' : 'terrain-art'}`}>
      <img src={id === 6 ? boviscanField : atlasContours}
        alt={id === 6 ? 'Illustrative close-up of a cow showing its textured muzzle.' : 'Illustrative contour map surrounding a river.'}
        loading="lazy" decoding="async" />
    </div>
  )
}

function EngineeringDetails({ project, presentation }) {
  return (
    <details className="work-details">
      <summary>Engineering details</summary>
      <div className="work-detail-body">
        <div><h4>Problem</h4><p>{project.problem}</p></div>
        <div><h4>Architecture</h4><p>{project.architecture.overview}</p></div>
        <div>
          <h4>Key decisions</h4>
          <ul>{project.technicalDecisions.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div><h4>What it delivers</h4><p>{presentation.result}</p></div>
        {presentation.image && <img className="work-product-shot" src={`${import.meta.env.BASE_URL}projects/${presentation.image}`} alt={`${project.title} interface`} loading="lazy" />}
      </div>
    </details>
  )
}

function ProjectEntry({ project, layout }) {
  const presentation = summaries[project.id]
  const demo = project.demo && project.demo !== '#' && project.demo
  const source = !presentation.hideSource && project.github
  return (
    <article className={`work-entry work-entry--${layout}`}>
      {layout !== 'archive' && <ProjectArt id={project.id} />}
      <div className="work-entry-text">
        <div className="work-meta">
          <span>{presentation.type}</span>
          {presentation.dates && <span>{presentation.dates}</span>}
        </div>
        <h3>{project.title}</h3>
        <p className="work-description">{presentation.summary || project.desc}</p>
        <ul className="work-stack" aria-label="Technologies">
          {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <EngineeringDetails project={project} presentation={presentation} />
        {(demo || source) && (
          <div className="work-links">
            {demo && <a href={demo} aria-label={`${project.title} live demo`}>Live demo</a>}
            {source && <a href={source} aria-label={`${project.title} source code`}>Source code</a>}
          </div>
        )}
      </div>
    </article>
  )
}

export default function SelectedWork() {
  const [expanded, setExpanded] = useState(false)
  const [lead, ...features] = featuredIds.map((id) => projects.find((project) => project.id === id))
  const archive = projects.filter(({ id }) => !featuredIds.includes(id))
  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title">Selected work</h2>
        <ProjectEntry project={lead} layout="lead" />
        <div className="work-pair">
          {features.map((project) => <ProjectEntry key={project.id} project={project} layout="feature" />)}
        </div>
        <div className="work-archive">
          <button type="button" aria-expanded={expanded} aria-controls="more-projects" onClick={() => setExpanded(!expanded)}>
            <span>{expanded ? 'Hide more projects' : 'Show more projects'}</span>
            <span aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>
          <div id="more-projects" hidden={!expanded}>
            {archive.map((project) => <ProjectEntry key={project.id} project={project} layout="archive" />)}
          </div>
        </div>
      </div>
    </section>
  )
}
