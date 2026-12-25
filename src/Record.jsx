import React, { useState, useRef } from 'react'
import portrait from '../websiteimg.png'
import { tracks } from './tracks'
import Icon from './Icon'

export function Mark() {
  return (
    <svg className="mark" aria-hidden="true" viewBox="0 0 53 38" width="49" height="36">
      {[0, 9, 18].map((x) => (
        <g key={x} transform={'translate(' + x + ' 0)'}>
          <ellipse
            cx="17.5"
            cy="19"
            rx="12"
            ry="18.7"
            transform="rotate(36 17.5 19)"
            stroke="var(--paper)"
            strokeWidth="1.5"
            fill="currentColor"
          />
          <ellipse
            cx="17.5"
            cy="19"
            rx="3.9"
            ry="6"
            transform="rotate(36 17.5 19)"
            fill="var(--orange)"
          />
        </g>
      ))}
    </svg>
  )
}

function Sticker() {
  return (
    <svg className="sticker" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <path id="sticker-track" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" />
      </defs>
      <circle cx="50" cy="50" r="49.5" fill="var(--orange)" />
      <text fill="#151412" fontSize="11" fontWeight="780" letterSpacing="1">
        <textPath href="#sticker-track" textLength="224">
          JELANI BEAUGRIS ● ON ROTATION ●{' '}
        </textPath>
      </text>
      <g fill="#141413" transform="translate(50 50) rotate(-23)">
        {[13, 26, 38, 52, 44, 31, 20, 8].map((v, i) => (
          <rect key={v} x={i * 6 - 23.2} y={-v / 2} width="4.5" height={v} rx="2.2" />
        ))}
      </g>
    </svg>
  )
}
function Portrait() {
  return (
    <>
      <img
        className="album-photo"
        src={portrait}
        fetchPriority="high"
        draggable="false"
        alt="Jelani at the National Mall in Washington, D.C."
      />
      <Sticker />
      <span className="edition" aria-hidden="true">
        <span>STEREO</span>
        <i />
        33⅓ RPM
      </span>
    </>
  )
}

function Vinyl({ track, index, player }) {
  const label = useRef()
  const isLoaded = player.current === index
  const playing = isLoaded && player.playing
  const playable = player.hasAudio(index)
  // Keep the paper label synchronized with the transport at 33 1/3 rpm.
  React.useEffect(() => {
    if (!isLoaded) return
    const el = player.audio.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame
    const paint = () => {
      label.current.style.transform =
        'rotate(' + (motion.matches ? 18 : 18 + el.currentTime * 200) + 'deg)'
    }
    function advance() {
      paint()
      if (playing && !motion.matches) frame = requestAnimationFrame(advance)
    }
    function update() {
      cancelAnimationFrame(frame)
      advance()
    }
    update()
    el.addEventListener('seeked', paint)
    motion.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('seeked', paint)
      motion.removeEventListener('change', update)
    }
  }, [isLoaded, playing, player.audio])
  const action = playable
    ? (playing ? 'Pause ' : 'Play ') + track.title
    : 'Open ' + track.title + ' in Apple Music'
  return (
    <div className={'vinyl' + (playing ? ' spinning' : '')}>
      <span className="grooves" aria-hidden="true" />
      <span className="disc-label" aria-hidden="true" ref={label}>
        <strong>{track.number}</strong>
        <i />
        <span>
          STEREO
          <br />
          33⅓
        </span>
      </span>
      {playable ? (
        <button
          className="groove-control"
          aria-label={action}
          title={action}
          onClick={() => player.toggle(index)}
        >
          <Icon name={playing ? 'pause' : 'play'} size={26} />
        </button>
      ) : (
        <a
          className="groove-control"
          aria-label={action}
          title={action}
          href={track.url}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="arrow" size={28} />
        </a>
      )}
    </div>
  )
}

function Reverse({ track }) {
  if (track.section === 'home') return <img alt="" src={track.cover} draggable="false" />
  return (
    <span className="liner">
      <span className="liner-label">
        <Mark />
        <b>{track.year}</b>
      </span>
      <strong>{track.title}</strong>
      <span>
        {track.name}
        {track.credit ? ' ' + track.credit : ''}
      </span>
      <small>{track.album}</small>
      <span className="code" />
    </span>
  )
}

export function Record({ index, browse, player }) {
  const track = tracks[index]
  const [reverse, setReverse] = useState(null)
  const flipped = reverse === index
  const flip = (value) => setReverse(value ? index : null)
  React.useEffect(() => setReverse(null), [index])
  const down = useRef(null)
  const swiped = useRef(false)
  const home = index === 0
  const step = (d) => browse((index + d + tracks.length) % tracks.length)
  return (
    <div className="record">
      <div className="platter">
        <Vinyl key={track.section} track={track} index={index} player={player} />
        <button
          className={'jacket' + (flipped ? ' flipped' : '')}
          type="button"
          aria-label={flipped ? 'Show front cover' : 'Flip sleeve'}
          aria-pressed={flipped}
          onPointerDown={(e) => {
            if (e.isPrimary && e.button === 0) {
              swiped.current = false
              down.current = e.clientX
              e.currentTarget.setPointerCapture(e.pointerId)
            }
          }}
          onPointerUp={(e) => {
            if (down.current === null) return
            const delta = e.clientX - down.current
            down.current = null
            if (Math.abs(delta) > 46) {
              swiped.current = true
              step(delta < 0 ? 1 : -1)
            }
          }}
          onPointerCancel={() => {
            down.current = null
          }}
          onClick={(e) => {
            if (!e.detail || !swiped.current) flip(!flipped)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault()
              step(e.key === 'ArrowRight' ? 1 : -1)
            }
          }}
        >
          <span className="sleeve" key={track.slug}>
            <span className="face">
              {home ? (
                <Portrait />
              ) : (
                <img draggable="false" src={track.cover} alt={track.album + ' cover'} />
              )}
            </span>
            <span className="face reverse">
              <Reverse track={track} />
            </span>
          </span>
        </button>
      </div>
      <div className="record-caption" aria-live="polite">
        <button aria-label="Previous record" onClick={() => step(-1)}>
          <Icon name="left" size={21} />
        </button>
        {home && !flipped ? (
          <button className="flip" onClick={() => flip(true)}>
            <Icon name="flip" size={16} />
            Flip sleeve
          </button>
        ) : (
          <a
            className="featured-link"
            href={track.url}
            target="_blank"
            rel="noreferrer"
            aria-label={track.title + ' by ' + track.name + ' on Apple Music'}
          >
            <strong>{track.title}</strong>
            <span>{track.name}</span>
            <Icon name="arrow" size={16} />
          </a>
        )}
        <button aria-label="Next record" onClick={() => step(1)}>
          <Icon name="right" size={21} />
        </button>
      </div>
    </div>
  )
}
