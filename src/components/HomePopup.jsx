import { useCallback, useEffect, useRef, useState } from 'react'
import useScrollLock from '../hooks/useScrollLock'
import styles from './styles/homePopup.module.css'

// Announcement poster shown over the home page every time it loads. To change or retire it,
// swap the image below (or remove <HomePopup /> from Home.jsx).
const POSTER = {
  src: '/images/popup/natural-farming.webp',
  alt: 'State Level Stakeholders Meeting on Natural Farming – 22.12.2026 at 10.00 am, MTCA Auditorium',
}

const FADE_MS = 450 // keep in step with the transition time in homePopup.module.css

export default function HomePopup() {
  const [mounted, setMounted] = useState(true)
  // `visible` drives the CSS transition: false on the first paint, true a frame later (fade/scale in),
  // false again on close (fade/scale out) before the popup is removed.
  const [visible, setVisible] = useState(false)
  const timer = useRef(null)
  useScrollLock(mounted)

  useEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer.current)
    }
  }, [])

  const close = useCallback(() => {
    setVisible(false)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMounted(false), FADE_MS)
  }, [])

  useEffect(() => {
    if (!mounted) return undefined
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mounted, close])

  if (!mounted) return null

  return (
    <div
      className={`${styles.overlay} ${visible ? styles.visible : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Announcement"
      onClick={close}
    >
      <div className={styles.box} onClick={(e) => e.stopPropagation()}>
        <img src={POSTER.src} alt={POSTER.alt} className={styles.img} fetchPriority="high" />
        <button type="button" className={styles.close} aria-label="Close" onClick={close}>×</button>
      </div>
    </div>
  )
}
