import React, { useRef, useEffect } from 'react'
import { tracks, clock, total } from './tracks'
import Icon from './Icon'
import { useListening, Sync, Waveform, useTime, Scrubber } from './Player'

function IndexPlay({ track, close }) {
  const { player } = useListening()
  const active = player.current === track.index && player.playing
  return (
    <button
      className="index-play"
      aria-label={(active ? 'Pause ' : 'Play ') + track.title}
      onClick={() => {
        if (active) player.toggle()
        else {
          close?.()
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

function IndexRow({ track, close }) {
  const { player, chapter } = useListening()
  const loaded = track.index === player.current
  const active = loaded && player.playing
  const seconds = useTime(player, track.index)
  return (
    <li className={loaded ? 'selected' : ''}>
      <span aria-hidden="true" className="song-id">
        {active ? (
          <span className="equalizer">
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : (
          track.number
        )}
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
            {track.title} <span className="separator">/</span> {track.name}
          </span>
        </span>
        <Waveform small track={track} fill={(seconds / track.duration) * 100} />
        <time>{clock(track.duration)}</time>
        <Icon name="arrow" size={17} />
      </a>
    </li>
  )
}

export function TrackIndex({ close }) {
  return (
    <nav className="album-index" aria-label="Portfolio tracklist">
      <div className="index-heading">
        <h2 id={close ? 'queue-heading' : undefined}>Tracklist</h2>
        <span>
          {tracks.length} tracks <b>·</b> {Math.floor(total / 60)} min {Math.round(total % 60)} sec
        </span>
        {close && (
          <button className="close-queue" aria-label="Close tracklist" onClick={close}>
            <Icon name="close" />
          </button>
        )}
      </div>
      <ol className="songs">
        {tracks.map((track) => (
          <IndexRow key={track.section} track={track} close={close} />
        ))}
      </ol>
      <div className="index-footer">
        <Sync />
        <span>Choose a section or play its song.</span>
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
  const { player } = useListening()
  return (
    <section id="music" className="block">
      <Heading id="music">Record shelf</Heading>
      <p>
        Nine of my favorite artists across indie, rap, classical music and rock. Pick a record to
        hear it and jump to its section.
      </p>
      <div className="crate">
        {tracks.map((t) => {
          const active = player.playing && t.index === player.current
          return (
            <button
              key={t.section}
              onClick={() => (active ? player.toggle() : player.navigate(t.index, 'play'))}
              aria-label={active ? 'Pause ' + t.title : 'Play ' + t.title + ' and open ' + t.label}
            >
              <span>
                <img src={t.cover} alt="" loading="lazy" />
                <i>
                  <Icon name={active ? 'pause' : 'play'} size={22} />
                </i>
              </span>
              <strong>{t.name}</strong>
              <small>{t.title}</small>
            </button>
          )
        })}
      </div>
    </section>
  )
}
