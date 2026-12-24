import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './styles.css'
import '@fontsource-variable/newsreader/wght.css'
import '@fontsource-variable/newsreader/wght-italic.css'
import Cover from './Cover'
import Rotation from './Rotation'
import { workTitles } from './content'
import Icon from './Icon'
import Study, { Artwork } from './Study'
import {
  github,
  linkedin,
  email,
  files,
  research,
  projects,
  roles,
  coursework,
  skills,
} from './content'
import portrait from '../websiteimg.png'
import gallery from '../secondiwebimg.jpg'

const sections = ['Research', 'Projects', 'Experience', 'About', 'Music', 'Documents']
const clock = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'America/New_York',
})
function HomeLink() {
  const [time, setTime] = useState(() => clock.format())
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format()), 15000)
    return () => clearInterval(timer)
  }, [])
  return (
    <a href="#home" className="logo" aria-label={'Home. New Jersey, ' + time}>
      <svg width="38" height="32" viewBox="0 -3 44 32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M1 14Q9 11 17 18Q22 9 35 9Q24 12 18 23Q10 15 1 14ZM23 4Q28 3 32 6Q37 1 43 2Q36 4 32 9Q28 5 23 4Z"
        />
      </svg>
      <span>
        New Jersey <time>{time}</time>
      </span>
    </a>
  )
}
function Socials() {
  return (
    <div className="socials">
      <a href={github} aria-label="GitHub">
        <Icon name="github" size={21} />
      </a>
      <a href={linkedin} aria-label="LinkedIn">
        <Icon name="linkedin" size={20} />
      </a>
    </div>
  )
}
function Header() {
  const [open, toggle] = useState(false)
  const [atTop, setAtTop] = useState(window.scrollY < 64)
  const [current, setCurrent] = useState('home')
  const menu = useRef()
  useEffect(() => {
    if (!open) return
    document.querySelector('#nav a').focus()
    function dismiss(e) {
      if (!e.target.closest('.mast')) toggle(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])
  useEffect(() => {
    const anchors = [...document.querySelectorAll('main > section, footer')]
    function track() {
      setAtTop(window.scrollY < 64)
      const active = anchors
        .filter((el) => el.getBoundingClientRect().top < innerHeight * 0.32)
        .pop()
      setCurrent(active?.dataset.parent || active?.id || 'home')
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [])
  return (
    <header
      className={'mast ' + (atTop ? 'sky' : 'paper')}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          toggle(false)
          menu.current.focus()
        }
      }}
      onClick={(e) => {
        if (e.target.closest('a')) toggle(false)
      }}
    >
      <div className="wrap bar">
        <HomeLink />
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
          {sections.map((s) => (
            <a
              key={s}
              aria-current={current === s.toLowerCase() ? 'location' : undefined}
              href={'#' + s.toLowerCase()}
            >
              {s}
            </a>
          ))}
        </nav>
        <div className="tools">
          <a className="contact" href="#contact">
            Contact <Icon name="arrow" size={16} />
          </a>
          <button
            className="burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="nav"
            aria-expanded={open}
            ref={menu}
            onClick={() => toggle(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  )
}
function Heading({ children }) {
  return <h2 className="heading">{children}</h2>
}
function Work({ items, id, children }) {
  const [current, show] = useState(items[0])
  return (
    <section id={id} className="wrap block work">
      <div className="plate">
        <Heading>{children}</Heading>
        <a href={'#' + current.id} aria-label={'Open ' + current.title} className="print-stack">
          <Artwork key={current.id} id={current.id} />
          <span>
            {workTitles[current.id] || current.title} <Icon name="arrow" size={16} />
          </span>
        </a>
      </div>
      <div className="work-list">
        {items.map((item) => (
          <a
            className="entry"
            key={item.id}
            href={'#' + item.id}
            onFocus={() => show(item)}
            onMouseEnter={() => show(item)}
          >
            <Artwork id={item.id} />
            <div>
              <div className="eyebrow">{item.type}</div>
              <h3>{workTitles[item.id] || item.title}</h3>
              <p>
                {item.id === 'stance'
                  ? 'How views on four firearm policies differ across Reddit, Bluesky and Truth Social.'
                  : item.summary}
              </p>
            </div>
            <Icon name="arrow" size={24} />
          </a>
        ))}
      </div>
    </section>
  )
}
function Experience() {
  return (
    <section id="experience" className="wrap block">
      <Heading>Experience</Heading>
      {roles.map(([org, role, date, place, text, tools], i) => (
        <article className="role" key={org}>
          <div>
            <h3>{org}</h3>
            <div className="date">
              {date} · {place}
            </div>
          </div>
          <div>
            <h4>{role}</h4>
            <p>{text}</p>
            {i === 0 && (
              <div className="metrics">
                {[
                  ['27.6M', 'KYC records processed'],
                  ['50%', 'less manual tuning time'],
                  ['2.2M', 'records in the dashboard'],
                ].map(([n, label]) => (
                  <div key={n}>
                    <b>{n}</b>
                    {label}
                  </div>
                ))}
              </div>
            )}
            <small>{tools}</small>
          </div>
        </article>
      ))}
      <details>
        <summary>
          Technical toolkit <Icon name="plus" />
        </summary>
        {skills.map(([type, list]) => (
          <div key={type} className="skill">
            <b>{type}</b>
            <p>{list}</p>
          </div>
        ))}
      </details>
    </section>
  )
}
function Education() {
  const groups = Object.keys(coursework)
  const [category, select] = useState(groups[0])
  return (
    <section id="education" data-parent="about" className="wrap block split">
      <div>
        <Heading>Education</Heading>
        <h3>Rutgers University–New Brunswick</h3>
        <p>
          B.S. in Computer Science
          <br />
          September 2023 – December 2026
        </p>
        <p>Dean’s List for five semesters through Spring 2026.</p>
      </div>
      <div>
        <div className="filters" role="group" aria-label="Course subjects">
          {groups.map((group) => (
            <button key={group} aria-pressed={group === category} onClick={() => select(group)}>
              {group}
            </button>
          ))}
        </div>
        <ul aria-live="polite">
          {coursework[category].map(([code, title, term]) => (
            <li key={code}>
              <code>{code}</code>
              {title}
              <small>{term}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
function About() {
  return (
    <>
      <section id="about" className="wrap block split about">
        <img
          loading="lazy"
          src={portrait}
          alt="Jelani overlooking the National Mall in Washington, DC"
        />
        <div>
          <Heading>About me</Heading>
          <p>
            I’m Jelani, a computer science graduate from Rutgers University in New Brunswick, New
            Jersey. I build software and study how AI agents make decisions.
          </p>
          <p className="lead">
            I like finding the part of a problem a computer can check for itself.
          </p>
          <p>
            Take course planning. A model can tell you why a class sounds interesting. I wanted my
            advisor to walk the prerequisite graph and show you whether you could actually take it.
          </p>
          <p>
            As a Rutgers resident assistant from August 2025 to December 2026, I helped students
            find campus resources, organized programs and supported newer RAs. I learned to listen
            first, especially when someone came to me with a problem they weren’t sure how to
            describe.
          </p>
          <div className="actions">
            <Socials />
            <a href="#education">
              Education <Icon name="down" />
            </a>
            <a href="#beyond">
              Off the clock <Icon name="down" />
            </a>
          </div>
        </div>
      </section>
      <Education />
      <section id="beyond" data-parent="about" className="wrap block split beyond">
        <div>
          <Heading>Off the clock</Heading>
          <p className="lead">
            On a climbing wall, a small shift in foot placement can change the whole route.
          </p>
          <p>
            I love figuring out those moves, hiking a new trail and working toward the next
            calisthenics skill. As a trainer with the Rutgers Calisthenics Club, I got to help other
            people find a progression that worked for them.
          </p>
          <p>
            My headphones get plenty of use, too.{' '}
            <a className="ink-link" href="#music">
              See what’s in my rotation ↓
            </a>
          </p>
        </div>
        <img loading="lazy" src={gallery} alt="Jelani taking a photo through a gallery display" />
      </section>
    </>
  )
}
function Documents() {
  return (
    <section id="documents" className="wrap block">
      <Heading>Documents</Heading>
      {files.map((doc) => (
        <article className="file" key={doc.file}>
          <Icon name="file" size={30} />
          <div>
            <div className="eyebrow">
              {doc.type} · PDF · {doc.date}
            </div>
            <h3>{doc.name}</h3>
            <p>{doc.description}</p>
          </div>
          <div className="actions">
            <a href={doc.url} target="_blank" rel="noreferrer" aria-label={'View ' + doc.name}>
              View <Icon name="arrow" />
            </a>
            <a href={doc.url} download aria-label={'Download ' + doc.name}>
              Download <Icon name="download" />
            </a>
          </div>
        </article>
      ))}
    </section>
  )
}
function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="eyebrow">Get in touch</div>
        <a className="email" href={'mailto:' + email}>
          {email} <Icon name="arrow" size={48} />
        </a>
        <div className="bar">
          <HomeLink />
          <Socials />
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
function App() {
  const [hash, setHash] = useState(location.hash)
  const study = [...research, ...projects].find((s) => '#' + s.id === hash)
  useEffect(() => {
    const change = () => setHash(location.hash)
    window.addEventListener('hashchange', change)
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    return () => window.removeEventListener('hashchange', change)
  }, [])
  return (
    <>
      <a href="#home" className="skip">
        Skip to content
      </a>
      <Header />
      <main>
        <Cover />
        <Work id="research" items={research}>
          Research
        </Work>
        <Work id="projects" items={projects}>
          Projects
        </Work>
        <Experience />
        <About />
        <Rotation />
        <Documents />
      </main>
      <Footer />
      {study && (
        <Study
          key={study.id}
          item={study}
          change={(next) => {
            history.replaceState(null, '', '#' + next.id)
            setHash('#' + next.id)
          }}
          close={() => {
            const target = research.includes(study) ? 'research' : 'projects'
            history.replaceState(null, '', '#' + target)
            setHash('#' + target)
            const trigger = document.querySelector('.entry[href="#' + study.id + '"]')
            trigger.focus({ preventScroll: true })
            if (
              trigger.getBoundingClientRect().top > innerHeight ||
              trigger.getBoundingClientRect().top < 80
            )
              trigger.scrollIntoView({ block: 'center' })
          }}
        />
      )}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
