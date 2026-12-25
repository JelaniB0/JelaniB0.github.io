import React, { useLayoutEffect, useRef, useState } from 'react'
import { useListening } from './Player'
import Icon from './Icon'
import { frames, leadPhoto, artistPhotos } from './photos'
import { palettes, inks } from './palettes'
import { tracks } from './tracks'

export function Photo({ frame, eager = false, decorative = false }) {
  return (
    <img
      src={frame.src}
      alt={decorative ? '' : frame.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      style={{ objectPosition: frame.focus }}
    />
  )
}

export function BookLink() {
  const { openBook } = useListening()
  return (
    <button
      className="book-link"
      aria-haspopup="dialog"
      onClick={() => openBook(leadPhoto(5).index)}
    >
      <span className="prints" aria-hidden="true">
        {[1, 4, 5].map((t) => (
          <Photo key={t} frame={leadPhoto(t)} decorative />
        ))}
      </span>
      Photo book <Icon name="arrow" size={15} />
    </button>
  )
}

// The tracklist's preview is deliberately passive. Only a section print opens a dialog.
export function SleevePrint({ index, preview = false }) {
  const { openBook } = useListening()
  const frame = leadPhoto(index)
  const track = tracks[index]
  const inside = (
    <>
      <Photo frame={frame} eager decorative />
      <span className="print-notes">
        <span className="inks">
          {inks[index].map((color) => (
            <i key={color} style={{ background: color }} />
          ))}
        </span>
        <span>{preview ? track.name : frame.place.split(',')[0]}</span>
        {!preview && <Icon name="expand" size={13} />}
      </span>
    </>
  )
  return preview ? (
    <span className="artist-print preview-print" aria-hidden="true">
      {inside}
    </span>
  ) : (
    <button
      className="artist-print"
      aria-label={'View ' + track.name + ' in photo book'}
      aria-haspopup="dialog"
      onClick={() => openBook(frame.index)}
    >
      {inside}
    </button>
  )
}

// On a wide screen, the lead shot already sits on the sleeve.
export function PhotoStrip({ index }) {
  const { openBook, compact } = useListening()
  const photosForTrack = artistPhotos(index)
  const photos = compact
    ? photosForTrack.slice(0, 2)
    : photosForTrack.length > 2
      ? photosForTrack.slice(1)
      : photosForTrack
  const name = tracks[index].name
  return (
    <div className={'photo-strip' + (photos.length > 1 ? ' multiple' : '')}>
      {photos.map((frame) => (
        <button
          key={frame.file}
          aria-haspopup="dialog"
          aria-label={'View ' + name + ' · ' + frame.place + ' in photo book'}
          onClick={() => openBook(frame.index)}
        >
          <Photo frame={frame} decorative />
          <span>
            <Icon name="expand" size={15} />
          </span>
        </button>
      ))}
    </div>
  )
}

export default function PhotoBook({ initial, close }) {
  const { player } = useListening()
  const [position, select] = useState(initial)
  const frame = frames[position]
  const artist = tracks[frame.track]
  const active = player.playing && player.current === frame.track
  const dialog = useRef(null)
  const strip = useRef(null)
  const touch = useRef(null)

  useLayoutEffect(() => {
    const el = dialog.current
    const photo = el.querySelector('.light-table')
    // A one-finger swipe changes frames. Keep native fling handling from
    // swallowing the next tap, while retaining pinch zoom on the image.
    function swipe(event) {
      if (!event.cancelable || event.touches.length !== 1 || !touch.current) return
      const finger = event.touches[0]
      if (Math.abs(finger.clientX - touch.current.x) > Math.abs(finger.clientY - touch.current.y)) {
        event.preventDefault()
      }
    }
    photo.addEventListener('touchmove', swipe, { passive: false })
    el.showModal()
    el.querySelector('.book-close').focus({ preventScroll: true })
    return () => {
      photo.removeEventListener('touchmove', swipe)
      el.close()
    }
  }, [])

  useLayoutEffect(() => {
    // The optional pause control disappears when its track comes into view.
    // Restore focus inside the dialog so arrow navigation stays available.
    const el = dialog.current
    if (!el.contains(document.activeElement))
      el.querySelector('.book-close').focus({ preventScroll: true })
  }, [active, player.playing])

  useLayoutEffect(() => {
    // Scroll just the filmstrip, leaving the reader's place on the site intact.
    const tray = strip.current
    const button = tray.children[position]
    if (tray.contains(document.activeElement)) button.focus({ preventScroll: true })
    tray.scrollLeft = button.offsetLeft - (tray.clientWidth - button.offsetWidth) / 2
  }, [position])

  function step(dir) {
    select((i) => (i + dir + frames.length) % frames.length)
  }
  function keydown(event) {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    switch (event.key) {
      case 'ArrowLeft':
        step(-1)
        break
      case 'ArrowRight':
        step(1)
        break
      case 'Home':
        select(0)
        break
      case 'End':
        select(frames.length - 1)
        break
      default:
        return
    }
    event.preventDefault()
  }
  const count = String(position + 1).padStart(2, '0')
  return (
    <dialog
      className="photo-book"
      style={palettes[frame.track].vars}
      ref={dialog}
      aria-labelledby="book-heading"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
      onKeyDown={keydown}
    >
      <div className="book-inner">
        <div className="book-header">
          <h2 id="book-heading">
            <Icon name="film" size={21} /> Photo book
          </h2>
          <span className="count">
            {count} <span>/ {frames.length}</span>
          </span>
          {player.playing && !active && (
            <button
              className="book-pause"
              aria-label={'Pause ' + tracks[player.current].title}
              onClick={() => player.toggle()}
            >
              <Icon name="pause" size={15} />
              <span>{tracks[player.current].title}</span>
            </button>
          )}
          <button className="book-close" onClick={close} aria-label="Close photo book">
            <Icon name="close" size={21} />
          </button>
        </div>

        <div
          className="light-table"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return
            touch.current = { x: e.clientX, y: e.clientY }
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerCancel={() => {
            touch.current = null
          }}
          onPointerUp={(e) => {
            if (!touch.current || !e.isPrimary) return
            const dx = e.clientX - touch.current.x
            const dy = e.clientY - touch.current.y
            touch.current = null
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1)
          }}
        >
          <Photo key={frame.file} frame={frame} eager />
        </div>

        <div className="book-meta">
          <div className="book-caption" aria-live="polite" aria-atomic="true">
            <h3>{artist.name}</h3>
            <div>
              {frame.place}
              {frame.year ? ' · ' + frame.year : ''}
            </div>
            <div className="attribution">
              <a href={frame.source} target="_blank" rel="noreferrer">
                {frame.by} <Icon name="arrow" size={11} />
              </a>
              {frame.terms ? (
                <a href={frame.terms} target="_blank" rel="noreferrer">
                  {frame.license}
                </a>
              ) : frame.license !== 'Artist page' ? (
                <span>{frame.license}</span>
              ) : null}
            </div>
          </div>
          <div className="book-tools">
            <button
              className="book-play"
              aria-label={(active ? 'Pause ' : 'Play ') + artist.title}
              onClick={() => player.toggle(frame.track)}
            >
              <Icon name={active ? 'pause' : 'play'} size={16} />
              <span>{artist.title}</span>
            </button>
            <button className="book-prev" aria-label="Previous photo" onClick={() => step(-1)}>
              <Icon name="left" size={19} />
            </button>
            <button className="book-next" aria-label="Next photo" onClick={() => step(1)}>
              <Icon name="right" size={19} />
            </button>
          </div>
        </div>
        <div ref={strip} className="negatives" role="group" aria-label="Select a photo">
          {frames.map((p, i) => (
            <button
              key={p.file}
              aria-label={i + 1 + '. ' + tracks[p.track].name + ' · ' + p.place}
              aria-pressed={i === position}
              onClick={() => select(i)}
            >
              <Photo frame={p} eager decorative />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  )
}
