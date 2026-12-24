import React, { useRef, useState } from 'react'
import { artists } from './content'
import { Vinyl } from './Cover'
import Icon from './Icon'

function Print({ design }) {
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
  return (
    <svg viewBox="0 0 300 240" fill="currentColor" aria-hidden="true">
      {design === 'sun' && (
        <>
          <circle cx="150" cy="100" r="81" />
          {repeat(11, (i) => (
            <path
              key={i}
              fill="var(--sleeve)"
              d={`M0 ${70 + 12 * i}q70 ${-50 + i * 5} 150 1t150 0v${i + 1}q-70 40-150 0t-150 0Z`}
            />
          ))}
          <path d="M0 164Q90 119 165 173T300 157V245H0Z" />
          <path d="M0 215Q160 223 225 182T300 183V245H0Z" fill="var(--sleeve)" />
        </>
      )}
      {design === 'sea' &&
        repeat(15, (i) => (
          <path
            key={i}
            stroke="currentColor"
            strokeWidth={i * 0.7 + 1}
            fill="none"
            d={`M-5 ${25 + 13 * i} Q60 ${i * 14 - 17} 150 ${25 + 13 * i} T305 ${25 + 13 * i}`}
          />
        ))}
      {design === 'star' &&
        repeat(9, (i) => (
          <path
            d="M150 0 164 120 150 240 136 120Z"
            transform={`rotate(${i * 20} 150 120)`}
            key={i}
          />
        ))}
      {design === 'orbit' &&
        repeat(22, (i) => (
          <ellipse
            cx="150"
            cy="120"
            rx="107"
            ry="48"
            transform={`rotate(${i * 8} 150 120)`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            key={i}
          />
        ))}
      {design === 'flower' && (
        <>
          {repeat(12, (i) => (
            <ellipse
              key={i}
              cx="150"
              cy="60"
              rx="22"
              ry="53"
              transform={`rotate(${30 * i} 150 120)`}
            />
          ))}
          <circle cx="150" cy="120" r="40" fill="var(--sleeve)" />
        </>
      )}
      {design === 'constellation' &&
        repeat(27, (i) => (
          <path
            key={i}
            transform={`translate(${((i * 77 + 26) % 275) + 10} ${((i * 131) % 210) + 14}) scale(${0.2 + (i % 6) * 0.2})`}
            d="M0 -18Q0 0 14 0Q0 0 0 18Q0 0 -14 0Q0 0 0-18Z"
          />
        ))}
      {design === 'grid' &&
        repeat(80, (i) => (
          <path
            key={i}
            transform={`translate(${(i % 10) * 30} ${Math.floor(i / 10) * 30}) rotate(${90 * ((i * i + Math.floor(i / 10)) % 4)} 15 15)`}
            d="M0 0h30A30 30 0 0 1 0 30Z"
          />
        ))}
      {design === 'moon' && (
        <>
          <circle cx="140" cy="120" r="101" />
          <circle cx="173" cy="89" r="90" fill="var(--sleeve)" />
          <path d="M156 55q0 43 32 43-32 0-32 43 0-43-32-43 32 0 32-43" />
        </>
      )}
      {design === 'keys' &&
        repeat(14, (i) => (
          <rect
            key={i}
            x={7 + i * 21}
            y={100 + Math.sin(i * 0.41) * 75}
            width="17"
            height="150"
            transform="rotate(-12 150 120)"
          />
        ))}
    </svg>
  )
}

export default function Rotation() {
  const [index, select] = useState(0)
  const drag = useRef(null)
  const swiped = useRef(false)
  function step(delta) {
    select((i) => (i + delta + artists.length) % artists.length)
  }
  function release(e) {
    if (drag.current === null) return
    const distance = e.clientX - drag.current
    drag.current = null
    if (Math.abs(distance) > 40) {
      swiped.current = true
      step(distance < 0 ? 1 : -1)
    }
  }
  const [artist, paper, ink, design] = artists[index]
  return (
    <section id="music" className="crate">
      <div className="wrap">
        <div className="music-head">
          <h2>In my rotation</h2>
          <p>
            Indie, rap, classical music, rock. <br />
            And a little Sinatra.
          </p>
        </div>
        <div
          className="library"
          onKeyDown={(e) => {
            if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return
            e.preventDefault()
            const next =
              (index + (e.key === 'ArrowRight' ? 1 : -1) + artists.length) % artists.length
            select(next)
            if (e.target.closest('.roster'))
              e.currentTarget.querySelectorAll('.roster button')[next].focus()
          }}
        >
          <div className="turntable">
            <button
              type="button"
              aria-label="Show next sleeve"
              className="jacket"
              style={{ '--sleeve': paper, '--print': ink }}
              onPointerDown={(e) => {
                if (e.isPrimary && e.button === 0) {
                  swiped.current = false
                  drag.current = e.clientX
                  e.currentTarget.setPointerCapture(e.pointerId)
                }
              }}
              onPointerUp={release}
              onPointerCancel={() => (drag.current = null)}
              onClick={(e) => {
                if (!e.detail || !swiped.current) step(1)
              }}
            >
              <React.Fragment key={artist}>
                <Vinyl />
                <div className="sleeve" aria-hidden="true">
                  <b>{artist}</b>
                  <Print design={design} />
                </div>
              </React.Fragment>
            </button>
            <div className="chooser">
              <button aria-label="Previous artist" onClick={() => step(-1)}>
                <Icon name="left" size={24} />
              </button>
              <span aria-live="polite">{artist}</span>
              <button aria-label="Next artist" onClick={() => step(1)}>
                <Icon name="right" size={24} />
              </button>
            </div>
          </div>
          <div className="roster" role="group" aria-label="Favorite artists">
            {artists.map(([name], i) => (
              <button key={name} onClick={() => select(i)} aria-pressed={i === index}>
                <code>0{i + 1}</code>
                {name}
                <span aria-hidden="true">✳</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
