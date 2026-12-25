import React, { useState, useEffect, useLayoutEffect, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import './styles.css'
import './sessions.css'
import './colors.css'
import './sleeves.css'
import { jackets } from './palettes'
import ColorPicker, { ColorLink } from './ColorPicker'
import PhotoBook, { PhotoStrip } from './PhotoBook'
import Cover from './Cover'
import Rotation, { Tracklist, TrackIndex, ChapterAudio, Cue } from './Rotation'
import { tracks } from './tracks'
import { Mark } from './Record'
import Player, { usePlayer, Listening, useListening } from './Player'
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

const compactScreen = matchMedia('(max-width: 760px)')
const subscribeScreen = (callback) => {
  compactScreen.addEventListener('change', callback)
  return () => compactScreen.removeEventListener('change', callback)
}
const readScreen = () => compactScreen.matches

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
    <a className="logo" href="#home" aria-label="Jelani Beaugris home">
      <Mark />
      <strong>On rotation</strong>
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
  const { chapter, openQueue, player } = useListening()
  return (
    <header className={'mast' + (chapter ? ' in-track' : '')}>
      <div className="bar wrap">
        <HomeLink />
        {chapter > 0 && (
          <nav className="strip" aria-label="Jump to a track">
            {tracks.map((t) => (
              <button
                key={t.section}
                title={t.number + ' · ' + t.label + ' / ' + t.title}
                aria-label={t.label + ' — ' + t.title}
                aria-current={t.index === chapter ? 'location' : undefined}
                onClick={() => player.navigate(t.index)}
              >
                <img src={t.cover} width="30" height="30" alt="" />
              </button>
            ))}
          </nav>
        )}
        <div className="tools">
          <button className="top-list" aria-haspopup="dialog" onClick={openQueue}>
            <Icon name="list" size={17} />
            Tracklist
          </button>
          <a className="external" href={github}>
            GitHub <Icon name="arrow" size={15} />
          </a>
          <a className="external" href={linkedin}>
            LinkedIn <Icon name="arrow" size={15} />
          </a>
          <a className="contact" href="#contact">
            Contact <Icon name="down" size={16} />
          </a>
        </div>
      </div>
    </header>
  )
}
function Heading({ children, id }) {
  const track = tracks.find((t) => t.section === id)
  return (
    <div className="section-head">
      <div className="chapter-label">
        <span>{track.number}</span>
        <h2>{children}</h2>
        <ColorLink index={track.index} />
      </div>
      <PhotoStrip index={track.index} />
      <ChapterAudio index={track.index} />
    </div>
  )
}
function Work({ items, id, children }) {
  return (
    <section id={id} className="block work">
      <Heading id={id}>{children}</Heading>
      <div className="work-list">
        {items.map((item, i) => (
          <div className="cut" key={item.id}>
            <Cue section={id} position={i} label={workTitles[item.id]} />
            <a className="entry" href={'#' + item.id}>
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
          </div>
        ))}
      </div>
    </section>
  )
}
function Experience() {
  return (
    <section id="experience" className="block">
      <Heading id="experience">Experience</Heading>
      {roles.map(([org, role, date, place, text, tools], i) => (
        <article className="role" key={org}>
          <div>
            <div className="role-title">
              <h3>{org}</h3>
              <Cue section="experience" position={i} label={org} />
            </div>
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
            I graduated from Rutgers University in New Brunswick with a degree in computer science.
            At Georgetown, I studied how to tell whether people support or oppose a policy from what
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
              Record shelf ↓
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
      {files.map((doc, i) => (
        <article className="file" key={doc.file}>
          <Cue section="documents" position={i} label={doc.name} />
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
        header.offsetHeight + (innerHeight - player.offsetHeight - header.offsetHeight) * 0.36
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
  const compact = useSyncExternalStore(subscribeScreen, readScreen)
  const [hash, setHash] = useState(location.hash)
  const [queue, showQueue] = useState(false)
  const [book, openBook] = useState(null)
  const [preview, setPreview] = useState(null)
  const [picking, openColors] = useState(null)
  // Color choices live for this visit. They never change the audio queue.
  const [choices, setChoices] = useState(() => tracks.map(() => 0))
  const palettes = jackets.map((row, i) => row[choices[i]].palette)
  function choose(index, option) {
    setChoices((old) => old.map((choice, i) => (i === index ? option : choice)))
  }
  const study = [...research, ...projects].find((s) => '#' + s.id === hash)
  const visible = useChapter()
  const chapter = study ? (research.includes(study) ? 1 : 2) : visible

  useEffect(() => {
    // Never hold back content. An observer only decorates headings as they arrive.
    if (!('IntersectionObserver' in window)) return
    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('in-view')
          seen.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('.section-head').forEach((node) => seen.observe(node))
    return () => seen.disconnect()
  }, [])
  useEffect(() => {
    if (chapter !== 0) setPreview(null)
  }, [chapter])

  function jump(index) {
    const id = tracks[index].section
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id)
    setHash('#' + id)
    document.getElementById(id).scrollIntoView({ behavior: 'instant' })
  }
  const player = usePlayer(chapter, jump)
  const peek = chapter === 0 && !compact && book == null && !queue ? preview : null
  const theme = palettes[picking ?? peek ?? player.current]
  useLayoutEffect(() => {
    for (const [name, value] of Object.entries(theme.vars)) {
      document.documentElement.style.setProperty(name, value)
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.paper)
  }, [theme])
  useEffect(() => {
    const change = () => {
      showQueue(false)
      openBook(null)
      openColors(null)
      setHash(location.hash)
    }
    window.addEventListener('hashchange', change)
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    return () => window.removeEventListener('hashchange', change)
  }, [])
  return (
    <Listening.Provider
      value={{
        chapter,
        player,
        compact,
        openQueue: () => showQueue(true),
        openBook,
        palettes,
        choices,
        openColors,
      }}
    >
      <a href="#home" className="skip">
        Skip to content
      </a>
      <Header />
      <main className="album-layout" id="home">
        <Cover preview={peek} />
        <div className="notes">
          <section className="side-one" aria-label="Portfolio overview">
            <TrackIndex preview={compact ? undefined : setPreview} />
          </section>
          <Work id="research" items={research}>
            Research
          </Work>
          <Work id="projects" items={projects}>
            Projects
          </Work>
          <Experience />
          <About />
          <Rotation Heading={Heading} />
          <Documents />
        </div>
      </main>
      <Footer />
      <Player />
      {picking !== null && (
        <ColorPicker index={picking} choose={choose} close={() => openColors(null)} />
      )}
      {book !== null && <PhotoBook initial={book} close={() => openBook(null)} />}
      {queue && <Tracklist close={() => showQueue(false)} />}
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
              trigger.getBoundingClientRect().bottom > innerHeight - 96 ||
              trigger.getBoundingClientRect().top < 80
            )
              trigger.scrollIntoView({ block: 'center' })
          }}
        />
      )}
    </Listening.Provider>
  )
}
createRoot(document.getElementById('root')).render(<App />)
