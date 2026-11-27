import { certificates, experience, languages } from '../data/portfolio.js'
import './Background.css'

const engineeringFocus = [
  ['Interfaces', 'React, Vite, Tailwind CSS, i18n'],
  ['APIs & data', 'FastAPI, Node.js, PostgreSQL, Supabase'],
  ['Applied AI', 'YOLOv8, ONNX, XGBoost, Hugging Face, Gemini'],
  ['Orchestration', 'Apache Airflow, AI agents, LLM workflows'],
]

const languageLabels = {
  English: { name: 'English', lang: 'en' },
  French: { name: 'Français', lang: 'fr' },
  Arabic: { name: 'العربية', lang: 'ar' },
  Tamazight: { name: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', lang: 'zgh' },
}

const credentialsByIssuer = new Map()
for (const certificate of certificates) {
  const group = credentialsByIssuer.get(certificate.issuer) ?? []
  group.push(certificate)
  credentialsByIssuer.set(certificate.issuer, group)
}

export function Experience() {
  return (
    <section id="experience" className="career-band" aria-labelledby="experience-title">
      <div className="wrap career-spread">
        <h2 className="background-title" id="experience-title">Experience</h2>
        <div className="career-entries">
          {experience.map(({ title, area, description, link, linkLabel }) => (
            <article key={title} className="career-entry">
              <h3>{title}</h3>
              <p className="career-role">{area}</p>
              <p className="career-description">{description}</p>
              <a href={link}>{linkLabel}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Credentials() {
  return (
    <section className="profile-credentials" aria-labelledby="credentials-title">
      <h3 id="credentials-title">Training &amp; credentials</h3>
      <div className="credential-groups">
        {Array.from(credentialsByIssuer, ([issuer, credentials]) => (
          <details className="credential-group" key={issuer}>
            <summary>
              <span>{issuer}</span>
              <span className="credential-count">{credentials.length} {credentials.length === 1 ? 'credential' : 'credentials'}</span>
            </summary>
            <ul>
              {credentials.map(({ id, title, date, image }) => (
                <li key={id}>
                  {image
                    ? <a href={`${import.meta.env.BASE_URL}${image.replace(/^\.\//, '')}`}>{title}</a>
                    : <span>{title}</span>}
                  <span className="credential-date">{date}</span>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="profile-paper" aria-labelledby="about-title">
      <div className="wrap">
        <h2 id="about-title" className="background-title">About me</h2>
        <div className="profile-spread">
          <div className="profile-story">
            <p className="profile-intro">I’m an AI engineer and full-stack developer based in Agadir.</p>
            <p>I trained in AI development at Simplon Maghreb. At BoviClouds, I work on identifying individual cattle from a phone photo of their muzzle. With AtlasFloodAI, I paired a flood-risk model with an interactive map so people can explore its predictions.</p>
            <p>I also build web apps from the database to the interface. Aoxi Rentals helps rental agencies track vehicles and reservations. Wassit 3amal connects workers and employers in Souss-Massa across four languages.</p>
            <div className="profile-languages">
              <h3>Languages</h3>
              <dl>
                {languages.map(({ name, level }) => (
                  <div key={name}>
                    <dt><span lang={languageLabels[name]?.lang} dir="auto">{languageLabels[name]?.name ?? name}</span></dt>
                    <dd>{name} · {level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="profile-focus">
            <h3>Engineering focus</h3>
            <dl>
              {engineeringFocus.map(([area, tools]) => (
                <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>
              ))}
            </dl>
          </div>
        </div>
        <Credentials />
      </div>
    </section>
  )
}
