import { useRef, useLayoutEffect } from 'react'

// A horizontal gesture turns a page. Retain vertical scrolling and pinch
// zoom, and prevent a swipe over a button from also activating it.
export default function useGallerySwipe(step) {
  const surface = useRef(null)
  const start = useRef(null)
  const turned = useRef(false)
  useLayoutEffect(() => {
    const element = surface.current
    function move(event) {
      if (!event.cancelable || !start.current || event.touches.length !== 1) return
      const finger = event.touches[0]
      if (Math.abs(finger.clientX - start.current.x) > Math.abs(finger.clientY - start.current.y)) {
        event.preventDefault()
      }
    }
    element.addEventListener('touchmove', move, { passive: false })
    return () => element.removeEventListener('touchmove', move)
  }, [])
  return {
    ref: surface,
    onPointerDown(e) {
      start.current = null
      turned.current = false
      if (!e.isPrimary || e.button !== 0) return
      start.current = { x: e.clientX, y: e.clientY }
      // Capture on a button itself so a short tap still clicks it.
      const target = e.target.closest('button') ?? e.currentTarget
      target.setPointerCapture(e.pointerId)
    },
    onPointerCancel() {
      start.current = null
    },
    onPointerUp(e) {
      if (!start.current || !e.isPrimary) return
      const dx = e.clientX - start.current.x
      const dy = e.clientY - start.current.y
      start.current = null
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        turned.current = true
        step(dx < 0 ? 1 : -1)
      }
    },
    onClickCapture(e) {
      if (turned.current && e.detail > 0) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
  }
}
