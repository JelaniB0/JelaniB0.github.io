import React, { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import Icon from './Icon'
import { palettes } from './palettes'
import { tracks, clock } from './tracks'

export const Listening = createContext(null)
export const useListening = () => useContext(Listening)

// One media element stays mounted through track, scroll, and case study changes.
// Gain is applied downstream of the original MP3, only after a listening gesture.
export function usePlayer(chapter, jump) {
  const audio = useRef(null)
  const mixer = useRef(null)
  const analyser = useRef(null)
  const volume = useRef(0.64)
  const [level, setLevel] = useState(volume.current)
  const [muted, setMuted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [follow, setFollow] = useState(true)
  const [repeat, setRepeat] = useState(false)
  const [error, setError] = useState('')
  const state = useRef({ index: 0, want: false, position: tracks.map(() => 0), sequence: 0 })
  const pending = useRef()
  const transition = useRef()

  function mix(i, fade = false) {
    const el = audio.current
    const graph = mixer.current
    if (!graph) {
      el.volume = volume.current
      return
    }
    const { ctx, gain } = graph
    const correction = Math.max(-11, Math.min(12, -17 - tracks[i].lufs))
    const target = volume.current * Math.pow(10, correction / 20)
    const now = ctx.currentTime
    gain.gain.cancelScheduledValues(now)
    gain.gain.setValueAtTime(fade ? 0 : gain.gain.value, now)
    gain.gain.linearRampToValueAtTime(target, now + (fade ? 0.23 : 0.04))
  }
  function enable() {
    if (!mixer.current && window.AudioContext) {
      try {
        const ctx = new AudioContext()
        const gain = ctx.createGain()
        const limiter = ctx.createDynamicsCompressor()
        limiter.threshold.value = -3
        limiter.knee.value = 3
        limiter.ratio.value = 16
        limiter.attack.value = 0.003
        limiter.release.value = 0.18
        gain.connect(limiter).connect(ctx.destination)
        ctx.createMediaElementSource(audio.current).connect(gain)
        mixer.current = { ctx, gain }
        audio.current.volume = 1
        // A parallel analysis tap leaves the audible signal path untouched.
        if (ctx.createAnalyser) {
          const meter = ctx.createAnalyser()
          meter.fftSize = 1024
          meter.smoothingTimeConstant = 0.74
          meter.minDecibels = -78
          meter.maxDecibels = -20
          limiter.connect(meter)
          analyser.current = meter
        }
      } catch {
        /* Native media playback is the fallback. */
      }
    }
    const ctx = mixer.current?.ctx
    if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {})
  }
  function fail() {
    state.current.want = false
    setPlaying(false)
    setError('Playback stopped. Press play to retry.')
  }
  function cue(index, play, at) {
    clearTimeout(pending.current)
    clearTimeout(transition.current)
    const s = state.current
    const el = audio.current
    const change = s.index !== index
    const id = ++s.sequence
    const wasPlaying = !el.paused
    s.want = play
    setError('')
    if (play) enable()
    function load() {
      if (id !== s.sequence) return
      if (change) {
        s.position[s.index] = el.ended ? 0 : el.currentTime
        s.index = index
        el.src = tracks[index].src
        setCurrent(index)
      } else if (el.error) el.load()
      if (change || at !== undefined) {
        const seek = at ?? s.position[index]
        el.currentTime = seek > tracks[index].duration - 0.2 ? 0 : seek
      }
      mix(index, change)
      if (play) {
        el.play().catch((e) => {
          if (e.name !== 'AbortError' && s.sequence === id) fail()
        })
      } else {
        el.pause()
        setPlaying(false)
      }
    }
    if (change && wasPlaying && play && mixer.current) {
      const { ctx, gain } = mixer.current
      const t = ctx.currentTime
      gain.gain.cancelScheduledValues(t)
      gain.gain.setValueAtTime(gain.gain.value, t)
      gain.gain.linearRampToValueAtTime(0, t + 0.095)
      transition.current = setTimeout(load, 100)
    } else load()
  }
  function toggle(index = state.current.index) {
    cue(index, index !== state.current.index || !state.current.want)
  }
  function navigate(i, action = 'open') {
    const index = (i + tracks.length) % tracks.length
    if (action === 'play') cue(index, true)
    else if (follow) cue(index, state.current.want)
    jump(index)
  }
  function advance(direction) {
    const i = (state.current.index + direction + tracks.length) % tracks.length
    cue(i, state.current.want, 0)
    if (follow) jump(i)
  }
  function adjust(value) {
    volume.current = value
    setLevel(value)
    setMuted(false)
    mix(state.current.index)
  }
  useEffect(() => {
    const el = audio.current
    el.src = tracks[0].src
    return () => {
      clearTimeout(pending.current)
      clearTimeout(transition.current)
      el.pause()
      mixer.current?.ctx.close()
    }
  }, [])
  useEffect(() => {
    clearTimeout(pending.current)
    if (follow)
      pending.current = setTimeout(() => {
        if (chapter !== state.current.index) cue(chapter, state.current.want)
      }, 220)
    return () => clearTimeout(pending.current)
  }, [chapter, follow])

  return {
    audio,
    analyser,
    current,
    playing,
    follow,
    setFollow,
    repeat,
    setRepeat,
    level,
    adjust,
    muted,
    mute: () => {
      if (!level) adjust(0.64)
      else setMuted(!muted)
    },
    toggle,
    cue,
    advance,
    navigate,
    error,
    events: {
      onPlay: () => {
        state.current.want = true
        setPlaying(true)
      },
      onPause: () => {
        if (audio.current?.paused && !audio.current.ended) {
          state.current.want = false
          setPlaying(false)
        }
      },
      onPlaying: () => mix(state.current.index),
      onEnded: () => {
        const i = state.current.index
        if (i === tracks.length - 1) {
          state.current.want = false
          setPlaying(false)
          return
        }
        // An automatic track change never pulls someone out of an article.
        cue(i + 1, true, 0)
      },
      onError: fail,
    },
  }
}

export function useTime(player, index) {
  const [point, setPoint] = useState({ index, seconds: 0 })
  useEffect(() => {
    if (index !== player.current) return
    const el = player.audio.current
    const update = () => setPoint({ index, seconds: el.currentTime })
    update()
    el.addEventListener('timeupdate', update)
    el.addEventListener('seeked', update)
    return () => {
      el.removeEventListener('timeupdate', update)
      el.removeEventListener('seeked', update)
    }
  }, [index, player.current, player.audio])
  return index === player.current && point.index === index ? point.seconds : 0
}

export function Waveform({ track, fill = 0, bars: count = track.peaks.length }) {
  const id = useId()
  const bars = React.useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const level = track.peaks[Math.floor((i * track.peaks.length) / count)]
        const h = Math.max(3, level * 0.94)
        return 'M' + (i * 4 + 2) + ' ' + (50 - h / 2) + 'v' + h
      }).join(''),
    [count, track],
  )
  return (
    <svg
      className="wave"
      aria-hidden="true"
      viewBox={'0 0 ' + count * 4 + ' 100'}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2={count * 4}>
          <stop stopColor="var(--orange)" offset={fill + '%'} />
          <stop stopColor="currentColor" offset={fill + '%'} />
        </linearGradient>
      </defs>
      <path
        d={bars}
        stroke={'url(#' + id + ')'}
        strokeWidth={count < track.peaks.length ? 2 : 2.5}
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Scrubber({ index, markers = false }) {
  const { player } = useListening()
  const track = tracks[index]
  const seconds = useTime(player, index)
  const percent = Math.min((seconds / track.duration) * 100, 100)
  return (
    <div className="timeline">
      <span>{clock(seconds)}</span>
      <div className="scrubber" style={{ '--progress': percent + '%' }}>
        <Waveform track={track} fill={percent} />
        {markers &&
          track.cues
            .slice(1)
            .map((t) => (
              <i key={t} className="point" style={{ left: (t / track.duration) * 100 + '%' }} />
            ))}
        <input
          aria-label={'Seek in ' + track.title}
          type="range"
          min="0"
          step="0.1"
          max={track.duration}
          value={seconds}
          aria-valuetext={clock(seconds) + ' of ' + clock(track.duration)}
          onChange={(e) => {
            const time = Number(e.target.value)
            if (player.current === index) player.audio.current.currentTime = time
            else player.cue(index, player.playing, time)
          }}
        />
      </div>
      <span>{clock(track.duration)}</span>
    </div>
  )
}

export function Sync() {
  const { player } = useListening()
  return (
    <button
      className="sync"
      role="switch"
      aria-checked={player.follow}
      title="Change tracks when you scroll to a new section"
      onClick={() => player.setFollow(!player.follow)}
    >
      <span className="switch" />
      Follow scroll
    </button>
  )
}

export default function Player() {
  const { player, openQueue } = useListening()
  const { playing, current, level, muted } = player
  const track = tracks[current]
  return (
    <aside className="player" style={palettes[current].vars} aria-label="Audio player">
      <audio
        ref={player.audio}
        preload="none"
        muted={muted}
        loop={player.repeat}
        {...player.events}
      />
      <div className="player-inner wrap">
        <div className="current-song">
          <img src={track.cover} alt="" width="50" height="50" />
          <button
            className="song-title"
            onClick={() => player.navigate(current)}
            aria-label={'Go to ' + track.label + ' — ' + track.title + ' by ' + track.name}
          >
            <strong>{track.title}</strong>
            <span>{track.name}</span>
          </button>
        </div>
        <div className="transport">
          <button aria-label="Previous track" onClick={() => player.advance(-1)}>
            <Icon name="prev" size={20} />
          </button>
          <button
            className="play"
            aria-label={(playing ? 'Pause ' : 'Play ') + track.title}
            onClick={() => player.toggle()}
          >
            <Icon key={playing ? 'pause' : 'play'} name={playing ? 'pause' : 'play'} size={20} />
          </button>
          <button aria-label="Next track" onClick={() => player.advance(1)}>
            <Icon name="next" size={20} />
          </button>
        </div>
        <Scrubber index={current} />
        <div className="listening">
          <button
            aria-pressed={player.repeat}
            title="Repeat track"
            aria-label="Repeat track"
            onClick={() => player.setRepeat(!player.repeat)}
          >
            <Icon name="repeat" size={18} />
          </button>
          <button aria-label={muted || !level ? 'Unmute' : 'Mute'} onClick={player.mute}>
            <Icon name={muted || !level ? 'muted' : 'speaker'} size={20} />
          </button>
          <input
            aria-label="Volume"
            type="range"
            step=".01"
            min="0"
            max="1"
            value={muted ? 0 : level}
            style={{ '--progress': (muted ? 0 : level * 100) + '%' }}
            onChange={(e) => player.adjust(+e.target.value)}
          />
        </div>
        <button
          className="queue-open"
          aria-haspopup="dialog"
          aria-label="Open tracklist"
          onClick={openQueue}
        >
          <Icon name="list" size={21} />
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
