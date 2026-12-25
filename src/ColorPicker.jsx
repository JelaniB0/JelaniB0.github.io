import React, { useLayoutEffect, useRef } from 'react'
import { useListening } from './Player'
import { jackets } from './palettes'
import { tracks } from './tracks'
import Icon from './Icon'
import useGallerySwipe from './useGallerySwipe'

export function ColorLink({ index, label = false }) {
  const { player, openColors, choices } = useListening()
  const artist = index ?? player.current
  const selected = choices[artist]
  const name = 'Cover colors for ' + tracks[artist].name
  return (
    <button
      type="button"
      className={'color-link' + (label ? ' labeled' : '')}
      aria-label={name}
      title={name}
      aria-haspopup="dialog"
      onClick={() => openColors(artist)}
    >
      <span className="jacket-fan" aria-hidden="true">
        {jackets[artist].map(({ cover }, i) => (
          <img
            key={cover}
            src={cover}
            alt=""
            loading={label ? 'eager' : 'lazy'}
            data-front={i === selected}
            draggable="false"
          />
        ))}
      </span>
      {label && <span>Cover colors</span>}
      <Icon name="arrow" size={15} />
    </button>
  )
}

export default function ColorPicker({ index, choose, close }) {
  const { choices, openColors } = useListening()
  const dialog = useRef(null)
  const track = tracks[index]
  const selected = choices[index]
  const release = jackets[index][selected]
  const browse = (step) => openColors((index + step + tracks.length) % tracks.length)
  const swipe = useGallerySwipe(browse)
  useLayoutEffect(() => {
    const panel = dialog.current
    panel.showModal()
    panel.querySelector('.color-close').focus({ preventScroll: true })
    return () => panel.close()
  }, [])
  function onKeyDown(e) {
    if (e.metaKey || e.altKey || e.ctrlKey) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      browse(e.key === 'ArrowLeft' ? -1 : 1)
    }
  }
  return (
    <dialog
      className="color-picker"
      ref={dialog}
      aria-labelledby="colors-title"
      onKeyDown={onKeyDown}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="color-sheet">
        <div className="color-toolbar">
          <Icon name="swatches" size={22} />
          <h2 id="colors-title">Cover colors</h2>
          <span>
            {track.number} / {String(tracks.length).padStart(2, '0')}
          </span>
          <button className="color-close" aria-label="Close cover colors" onClick={close}>
            <Icon name="close" size={17} />
          </button>
        </div>
        <div className="color-artist">
          <button aria-label="Previous artist" onClick={() => browse(-1)}>
            <Icon name="left" />
          </button>
          <div aria-live="polite" aria-atomic="true">
            <h3>{track.name}</h3>
            <p>
              Choose a cover to set the colors for <strong>{track.title}</strong>.
            </p>
          </div>
          <button aria-label="Next artist" onClick={() => browse(1)}>
            <Icon name="right" />
          </button>
        </div>
        <div
          className="color-options"
          role="group"
          aria-label={'Cover colors for ' + track.name}
          {...swipe}
        >
          {jackets[index].map(({ title, cover, palette }, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={selected === i}
              aria-label={'Use colors from ' + title}
              onClick={() => choose(index, i)}
            >
              <span className="art-square">
                <img src={cover} alt="" draggable="false" />
                {selected === i && (
                  <span className="color-check">
                    <Icon name="check" size={17} />
                  </span>
                )}
              </span>
              <span className="ink-sample" aria-hidden="true">
                {palette.inks.map((color) => (
                  <i key={color} style={{ backgroundColor: color }} />
                ))}
              </span>
              <span className="color-album">{title}</span>
            </button>
          ))}
        </div>
        <div className="color-bottom">
          <a
            href={release.url}
            target="_blank"
            rel="noreferrer"
            aria-label={release.title + ' on Apple Music'}
          >
            View on Apple Music <Icon name="arrow" size={14} />
          </a>
          <button className="btn" onClick={close}>
            Done
            <Icon name="check" size={16} />
          </button>
        </div>
      </div>
    </dialog>
  )
}
