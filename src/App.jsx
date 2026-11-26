import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { personalInfo } from './data/portfolio.js'
import SelectedWork from './components/SelectedWork.jsx'
import { Experience, About } from './components/Background.jsx'

const sections = [
  { id: 'work', title: 'Work' },
  { id: 'experience', title: 'Experience' },
  { id: 'about', title: 'About' },
  { id: 'contact', title: 'Contact' },
]
const github = `https://github.com/${personalInfo.github}`
const linkedin = `https://www.linkedin.com/in/${personalInfo.linkedin}/`

function Header() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const elements = sections.map(({ id }) => document.getElementById(id))
    let frame = 0
    const update = () => {
      frame = 0
      const crossed = elements.filter((element) => element.getBoundingClientRect().top <= window.innerHeight * 0.32)
      const reachedEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(reachedEnd ? 'contact' : crossed.at(-1)?.id || '')
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className="masthead">
      <div className="masthead-inner wrap">
        <a className="signature" href="#top" aria-label="Said Elamri, home">
          <span className="signature-full">Said Elamri</span><span className="signature-short" aria-hidden="true">SE.</span>
        </a>
        <nav aria-label="Main navigation">
          {sections.map(({ id, title }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{title}</a>
          ))}
        </nav>
        <a className="masthead-social" href={github}><Github size={17} aria-hidden="true" />GitHub</a>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="cover" id="top" aria-labelledby="hero-title">
          <div className="cover-inner wrap">
            <div className="cover-meta">
              <p className="cover-role">Artificial intelligence engineer</p>
              <p className="cover-location"><MapPin size={15} aria-hidden="true" />Agadir, Morocco</p>
            </div>
            <h1 id="hero-title">Said <em>Elamri</em><span>.</span></h1>
            <div className="cover-summary">
              <p className="cover-intro">I build computer vision systems and machine learning tools for the web.</p>
              <div className="cover-actions">
                <a className="cover-primary" href="#work">View projects</a>
                <a className="cover-secondary" href="#contact">Get in touch</a>
              </div>
            </div>
          </div>
        </section>
        <SelectedWork />
        <Experience />
        <About />
        <section className="contact-band" id="contact" aria-labelledby="contact-title">
          <div className="wrap contact-inner">
            <div>
              <h2 id="contact-title">Let’s <em>talk.</em></h2>
              <p>Have a project or role in mind? Send me an email.</p>
            </div>
            <div className="contact-actions">
              <a className="contact-email" href={`mailto:${personalInfo.email}`}>
                <Mail aria-hidden="true" size={23} /><span>{personalInfo.email}</span>
              </a>
              <div className="contact-social">
                <a href={github}><Github aria-hidden="true" size={17} />GitHub</a>
                <a href={linkedin}><Linkedin aria-hidden="true" size={17} />LinkedIn</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="colophon">
        <div className="wrap"><span>Said Elamri</span><a href="#top">Back to top</a></div>
      </footer>
    </>
  )
}
