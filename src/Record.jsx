import React, { useState, useRef } from 'react'
import portrait from '../websiteimg.png'
import { tracks } from './tracks'
import Icon from './Icon'
import Grooves from './Grooves'
import { SleevePrint } from './PhotoBook'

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

// The arm is drawn in units of 1% of the vinyl's diameter. Its pivot sits
// above the record at (86, -3), and the needle is 44 units from the pivot.
const pivotDistance = Math.hypot(36, 53)
const bearing = Math.atan2(36, 53)
function stylusAngle(progress) {
  const radius = 45 - 22 * Math.min(1, Math.max(0, progress))
  const offset = Math.acos((pivotDistance ** 2 + 44 ** 2 - radius ** 2) / (2 * pivotDistance * 44))
  return bearing - offset + 'rad'
}

function Tonearm({ arm }) {
  const metal = React.useId()
  return (
    <svg className="tonearm" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={metal}>
          <stop stopColor="#87867f" />
          <stop offset=".26" stopColor="#fffef7" />
          <stop offset=".56" stopColor="#b8b9b5" />
          <stop offset=".85" stopColor="#73746d" />
          <stop offset="1" stopColor="#cccac0" />
        </linearGradient>
      </defs>
      <g transform="translate(86 -3)">
        <circle r="5.8" fill="#171714" stroke="#64625b" strokeWidth=".38" />
        <circle r="4.95" fill={'url(#' + metal + ')'} />
        <circle r="4.15" fill="#262625" />
        <g ref={arm} className="pickup">
          <rect x="-1.05" y="-8" width="2.1" height="37" fill={'url(#' + metal + ')'} />
          <rect x="-2.2" y="-7.9" width="4.4" height="3.4" rx=".5" fill="#282825" />
          <path d="M-2 -7h4m-4 1h4" stroke="#686963" strokeWidth=".32" />
          <path
            d="M0 28q0 2.3 1.6 4l1 1.1q1.2 1.3.2 4L1 41"
            stroke="#999992"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M-.42 28q0 2.3 1.6 4l1 1.1q1.2 1.3.2 4L.6 41"
            stroke="#fcfcf5"
            strokeWidth=".64"
            fill="none"
          />
          <g transform="translate(0 44) rotate(20)">
            <path
              fill="#232320"
              stroke="#9f9e96"
              strokeWidth=".25"
              d="M-1.2 -8H1.2L2 -4V.2H-2V-4Z"
            />
            <path stroke="#cacbc8" strokeWidth=".62" d="M1 -5h4l.8.7" />
            <path fill="var(--orange)" d="M-1.65 -3.6h3.3V.3h-3.3z" />
            <circle r=".4" cy="-5.3" fill="white" />
          </g>
          <circle r="3" fill={'url(#' + metal + ')'} />
          <circle r="1.8" fill="#282825" />
          <path d="M-1 0h2" stroke="#9c9a95" strokeWidth=".5" />
        </g>
      </g>
    </svg>
  )
}

function Vinyl({ track, index, player }) {
  const label = useRef()
  const arm = useRef(null)
  const isLoaded = player.current === index
  const playing = isLoaded && player.playing
  // Keep the paper label synchronized with the transport at 33 1/3 rpm.
  React.useEffect(() => {
    if (!isLoaded) return
    const el = player.audio.current
    const disc = label.current
    const pickup = arm.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame
    const paint = () => {
      disc.style.transform = 'rotate(' + (motion.matches ? 18 : 18 + el.currentTime * 200) + 'deg)'
    }
    function trackNeedle() {
      pickup.style.setProperty('--tracking', stylusAngle(el.currentTime / track.duration))
    }
    trackNeedle()
    el.addEventListener('timeupdate', trackNeedle)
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
      el.removeEventListener('timeupdate', trackNeedle)
      motion.removeEventListener('change', update)
    }
  }, [isLoaded, playing, player.audio, track.duration])
  const action = (playing ? 'Pause ' : 'Play ') + track.title
  return (
    <div className={'vinyl' + (playing ? ' spinning' : '')}>
      <span className="grooves" aria-hidden="true" />
      <Tonearm arm={arm} />
      <span className="disc-label" aria-hidden="true" ref={label}>
        <strong>{track.number}</strong>
        <i />
        <span>
          STEREO
          <br />
          33⅓
        </span>
      </span>

      <button
        className="groove-control"
        aria-label={action}
        title={action}
        onClick={() => player.toggle(index)}
      >
        <Icon name={playing ? 'pause' : 'play'} size={26} />
      </button>
    </div>
  )
}

function Reverse({ track }) {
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
      <span className="liner-prints" aria-hidden="true">
        {track.releases.map((release) => (
          <img key={release.url} src={release.cover} draggable="false" alt="" />
        ))}
      </span>
      <small>{track.album}</small>
      <span className="code" />
    </span>
  )
}

export function Record({ index, browse, player, preview }) {
  const track = tracks[index]
  const [reverse, setReverse] = useState(null)
  const flipped = reverse === index
  const flip = (value) => setReverse(value ? index : null)
  React.useEffect(() => setReverse(null), [index])
  const down = useRef(null)
  const swiped = useRef(false)
  const home = index === 0
  // Keep the portrait on the front when auditioning songs in the index.
  const disc = home ? player.current : index
  const showPrint = !home || disc !== 0
  const step = (d) => browse((index + d + tracks.length) % tracks.length)
  return (
    <div className={showPrint ? 'record with-print' : 'record'}>
      <div className="platter">
        <Grooves index={preview ?? disc} player={player} />
        <Vinyl key={disc} track={tracks[disc]} index={disc} player={player} />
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
              {home ? (
                <img alt="" src={tracks[disc].cover} draggable="false" />
              ) : (
                <Reverse track={track} />
              )}
            </span>
          </span>
        </button>
      </div>
      {showPrint && preview == null && <SleevePrint index={disc} />}
      {home && preview != null && <SleevePrint index={preview} preview />}
      <button type="button" className="flip" onClick={() => flip(!flipped)}>
        <Icon name="flip" size={15} />
        {flipped ? 'Front cover' : 'Flip sleeve'}
      </button>
    </div>
  )
}
