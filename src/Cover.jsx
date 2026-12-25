import React from 'react'
import { files } from './content'
import Icon from './Icon'
import { Record } from './Record'
import { useListening } from './Player'
import { tracks } from './tracks'

export default function Cover({ preview }) {
  const { chapter: section, player, openQueue, compact } = useListening()
  // The mobile sleeve stays at the top of the page as the intro.
  const chapter = compact ? 0 : section
  const record = tracks[chapter]
  const intro = chapter === 0
  const disc = intro ? player.current : chapter
  const active = player.playing && player.current === disc
  return (
    <aside className="stage" aria-label="Album sleeve">
      <div className="deck">
        <Record
          index={chapter}
          player={player}
          browse={player.navigate}
          preview={compact ? null : preview}
        />
        <div className="album-title" key={record.section}>
          <h1 className={intro ? undefined : 'visually-hidden'}>Jelani Beaugris</h1>
          {intro ? (
            <p>Software engineer &amp; AI researcher</p>
          ) : (
            <>
              <p className="pressing">
                Track {record.number} / {record.label}
              </p>
              <div className="deck-name">{record.title}</div>
              <p>
                {record.name}
                {record.credit ? ' ' + record.credit : ''}
              </p>
            </>
          )}
        </div>
        <div className="deck-actions">
          <button className="btn listen" onClick={() => player.toggle(disc)}>
            <Icon key={active ? 'pause' : 'play'} name={active ? 'pause' : 'play'} size={17} />
            {active ? 'Pause' : intro && disc === 0 ? 'Play portfolio' : 'Play track'}
          </button>
          {intro ? (
            <a href={files[0].url} download>
              Résumé <Icon name="download" size={17} />
            </a>
          ) : (
            <button className="open-list" onClick={openQueue}>
              <Icon name="list" size={18} /> Tracklist
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}
