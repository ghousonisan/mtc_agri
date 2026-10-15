import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import styles from './styles/tourSlider.module.css'

// Height steps from the Figma frames: the active photo is 600px tall, each step away shrinks by 100px.
const HEIGHTS = [600, 500, 400, 300, 200]
const RATIO = 923 / 600
const GAP = 40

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

  // Scale the whole strip down on narrow screens so the active photo always fits.
  const scale = Math.min(1, (width * 0.82) / (HEIGHTS[0] * RATIO))
  const gap = GAP * scale
  const sizes = photos.map((_, i) => {
    const h = HEIGHTS[Math.min(Math.abs(i - active), HEIGHTS.length - 1)] * scale
    return { h, w: h * RATIO }
  })
  const before = sizes.slice(0, active).reduce((sum, s) => sum + s.w + gap, 0)
  const offset = width / 2 - (before + sizes[active].w / 2)

  return (
    <div
      className={styles.slider}
      ref={trackRef}
      data-reveal="zoom"
      style={{ height: HEIGHTS[0] * scale }}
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
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  )
}
