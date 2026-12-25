import React, { useState, useEffect, useRef } from 'react'
import { tracks, elisePeaks } from './tracks'
import { SongTitle } from './Rotation'
import Icon from './Icon'

// Only a user gesture starts a session. A missing recording leaves the current
// track alone, so the transport always names the audio that is actually loaded.
export function usePlayer(chapter) {
  const audio = useRef(null)
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [follow, setFollow] = useState(true)
  const [error, setError] = useState('')
  const [local, setLocal] = useState({})
  const library = useRef({})
  const mounted = useRef(false)
  const [volume, setVolume] = useState(0.6)
  const [muted, mute] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const requested = useRef(false)
  const timer = useRef()
  const src = local[current]?.url || tracks[current].src
  const hasAudio = (i) => Boolean(local[i] || tracks[i].src)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      clearTimeout(timer.current)
      for (const x of Object.values(library.current)) URL.revokeObjectURL(x.url)
    }
  }, [])
  useEffect(() => {
    audio.current.volume = volume
  }, [volume])
  function failed(message) {
    requested.current = false
    setError(message)
    setPlaying(false)
  }
  function start() {
    const el = audio.current
    requested.current = true
    setError('')
    const attempt = el.play()
    attempt?.catch((err) => {
      if (mounted.current && err.name !== 'AbortError' && requested.current)
        failed(
          err.name === 'NotAllowedError'
            ? 'Press play to continue.'
            : 'Cannot play this file. Try an MP3.',
        )
    })
  }
  useEffect(() => {
    const el = audio.current
    el.src = src
    setError('')
    if (requested.current) start()
  }, [src])
  function toggle(i = current) {
    clearTimeout(timer.current)
    if (!hasAudio(i)) return
    const el = audio.current
    if (i !== current) {
      requested.current = true
      setCurrent(i)
    } else if (!el.paused) {
      requested.current = false
      el.pause()
    } else {
      if (el.error) el.load()
      start()
    }
  }
  function attach(i, file) {
    if (
      file &&
      (!file.size ||
        (!file.type.startsWith('audio/') && !/\.(mp3|m4a|aac|wav|flac|ogg|opus)$/i.test(file.name)))
    ) {
      setError('Choose a valid audio file.')
      return
    }
    const next = { ...library.current }
    if (next[i]) {
      URL.revokeObjectURL(next[i].url)
      delete next[i]
    }
    if (file) next[i] = { url: URL.createObjectURL(file), name: file.name, file }
    library.current = next
    setLocal(next)
    if (i === current || (chapter === i && follow)) {
      requested.current = false
      audio.current.pause()
      setCurrent(file ? i : 0)
    }
  }
  // Ignore intermediate sections passed during a long smooth navigation.
  useEffect(() => {
    clearTimeout(timer.current)
    if (follow && hasAudio(chapter)) timer.current = setTimeout(() => setCurrent(chapter), 300)
    return () => clearTimeout(timer.current)
  }, [chapter, follow])
  function toggleFollow() {
    setFollow(!follow)
  }
  const other = tracks.map((t, i) => i).filter(hasAudio)
  function advance(direction) {
    const i = other[(other.indexOf(current) + direction + other.length) % other.length]
    setCurrent(i)
  }
  return {
    audio,
    current,
    playing,
    error,
    follow,
    toggleFollow,
    attach,
    local,
    hasAudio,
    toggle,
    volume,
    setVolume,
    muted,
    mute,
    repeat,
    setRepeat,
    advance,
    hasOther: other.length > 1,
    events: {
      onPlay: () => {
        requested.current = true
        setPlaying(true)
      },
      onPause: () => {
        setPlaying(false)
        if (audio.current?.paused) requested.current = false
      },
      onEnded: () => {
        requested.current = false
        setPlaying(false)
      },
      onError: () => failed('Cannot load this track. Try a different file.'),
    },
  }
}

function clock(s) {
  return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0')
}
function Scrubber({ audio, file }) {
  const [time, setTime] = useState(0)
  const [length, setLength] = useState(file ? 0 : 56.157)
  const [peaks, setPeaks] = useState(file ? null : elisePeaks)
  useEffect(() => {
    let stale = false
    if (!file || file.size > 32000000 || !window.AudioContext) return
    async function read() {
      const context = new AudioContext({ sampleRate: 16000 })
      try {
        const raw = await context.decodeAudioData(await file.arrayBuffer())
        const x = raw.getChannelData(0)
        const rms = Array.from({ length: 186 }, (_, i) => {
          let v = 0
          for (let j = Math.floor((i * x.length) / 186); j < ((i + 1) * x.length) / 186; j += 5)
            v += x[j] * x[j]
          return Math.sqrt(v)
        })
        const peak = Math.max(0.001, ...rms)
        if (!stale) setPeaks(rms.map((v) => Math.round(100 * Math.pow(v / peak, 0.67))))
      } finally {
        context.close()
      }
    }
    read().catch(() => {}) // Fall back to an ordinary seek bar if decoding is unavailable.
    return () => {
      stale = true
    }
  }, [file])
  useEffect(() => {
    const el = audio.current
    function update() {
      setTime(el.currentTime || 0)
    }
    function duration() {
      if (Number.isFinite(el.duration)) setLength(el.duration)
    }
    el.addEventListener('timeupdate', update)
    el.addEventListener('durationchange', duration)
    el.addEventListener('loadedmetadata', duration)
    return () => {
      el.removeEventListener('timeupdate', update)
      el.removeEventListener('durationchange', duration)
      el.removeEventListener('loadedmetadata', duration)
    }
  }, [audio])
  const fill = (length ? time / length : 0) * 100 + '%'
  return (
    <div className="timeline">
      <span>{clock(time)}</span>
      <div className="scrubber" style={{ '--progress': fill }}>
        {peaks ? (
          <svg aria-hidden="true" viewBox="0 0 744 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wave-progress" gradientUnits="userSpaceOnUse" x1="0" x2="744">
                <stop stopColor="var(--orange)" offset={fill} />
                <stop stopColor="#96958e" offset={fill} />
              </linearGradient>
            </defs>
            <g stroke="url(#wave-progress)" strokeWidth="2.4" strokeLinecap="round">
              {peaks.map((p, i) => (
                <path
                  key={i}
                  d={
                    'M' +
                    (i * 4 + 2) +
                    ' ' +
                    (50 - Math.max(2, p * 0.47)) +
                    'v' +
                    Math.max(4, p * 0.94)
                  }
                />
              ))}
            </g>
          </svg>
        ) : (
          <div className="flat-track" />
        )}
        <input
          aria-label="Seek"
          type="range"
          min={0}
          max={length || 1}
          step="0.1"
          value={time}
          disabled={!length}
          aria-valuetext={clock(time) + ' of ' + clock(length)}
          onChange={(e) => {
            const next = Number(e.target.value)
            audio.current.currentTime = next
            setTime(next)
          }}
        />
      </div>
      <span>{length ? clock(length) : '–:––'}</span>
    </div>
  )
}

export default function Player({ player, openQueue }) {
  const { audio, playing, current, volume, muted, local } = player
  const track = tracks[current]
  return (
    <aside className="player" aria-label="Audio player">
      <audio ref={audio} preload="metadata" muted={muted} loop={player.repeat} {...player.events} />
      <div className="player-inner wrap">
        <button
          className="current-song"
          onClick={openQueue}
          aria-label={'Tracklist. Current track is ' + track.title + ' by ' + track.name}
        >
          <img src={track.cover} alt="" width="52" height="52" />
          <SongTitle track={track} />
        </button>
        <div className="transport">
          {player.hasOther && (
            <button aria-label="Previous audio track" onClick={() => player.advance(-1)}>
              <Icon name="left" size={18} />
            </button>
          )}
          <button
            className="play"
            aria-label={(playing ? 'Pause ' : 'Play ') + track.title}
            title={(playing ? 'Pause ' : 'Play ') + track.title}
            onClick={() => player.toggle()}
          >
            <Icon name={playing ? 'pause' : 'play'} size={20} />
          </button>
          {player.hasOther && (
            <button aria-label="Next audio track" onClick={() => player.advance(1)}>
              <Icon name="right" size={18} />
            </button>
          )}
        </div>
        <Scrubber
          key={local[current]?.url || track.slug}
          audio={audio}
          file={local[current]?.file}
        />
        <div className="listening">
          <button
            aria-pressed={player.repeat}
            title="Repeat"
            aria-label="Repeat"
            onClick={() => player.setRepeat(!player.repeat)}
          >
            <Icon name="repeat" size={18} />
          </button>
          <button
            aria-label={muted || !volume ? 'Unmute' : 'Mute'}
            onClick={() => {
              if (!volume) player.setVolume(0.6)
              player.mute(volume ? !muted : false)
            }}
          >
            <Icon name={muted || !volume ? 'muted' : 'speaker'} size={20} />
          </button>
          <input
            aria-label="Volume"
            type="range"
            step=".01"
            min="0"
            max="1"
            value={muted ? 0 : volume}
            style={{ '--progress': (muted ? 0 : volume * 100) + '%' }}
            onChange={(e) => {
              player.setVolume(+e.target.value)
              player.mute(false)
            }}
          />
        </div>
        <button
          className="queue-open"
          aria-haspopup="dialog"
          aria-label="Open tracklist"
          onClick={openQueue}
        >
          <Icon name="list" size={20} />
          <span>Tracklist</span>
        </button>
        {player.error && (
          <div role="alert" className="play-error">
            {player.error}
          </div>
        )}
      </div>
    </aside>
  )
}
