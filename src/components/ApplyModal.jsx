import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ApplyContext } from '../context/apply'
import { submitForm } from '../data/contact'
import StatusCard from './StatusCard'
import PhoneInput from './PhoneInput'
import EmailInput from './EmailInput'
import useFormValid from '../hooks/useFormValid'
import useScrollLock from '../hooks/useScrollLock'
import styles from './styles/applyModal.module.css'

const PROGRAMS = ['Agriculture', 'Horticulture']

function ApplyForm({ onClose }) {
  const [status, setStatus] = useState(null) // null while filling in, then 'success' | 'failed'
  const [sending, setSending] = useState(false)
  const dialogRef = useRef(null)
  const formRef = useRef(null)
  const formValid = useFormValid(formRef)
  useScrollLock()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    dialogRef.current?.querySelector('input')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    delete data.consent
    data.Mobile = `${data.Code} ${data.Mobile}`
    delete data.Code
    setSending(true)
    try {
      await submitForm(`Admission application 2026 - ${data.Name}`, data)
      form.reset()
      setStatus('success')
    } catch (err) {
      console.error('Application form failed to send:', err)
      setStatus('failed')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      {/* The form stays mounted (just hidden) under the result card, so "Try Again" keeps what was typed. */}
      <div className={styles.overlay} style={status ? { display: 'none' } : undefined} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="apply-title" ref={dialogRef}>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            <img src="/icons/close.svg" alt="" width="24" height="24" />
          </button>

          <div className={styles.head}>
            <h2 id="apply-title">Admissions Open 2026</h2>
            <p>College of Agriculture Applications - 2026</p>
          </div>

          <form ref={formRef} className={styles.form} onSubmit={handleSubmit}>
            <input name="Name" required placeholder="Enter your name *" autoComplete="name" aria-label="Name" />
            <EmailInput name="Email" required placeholder="Enter your Email address *" aria-label="Email address" />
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
              <PhoneInput name="Mobile" required placeholder="Enter your Mobile number *" aria-label="Mobile number" />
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
            <button
              type="submit"
              className={styles.submit}
              disabled={!formValid || sending}
              title={formValid ? undefined : 'Fill in all the fields and tick the consent box to register'}
            >
              {sending ? 'Sending…' : 'Register Now'}
            </button>
          </form>
        </div>
      </div>

      {status && (
        <StatusCard
          status={status}
          onAction={status === 'success' ? onClose : () => setStatus(null)}
          onClose={onClose}
        />
      )}
    </>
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
