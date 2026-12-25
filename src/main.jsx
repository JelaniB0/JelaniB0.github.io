import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import './styles.css'
import Cover from './Cover'
import Rotation, { Tracklist } from './Rotation'
import { tracks } from './tracks'
import { Mark, Record } from './Record'
import Player, { usePlayer } from './Player'
import { workTitles } from './content'
import Icon from './Icon'
import Study from './Study'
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
      <Mark />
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
function Header({ current }) {
  const [open, toggle] = useState(false)
  const menu = useRef()
  useEffect(() => {
    if (!open) return
    document.querySelector('#nav a').focus()
    function dismiss(e) {
      if (!e.target.closest('.mast-inner')) toggle(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])
  return (
    <header className="mast">
      <div
        className="mast-inner"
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
      </div>
    </header>
  )
}
function Heading({ children, id }) {
  const track = tracks.find((t) => t.section === id)
  return (
    <div className="section-head">
      <h2 className="heading">{children}</h2>
      <a
        className="pairing"
        href={track.url}
        target="_blank"
        rel="noreferrer"
        aria-label={track.title + ' by ' + track.name + ' on Apple Music'}
      >
        <img loading="lazy" width="32" height="32" src={track.cover} alt="" />
        <span>
          {track.title} · {track.name}
        </span>
        <Icon name="arrow" size={14} />
      </a>
    </div>
  )
}
function Work({ items, id, children }) {
  return (
    <section id={id} className="block work">
      <Heading id={id}>{children}</Heading>
      <div className="work-list">
        {items.map((item) => (
          <a className="entry" key={item.id} href={'#' + item.id}>
            <div>
              <span>{item.type}</span>
              <h3>{workTitles[item.id]}</h3>
              <p>
                {item.id === 'stance'
                  ? 'How views on four firearm policies differ across Reddit, Bluesky and Truth Social.'
                  : item.summary}
              </p>
            </div>
            <Icon name="arrow" size={21} />
          </a>
        ))}
      </div>
    </section>
  )
}
function Experience() {
  return (
    <section id="experience" className="block">
      <Heading id="experience">Experience</Heading>
      {roles.map(([org, role, date, place, text, tools]) => (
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
    <section id="education" data-parent="about" className="block split">
      <div>
        <Heading id="education">Education</Heading>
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
      <section id="about" className="block about">
        <Heading id="about">About me</Heading>
        <div>
          <p>
            I studied computer science at Rutgers University in New Brunswick, New Jersey. At
            Georgetown, I worked on how to tell whether people support or oppose a policy from what
            they write online.
          </p>
          <p>
            At Rutgers, I wanted to know when an AI advisor could be trusted. A course
            recommendation might sound great, but can you actually take the class? I built an
            advisor that checks your prerequisites before it suggests a schedule.
          </p>
          <p>
            From August 2025 to December 2026, I worked as a resident assistant, helping students
            find campus resources, organizing programs and supporting new RAs.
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
      <section id="beyond" data-parent="about" className="block split beyond">
        <div>
          <Heading id="beyond">Off the clock</Heading>
          <p>
            I spend my free time climbing, hiking and practicing calisthenics. I also coached other
            students as a trainer with the Rutgers Calisthenics Club.
          </p>
          <p>
            <a className="ink-link rotation" href="#music">
              On rotation ↓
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
    <section id="documents" className="block">
      <Heading id="documents">Documents</Heading>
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
function useChapter() {
  const [chapter, setChapter] = useState(0)
  useEffect(() => {
    const sections = tracks.map((t) => document.getElementById(t.section))
    const header = document.querySelector('.mast')
    const player = document.querySelector('.player')
    let raf = 0
    function update() {
      raf = 0
      const line =
        header.offsetHeight + (innerHeight - player.offsetHeight - header.offsetHeight) * 0.42
      const i = sections.findLastIndex((s) => s.getBoundingClientRect().top <= line)
      setChapter(
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4
          ? tracks.length - 1
          : Math.max(0, i),
      )
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return chapter
}

function App() {
  const chapter = useChapter()
  const [selection, select] = useState(null)
  const [queue, showQueue] = useState(false)
  const featured = selection?.chapter === chapter ? selection.index : chapter
  const player = usePlayer(chapter)
  const anchor = tracks[chapter].section
  useEffect(() => {
    select((value) => (value?.chapter === chapter ? value : null))
  }, [chapter])
  function browse(index) {
    select({ index, chapter })
  }
  function selectFromList(index) {
    if (matchMedia('(max-width: 850px)').matches) {
      document.getElementById('home').scrollIntoView({ behavior: 'instant' })
      select({ index, chapter: 0 })
      return
    }
    browse(index)
  }
  const [hash, setHash] = useState(location.hash)
  const study = [...research, ...projects].find((s) => '#' + s.id === hash)
  useEffect(() => {
    const change = () => {
      showQueue(false)
      setHash(location.hash)
    }
    window.addEventListener('hashchange', change)
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    return () => window.removeEventListener('hashchange', change)
  }, [])
  return (
    <>
      <a href="#home" className="skip">
        Skip to content
      </a>
      <Header current={['education', 'beyond'].includes(anchor) ? 'about' : anchor} />
      <main id="home" className="wrap layout">
        <Cover />
        <aside aria-label="Featured record" className="stage">
          <Record index={featured} browse={browse} player={player} />
        </aside>
        <div className="notes">
          <Work id="research" items={research}>
            Research
          </Work>
          <Work id="projects" items={projects}>
            Projects
          </Work>
          <Experience />
          <About />
          <Rotation Heading={Heading} player={player} featured={featured} browse={selectFromList} />
          <Documents />
        </div>
      </main>
      <Footer />
      <Player player={player} openQueue={() => showQueue(true)} />
      {queue && (
        <Tracklist
          close={() => showQueue(false)}
          player={player}
          featured={featured}
          browse={selectFromList}
        />
      )}
      {study && (
        <Study
          key={study.id}
          player={player}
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
