import React, { useRef, useEffect, useState } from 'react'
import { tracks, scoreUrl } from './tracks'
import Icon from './Icon'

export function SongTitle({ track }) {
  return (
    <span className="song-title">
      <strong>{track.title}</strong>
      <span>
        {track.name}
        {track.credit && track.section !== 'home' ? ' ' + track.credit : ''}
      </span>
    </span>
  )
}

function Songs({ featured, browse, player, settings = false, edit = false }) {
  return (
    <ol className="songs">
      {tracks.map((track, i) => {
        const available = player.hasAudio(i)
        const active = player.current === i && player.playing
        const local = player.local[i]
        return (
          <li key={track.slug} className={featured === i ? 'selected' : ''}>
            <button
              type="button"
              className="pick"
              aria-pressed={featured === i}
              onClick={() => browse(i)}
              aria-label={'Show ' + track.title + ' sleeve by ' + track.name}
            >
              <span className="song-id">{track.number}</span>
              <img width="48" height="48" loading="lazy" src={track.cover} alt="" />
              <SongTitle track={track} />
            </button>
            {edit ? (
              <label className="attach">
                <input
                  type="file"
                  className="visually-hidden"
                  aria-label={'Choose audio file for ' + track.title}
                  accept="audio/*,.m4a,.mp3,.wav,.flac,.ogg"
                  onChange={(e) => {
                    if (e.target.files[0]) player.attach(i, e.target.files[0])
                    e.target.value = ''
                  }}
                />
                {local ? 'Replace' : 'Add file'}
              </label>
            ) : (
              <>
                {available && (
                  <button
                    className="play-small"
                    aria-label={(active ? 'Pause ' : 'Play ') + track.title}
                    onClick={() => player.toggle(i)}
                  >
                    <Icon name={active ? 'pause' : 'play'} size={15} />
                  </button>
                )}
                <a
                  className="song-link"
                  href={track.url}
                  target="_blank"
                  rel="noreferrer"
                  title="Open in Apple Music"
                  aria-label={'Open ' + track.title + ' in Apple Music'}
                >
                  <Icon name="arrow" size={18} />
                </a>
              </>
            )}
            {edit && local && (
              <button
                className="remove"
                aria-label={'Remove local ' + track.title}
                onClick={() => player.attach(i, null)}
              >
                <Icon name="close" size={15} />
              </button>
            )}
            {settings && edit && local && <small className="filename">{local.name}</small>}
          </li>
        )
      })}
    </ol>
  )
}

export function Tracklist({ close, featured, browse, player }) {
  const dialog = useRef()
  const [edit, setEdit] = useState(false)
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      className="queue"
      aria-labelledby="queue-heading"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="queue-inner">
        <div className="dialogbar">
          <h2 id="queue-heading">Tracklist</h2>
          <button type="button" aria-label="Close tracklist" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <div className="options">
          <button role="switch" aria-checked={player.follow} onClick={player.toggleFollow}>
            <span className="switch" />
            Follow scroll
          </button>
          <button aria-pressed={edit} onClick={() => setEdit(!edit)}>
            <Icon name="folder" size={17} />
            {edit ? 'Done' : 'Local files'}
          </button>
        </div>
        <p>
          {edit
            ? 'Choose a recording for any track. Files stay in this tab and disappear when you reload.'
            : player.follow
              ? 'The record changes with each section. Audio keeps playing until the next song with a local recording.'
              : 'Scroll without changing the audio. Use the play buttons to choose a local track.'}
        </p>
        <Songs
          {...{ featured, player, edit }}
          browse={(i) => {
            browse(i)
            close()
          }}
          settings
        />
        <div className="queue-note">
          <p>Arrows open Apple Music. The play button uses audio available here.</p>
          <p>
            Für Elise · Opening theme from the{' '}
            <a href={scoreUrl} target="_blank" rel="noreferrer">
              1867 edition
            </a>
            , rendered with{' '}
            <a href="https://theremin.music.uiowa.edu/MIS.html" target="_blank" rel="noreferrer">
              University of Iowa piano samples
            </a>
            .
          </p>
        </div>
      </div>
    </dialog>
  )
}

export default function Rotation({ featured, browse, player, Heading }) {
  return (
    <section id="music" className="block">
      <Heading id="music">On rotation</Heading>
      <p>My picks across indie, rap, classical music and rock. Each section has its own record.</p>
      <Songs {...{ featured, browse, player }} />
    </section>
  )
}
