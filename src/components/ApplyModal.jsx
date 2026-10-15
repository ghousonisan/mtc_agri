import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ApplyContext } from '../context/apply'
import { mailtoHref } from '../data/contact'
import styles from './styles/applyModal.module.css'

const PROGRAMS = ['Agriculture', 'Horticulture']

function ApplyForm({ onClose }) {
  const [sent, setSent] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.querySelector('input')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    delete data.consent
    data.Mobile = `${data.Code} ${data.Mobile}`
    delete data.Code
    window.location.href = mailtoHref(`Admission application 2026 - ${data.Name}`, data)
    setSent(true)
  }

  return (
    <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="apply-title" ref={dialogRef}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          <img src="/icons/close.svg" alt="" width="24" height="24" />
        </button>

        <div className={styles.head}>
          <h2 id="apply-title">Admissions Open 2026</h2>
          <p>College of Agriculture Applications - 2026</p>
        </div>

        {sent ? (
          <div className={styles.done}>
            <p>Thank you! Your email app has opened with your application details — please send the email to complete your registration.</p>
            <button type="button" className={styles.submit} onClick={onClose}>Close</button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input name="Name" required placeholder="Enter your name *" autoComplete="name" aria-label="Name" />
            <input name="Email" type="email" required placeholder="Enter your Email address *" autoComplete="email" aria-label="Email address" />
            <div className={styles.row}>
              <label className={styles.code}>
                <select name="Code" defaultValue="+91" aria-label="Country code">
                  <option>+91</option>
                  <option>+971</option>
                  <option>+65</option>
                  <option>+1</option>
                </select>
                <img src="/icons/chevron-down.svg" alt="" width="16" height="16" />
              </label>
              <input name="Mobile" type="tel" required placeholder="Enter your Mobile number *" autoComplete="tel-national" pattern="[0-9\s]{10,12}" aria-label="Mobile number" />
            </div>
            <div className={styles.row}>
              <input name="State" required placeholder="Enter your State *" autoComplete="address-level1" aria-label="State" />
              <input name="City" required placeholder="Enter your City *" autoComplete="address-level2" aria-label="City" />
            </div>
            <div className={styles.row}>
              <select name="Degree" required defaultValue="" aria-label="Degree">
                <option value="" disabled>Select Degree *</option>
                <option>B.Sc. (Hons.)</option>
              </select>
              <select name="Program" required defaultValue="" aria-label="Program">
                <option value="" disabled>Select Program *</option>
                {PROGRAMS.map((pr) => <option key={pr}>{pr}</option>)}
              </select>
            </div>
            <label className={styles.consent}>
              <input type="checkbox" name="consent" required />
              <span>
                I authorize Mother Terasa College of Agriculture and its representatives to contact me regarding updates and
                notifications through Email, SMS, WhatsApp, and Calls. This consent overrides any DND/NDNC registration. *
              </span>
            </label>
            <button type="submit" className={styles.submit}>Register Now</button>
          </form>
        )}
      </div>
    </div>
  )
}

export default function ApplyProvider({ children }) {
  const [isOpen, setOpen] = useState(false)
  const open = useCallback(() => setOpen(true), [])
  const close = useCallback(() => setOpen(false), [])
  const value = useMemo(() => ({ open }), [open])

  return (
    <ApplyContext.Provider value={value}>
      {children}
      {isOpen && <ApplyForm onClose={close} />}
    </ApplyContext.Provider>
  )
}
