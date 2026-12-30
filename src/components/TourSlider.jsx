import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import styles from './styles/tourSlider.module.css'

// Height steps from the Figma frames: the active photo is 600px tall, each step away shrinks by 100px.
const HEIGHTS = [600, 500, 400, 300, 200]
const RATIO = 923 / 600
const GAP = 40

// Phone frames: a 182px active photo, neighbours at 117px and a 20px gap; narrower than this uses them.
const COMPACT_BELOW = 600
const COMPACT_HEIGHTS = [182, 117, 90, 70, 50]
const COMPACT_GAP = 20

// Coverflow-style slider: the active photo sits centred and its neighbours step down in size.
export default function TourSlider({ photos, interval = 4000 }) {
  const trackRef = useRef(null)
  const [width, setWidth] = useState(1280)
  const [active, setActive] = useState(Math.floor(photos.length / 2))
  const [paused, setPaused] = useState(false)

  useLayoutEffect(() => {
    const el = trackRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setActive((a) => (a + 1) % photos.length), interval)
    return () => clearInterval(t)
  }, [paused, photos.length, interval])

  // Scale the whole strip down on mid-size screens so the active photo always fits.
  const compact = width < COMPACT_BELOW
  const steps = compact ? COMPACT_HEIGHTS : HEIGHTS
  const scale = compact ? 1 : Math.min(1, (width * 0.82) / (HEIGHTS[0] * RATIO))
  const gap = compact ? COMPACT_GAP : GAP * scale
  const sizes = photos.map((_, i) => {
    const h = steps[Math.min(Math.abs(i - active), steps.length - 1)] * scale
    return { h, w: h * RATIO }
  })
  const before = sizes.slice(0, active).reduce((sum, s) => sum + s.w + gap, 0)
  const offset = width / 2 - (before + sizes[active].w / 2)

  return (
    <div
      className={styles.slider}
      ref={trackRef}
      data-reveal="zoom"
      style={{ height: steps[0] * scale }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.track} style={{ gap, transform: `translateX(${offset}px)` }}>
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            className={`${styles.slide} ${i === active ? styles.active : ''}`}
            style={{ width: sizes[i].w, height: sizes[i].h }}
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === active}
          >
            <img src={src} alt={`Educational tour photo ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  )
}
