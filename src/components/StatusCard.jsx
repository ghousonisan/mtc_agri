import { useEffect, useRef } from 'react'
import useScrollLock from '../hooks/useScrollLock'
import styles from './styles/statusCard.module.css'

// Result popup shown after a form is submitted, as in the Figma "Frame 2238" (success) and "Frame 2239" (failed) cards.
const VARIANTS = {
  success: { icon: '/icons/status-success.svg', title: 'Enquire Successfully Submitted', action: 'Continue' },
  failed: { icon: '/icons/status-failed.svg', title: 'Your Enquire Has Been Failed', action: 'Try Again' },
}

// `onAction` runs for the main button (Continue / Try Again); `onClose` for the × button, Escape and backdrop clicks.
export default function StatusCard({ status, onAction, onClose }) {
  const actionRef = useRef(null)
  const { icon, title, action } = VARIANTS[status]
  useScrollLock()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    actionRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.card} role="alertdialog" aria-modal="true" aria-labelledby="status-title">
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          <img src="/icons/status-close.svg" alt="" width="14.4" height="14.4" />
        </button>

        <div className={styles.art} aria-hidden="true">
          <img src="/icons/status-confetti.svg" alt="" className={styles.confetti} width="230" height="238" />
          <img src={icon} alt="" className={styles.icon} width="144" height="144" />
        </div>

        <h2 id="status-title" className={styles.title}>{title}</h2>
        <button type="button" ref={actionRef} className={styles.action} onClick={onAction}>{action}</button>
      </div>
    </div>
  )
}
