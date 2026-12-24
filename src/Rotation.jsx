import React, { useRef, useState } from 'react'
import { artists } from './content'
import { Vinyl } from './Cover'
import Icon from './Icon'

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
  const { name: artist, title, cover, url } = artists[index]
  return (
    <section id="music" className="crate">
      <div className="wrap">
        <div className="music-head">
          <h2>My record shelf</h2>
          <p>Some of my favorite artists across indie, rap, classical music and rock.</p>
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
                <img
                  className="sleeve"
                  draggable="false"
                  alt={title + ' album cover'}
                  src={cover}
                />
              </React.Fragment>
            </button>
            <div className="chooser">
              <button aria-label="Previous artist" onClick={() => step(-1)}>
                <Icon name="left" size={24} />
              </button>
              <span aria-live="polite">
                <strong>{artist}</strong>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={title + ' on Apple Music'}
                >
                  {title} <Icon name="arrow" size={14} />
                </a>
              </span>
              <button aria-label="Next artist" onClick={() => step(1)}>
                <Icon name="right" size={24} />
              </button>
            </div>
          </div>
          <div className="roster" role="group" aria-label="Favorite artists">
            {artists.map(({ name, cover, title }, i) => (
              <button key={name} onClick={() => select(i)} aria-pressed={i === index}>
                <img loading="lazy" src={cover} alt="" draggable="false" />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
