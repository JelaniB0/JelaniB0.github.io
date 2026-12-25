import React, { useRef, useEffect, useState } from 'react'
import { tracks, clock, total } from './tracks'
import Icon from './Icon'
import { BookLink, Photo } from './PhotoBook'
import { leadPhoto } from './photos'
import { jackets } from './palettes'
import { ColorLink } from './ColorPicker'
import { useListening, Sync, Waveform, useTime, Scrubber } from './Player'

function IndexPlay({ track, close }) {
  const { player } = useListening()
  const active = player.current === track.index && player.playing
  return (
    <button
      className="index-play"
      aria-label={(active ? 'Pause ' : 'Play ') + track.title}
      title={(active ? 'Pause ' : 'Play ') + track.title}
      onClick={() => {
        if (!close || active) player.toggle(track.index)
        else {
          close()
          player.navigate(track.index, 'play')
        }
      }}
    >
      <img width="44" height="44" alt="" src={track.cover} />
      <span>
        <Icon name={active ? 'pause' : 'play'} size={18} />
      </span>
    </button>
  )
}

// Hover is silent. One play request on release avoids restarting the audio
// graph every time the pointer moves, including when picking a new song.
function TrackSeek({ track, bars }) {
  const { player } = useListening()
  const seconds = useTime(player, track.index)
  const [preview, show] = useState(null)
  const dragging = useRef(false)
  const at = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    return Math.min(
      track.duration,
      Math.max(0, ((e.clientX - box.left) / box.width) * track.duration),
    )
  }
  const value = preview ?? seconds
  const percent = Math.min((value / track.duration) * 100, 100)
  const start = (at) => player.cue(track.index, true, Math.min(at, track.duration - 0.5))
  return (
    <div className={'sample' + (preview !== null ? ' sampling' : '')}>
      <div className="sample-wave" style={{ '--position': percent + '%' }}>
        <Waveform bars={bars} track={track} fill={percent} />
        <input
          type="range"
          min="0"
          step="1"
          max={Math.floor(track.duration)}
          value={Math.floor(value)}
          aria-label={'Play ' + track.title + ' from selected time'}
          aria-valuetext={clock(value) + ' of ' + clock(track.duration)}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            show(at(e))
          }}
          onPointerMove={(e) => {
            if (e.isPrimary && (dragging.current || e.pointerType === 'mouse')) show(at(e))
          }}
          onPointerLeave={() => {
            if (!dragging.current) show(null)
          }}
          onPointerCancel={() => {
            dragging.current = false
            show(null)
          }}
          onPointerUp={(e) => {
            if (!e.isPrimary || !dragging.current) return
            dragging.current = false
            start(at(e))
            show(null)
          }}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault()
              player.toggle(track.index)
            }
          }}
          onChange={(e) => {
            if (!dragging.current) {
              show(null)
              start(Number(e.target.value))
            }
          }}
        />
      </div>
      <time aria-hidden="true">{clock(preview ?? (seconds > 0 ? seconds : track.duration))}</time>
    </div>
  )
}

// Read the playing track's four frequency bands from the shared analyser.
// Stop sampling whenever the meter leaves the viewport.
function LevelMeter() {
  const { player } = useListening()
  const ref = useRef(null)
  const { analyser, muted } = player
  useEffect(() => {
    const node = analyser.current
    if (!node || muted) return
    const element = ref.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const bins = new Uint8Array(node.frequencyBinCount)
    const bands = [60, 240, 820, 2300, 5800].map((hz) =>
      Math.round((hz * node.fftSize) / node.context.sampleRate),
    )
    let visible = false,
      frame = 0,
      previous = 0
    function render(now) {
      frame = requestAnimationFrame(render)
      if (now - previous < 50) return
      previous = now
      node.getByteFrequencyData(bins)
      for (let i = 0; i < element.children.length; i++) {
        let sum = 0
        for (let k = bands[i]; k < bands[i + 1]; k++) sum += bins[k]
        const power = sum / (bands[i + 1] - bands[i]) / 255
        element.children[i].style.setProperty('--level', Math.max(0.14, power ** 1.15))
      }
    }
    function sync() {
      cancelAnimationFrame(frame)
      if (visible && !motion.matches) frame = requestAnimationFrame(render)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(element)
    motion.addEventListener('change', sync)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      motion.removeEventListener('change', sync)
      for (const bar of element.children) bar.style.removeProperty('--level')
    }
  }, [analyser, muted])
  return (
    <span className="equalizer" ref={ref}>
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}

function TileProgress({ track }) {
  const { player } = useListening()
  const seconds = useTime(player, track.index)
  return (
    <span className="tile-progress" aria-hidden="true">
      <i style={{ transform: 'scaleX(' + Math.min(1, seconds / track.duration) + ')' }} />
    </span>
  )
}

function IndexRow({ track, close, preview, grid, bars }) {
  const { player, chapter, openBook, palettes } = useListening()
  const loaded = track.index === player.current
  const active = loaded && player.playing
  const frame = leadPhoto(track.index)
  const colors = palettes[track.index]
  return (
    <li
      className={loaded ? 'selected' : ''}
      style={{
        '--row': track.index,
        '--row-ink': colors.accent,
        '--row-color': colors.wave,
        '--row-print': colors.deck,
        '--row-light': colors.signal,
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') preview?.(track.index)
      }}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) preview?.(track.index, true)
      }}
    >
      {grid && <Photo frame={frame} decorative eager />}
      <span aria-hidden="true" className="song-id">
        {active ? <LevelMeter /> : track.number}
      </span>
      <IndexPlay track={track} close={close} />
      <a
        href={'#' + track.section}
        className="pick"
        aria-current={chapter === track.index ? 'location' : undefined}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
          e.preventDefault()
          close?.()
          player.navigate(track.index)
        }}
      >
        <span className="index-name">
          <strong>{track.label}</strong>
          <span>
            {grid ? (
              track.name
            ) : (
              <>
                {track.title} <span className="separator">/</span> {track.name}
              </>
            )}
          </span>
        </span>
        <Icon name="arrow" size={17} />
      </a>
      {!grid && !close && (
        <button
          className="index-shot"
          aria-label={'Open ' + track.name + ' in photo book'}
          aria-haspopup="dialog"
          onClick={() => openBook(frame.index)}
        >
          <Photo frame={frame} decorative eager />
          <span>
            <Icon name="expand" size={16} />
          </span>
        </button>
      )}
      {!grid && <TrackSeek track={track} bars={bars} />}
      {grid && loaded && <TileProgress track={track} />}
    </li>
  )
}

export function TrackIndex({ close, preview }) {
  const [grid, setGrid] = useState(false)
  const hover = useRef()
  const list = useRef(null)
  const [bars, setBars] = useState(34)
  // All rows in this list have the same waveform width. Keep the lines
  // distinct when the waveform moves below the title on narrow screens.
  useEffect(() => {
    if (grid) return
    const observer = new ResizeObserver(([entry]) => {
      const count = Math.round(entry.contentRect.width / 2.8)
      setBars(Math.max(16, Math.min(count, 120)))
    })
    observer.observe(list.current.querySelector('.sample-wave'))
    return () => observer.disconnect()
  }, [grid])
  useEffect(() => () => clearTimeout(hover.current), [])
  function peek(i, instant = false) {
    if (!preview) return
    clearTimeout(hover.current)
    if (i === null || instant) preview(i)
    else hover.current = setTimeout(() => preview(i), 125)
  }
  return (
    <nav className="album-index" aria-label="Portfolio tracklist">
      <div className="index-heading">
        <h2 id={close ? 'queue-heading' : undefined}>Tracklist</h2>
        <span>
          <span className="total-tracks">{tracks.length} tracks</span> <b>·</b>{' '}
          {Math.floor(total / 60)} min {Math.round(total % 60)} sec
        </span>
        {close ? (
          <button className="close-queue" aria-label="Close tracklist" onClick={close}>
            <Icon name="close" />
          </button>
        ) : (
          <div className="track-view" role="group" aria-label="Tracklist view">
            <button
              title="List view"
              aria-label="List view"
              aria-pressed={!grid}
              onClick={() => setGrid(false)}
            >
              <Icon name="rows" size={18} />
            </button>
            <button
              title="Photo view"
              aria-label="Photo view"
              aria-pressed={grid}
              onClick={() => setGrid(true)}
            >
              <Icon name="tiles" size={17} />
            </button>
          </div>
        )}
      </div>
      <ol
        ref={list}
        className={'songs ' + (grid ? 'photo-grid' : 'track-rows')}
        onPointerLeave={() => peek(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) peek(null)
        }}
      >
        {tracks.map((track) => (
          <IndexRow
            key={track.section}
            track={track}
            close={close}
            grid={grid}
            bars={bars}
            preview={preview ? peek : undefined}
          />
        ))}
      </ol>
      <div className="index-footer">
        <Sync />
        {!close && <ColorLink label />}
        {close ? <span>Choose a section or play its song.</span> : <BookLink />}
      </div>
    </nav>
  )
}

export function Tracklist({ close }) {
  const dialog = useRef()
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  function dismiss() {
    dialog.current.close()
    close()
  }
  return (
    <dialog
      ref={dialog}
      className="queue"
      aria-labelledby="queue-heading"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) dismiss()
      }}
    >
      <div className="queue-inner">
        <TrackIndex close={dismiss} />
      </div>
    </dialog>
  )
}

export function Cue({ section, position, label }) {
  const { player } = useListening()
  const track = tracks.find((t) => t.section === section)
  const at = track.cues[position]
  const seconds = useTime(player, track.index)
  const active =
    player.current === track.index &&
    player.playing &&
    seconds >= at &&
    seconds < (track.cues[position + 1] ?? Infinity)
  return (
    <button
      className={'cue' + (active ? ' active' : '')}
      aria-label={
        active
          ? 'Pause ' + track.title
          : 'Play ' + track.title + ' at ' + clock(at) + ' for ' + label
      }
      title={(active ? 'Pause ' : 'Play ') + track.title + ' · ' + clock(at)}
      onClick={() => (active ? player.toggle() : player.cue(track.index, true, at))}
    >
      <Icon name={active ? 'pause' : 'play'} size={12} />
      {clock(at)}
    </button>
  )
}

export function ChapterAudio({ index, detail = false }) {
  const { player } = useListening()
  const track = tracks[index]
  const active = player.playing && player.current === index
  return (
    <div className={'chapter-audio' + (detail ? ' compact' : '')}>
      <button
        className="track-play"
        aria-label={(active ? 'Pause ' : 'Play ') + track.title}
        onClick={() => player.toggle(index)}
      >
        <img alt="" width="46" height="46" src={track.cover} />
        <Icon name={active ? 'pause' : 'play'} size={19} />
      </button>
      <a
        className="credit"
        href={track.url}
        target="_blank"
        rel="noreferrer"
        aria-label={track.title + ' on Apple Music'}
      >
        <strong>
          {track.title} <Icon name="arrow" size={13} />
        </strong>
        <span>{track.name}</span>
      </a>
      <Scrubber
        index={index}
        markers={['research', 'projects', 'experience', 'documents'].includes(track.section)}
      />
    </div>
  )
}

export default function Rotation({ Heading }) {
  const { player, openBook } = useListening()
  const [view, setView] = useState('On rotation')
  const photos = view === 'Artist photos'
  const more = view === 'More albums'
  return (
    <section id="music" className="block">
      <Heading id="music">Record shelf</Heading>
      <p>
        Nine of my favorite artists across indie, rap, classical music and rock.{' '}
        {more
          ? 'Select an album to open it in Apple Music.'
          : photos
            ? 'Pick a portrait to open the photo book.'
            : 'Pick a record to hear it and jump to its section.'}
      </p>
      <div className="filters shelf-views" role="group" aria-label="Browse the record shelf">
        {['On rotation', 'More albums', 'Artist photos'].map((name) => (
          <button key={name} aria-pressed={view === name} onClick={() => setView(name)}>
            {name}
          </button>
        ))}
      </div>
      {more ? (
        <div className="crate companion-albums">
          {tracks.map((track) =>
            jackets[track.index].slice(1).map(({ title, cover, url }) => (
              <a href={url} key={cover} target="_blank" rel="noreferrer">
                <img loading="lazy" alt="" src={cover} />
                <strong>
                  {title} <Icon name="arrow" size={13} />
                </strong>
                <small>{track.name}</small>
              </a>
            )),
          )}
        </div>
      ) : (
        <div className="crate">
          {tracks.map((t) => {
            const active = player.playing && t.index === player.current
            return (
              <button
                key={t.section}
                onClick={() =>
                  photos
                    ? openBook(leadPhoto(t.index).index)
                    : active
                      ? player.toggle()
                      : player.navigate(t.index, 'play')
                }
                aria-label={
                  photos
                    ? 'View ' + t.name + ' in photo book'
                    : active
                      ? 'Pause ' + t.title
                      : 'Play ' + t.title + ' and open ' + t.label
                }
              >
                <span>
                  {photos ? (
                    <Photo frame={leadPhoto(t.index)} decorative />
                  ) : (
                    <img src={t.cover} alt="" loading="lazy" />
                  )}
                  <i>
                    <Icon name={photos ? 'expand' : active ? 'pause' : 'play'} size={22} />
                  </i>
                </span>
                <strong>{t.name}</strong>
                <small>{t.title}</small>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}
