import React, { useEffect, useRef } from 'react'
import { useListening } from './Player'

// A printed set of parallel curves at rest. While listening, bass and midrange
// from the same playback graph bend the two exposed ends of the lines.
export default function Grooves({ index, player }) {
  const canvas = useRef(null)
  const palette = useListening().palettes[index].inks
  const { analyser, playing, muted, level } = player
  const audible = playing && !muted && level > 0
  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    if (!ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const node = analyser.current
    const bins = node && new Uint8Array(node.frequencyBinCount)
    let width = 0,
      height = 0,
      visible = false,
      id = 0,
      last = 0,
      low = 0,
      mid = 0
    function band(minHz, maxHz) {
      const hz = node.context.sampleRate / node.fftSize
      const first = Math.max(1, Math.floor(minHz / hz))
      const last = Math.min(bins.length, Math.ceil(maxHz / hz))
      let total = 0
      for (let i = first; i < last; i++) total += bins[i]
      return total / ((last - first) * 255)
    }
    function paint(time = 0) {
      if (!width || !height) return
      const live = visible && audible && node && !motion.matches && !document.hidden
      if (live) {
        id = requestAnimationFrame(paint)
        if (time && time - last < 1000 / 32) return
        last = time
        node.getByteFrequencyData(bins)
        low += (band(40, 220) - low) * 0.24
        mid += (band(340, 2900) - mid) * 0.2
      } else {
        low = mid = 0
      }

      const swell = live ? Math.sin(time * 0.0015) * 0.045 : 0
      const left = 0.59 + low * 0.15 + swell
      const right = 0.38 - mid * 0.18 + swell
      ctx.clearRect(0, 0, width, height)
      // Each pair uses the same ink, with a narrow gap of unprinted paper.
      for (let i = 0; i < 8; i++) {
        const t = (i - 3.5) / 7
        const rise = t * (0.2 + low * 0.12)
        const fall = t * (0.2 + mid * 0.17)
        ctx.beginPath()
        ctx.moveTo(-2, height * (left + rise))
        ctx.bezierCurveTo(
          width * 0.13,
          height * (left + rise - 0.015),
          width * 0.18,
          height * (0.18 + rise - swell),
          width * 0.49,
          height * (0.47 + t * 0.08),
        )
        ctx.bezierCurveTo(
          width * 0.73,
          height * (0.81 + fall + swell),
          width * 0.82,
          height * (right + fall + 0.01),
          width + 2,
          height * (right + fall),
        )
        ctx.lineWidth = height * (i % 2 ? 0.009 : 0.019)
        ctx.strokeStyle = palette[Math.floor(i / 2)]
        ctx.stroke()
      }
    }
    function refresh() {
      cancelAnimationFrame(id)
      last = 0
      paint()
    }
    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      height = entry.contentRect.height
      const ratio = Math.min(devicePixelRatio, 2)
      el.width = Math.round(width * ratio)
      el.height = Math.round(height * ratio)
      if (width && height) ctx.setTransform(el.width / width, 0, 0, el.height / height, 0, 0)
      refresh()
    })
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    resize.observe(el)
    visibility.observe(el)
    motion.addEventListener('change', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      cancelAnimationFrame(id)
      resize.disconnect()
      visibility.disconnect()
      motion.removeEventListener('change', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [palette, audible, analyser])
  return <canvas className="sound-lines" ref={canvas} aria-hidden="true" />
}
