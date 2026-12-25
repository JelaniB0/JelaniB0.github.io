import React from 'react'
import { files } from './content'
import Icon from './Icon'
import { Record } from './Record'
import { useListening } from './Player'
import { tracks } from './tracks'

export default function Cover() {
  const { chapter, player, openQueue } = useListening()
  const record = tracks[chapter]
  const intro = chapter === 0
  const active = player.playing && player.current === chapter
  return (
    <aside className="stage" style={{ '--deck': record.paper }} aria-label="Album sleeve">
      <div className="deck">
        <Record index={chapter} player={player} browse={player.navigate} />
        <div className="album-title">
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
          <button className="btn listen" onClick={() => player.toggle(chapter)}>
            <Icon name={active ? 'pause' : 'play'} size={17} />
            {active ? 'Pause' : intro ? 'Play portfolio' : 'Play track'}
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
