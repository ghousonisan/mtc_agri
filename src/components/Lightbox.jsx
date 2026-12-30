import { useEffect, useState } from 'react'
import useScrollLock from '../hooks/useScrollLock'
import styles from './styles/lightbox.module.css'

// Full-screen photo viewer with keyboard navigation (Esc, ←, →).
export default function Lightbox({ photos, index, onClose }) {
  const [i, setI] = useState(index)
  const go = (d) => setI((cur) => (cur + d + photos.length) % photos.length)
  useScrollLock()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setI((cur) => (cur + 1) % photos.length)
      if (e.key === 'ArrowLeft') setI((cur) => (cur - 1 + photos.length) % photos.length)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
    }
  }, [photos.length, onClose])

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" onClick={onClose}>
      <img src={photos[i]} alt={`Gallery photo ${i + 1} of ${photos.length}`} className={styles.img} onClick={(e) => e.stopPropagation()} />
      <button type="button" className={`${styles.nav} ${styles.prev}`} aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1) }}>‹</button>
      <button type="button" className={`${styles.nav} ${styles.next}`} aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1) }}>›</button>
      <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>×</button>
      <span className={styles.counter}>{i + 1} / {photos.length}</span>
    </div>
  )
}
