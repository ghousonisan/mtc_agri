import { useEffect, useRef, useState } from 'react'
import styles from './styles/formField.module.css'

// name@domain.tld — no spaces, one @, and a dot in the domain followed by at least two letters.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

const emailWarning = (value) => {
  if (!value) return 'Please enter your email address.'
  if (!value.includes('@')) return 'Email address must include "@" — for example, name@example.com.'
  if (!EMAIL_RE.test(value)) return 'Please enter a valid email address, like name@example.com.'
  return ''
}

// Email field shared by the Apply and Contact forms: strips spaces as they're typed and shows a
// warning under the field (after leaving it or trying to submit) until the address looks valid.
export default function EmailInput({ className, ...props }) {
  const inputRef = useRef(null)
  const [value, setValue] = useState('')
  const [warning, setWarning] = useState('')
  const [touched, setTouched] = useState(false)

  // Browsers block submission while the field is invalid.
  useEffect(() => {
    inputRef.current?.setCustomValidity(emailWarning(value))
  }, [value])

  // form.reset() (after a successful send) doesn't clear React state, so clear it here.
  useEffect(() => {
    const form = inputRef.current?.form
    if (!form) return
    const onReset = () => {
      setValue('')
      setWarning('')
      setTouched(false)
    }
    form.addEventListener('reset', onReset)
    return () => form.removeEventListener('reset', onReset)
  }, [])

  const handleChange = (e) => {
    const raw = e.target.value
    const next = raw.replace(/\s/g, '')
    setValue(next)

    if (next !== raw) setWarning('Spaces are not allowed in an email address.')
    else if (touched) setWarning(emailWarning(next))
    else setWarning('')
  }

  const showWarning = () => {
    setTouched(true)
    setWarning(emailWarning(value))
  }

  return (
    <div className={`${styles.field} ${className ?? ''}`}>
      <input
        {...props}
        ref={inputRef}
        type="email"
        inputMode="email"
        autoComplete="email"
        value={value}
        onChange={handleChange}
        onBlur={() => value && showWarning()}
        onInvalid={(e) => {
          e.preventDefault()
          showWarning()
        }}
        aria-invalid={warning ? 'true' : undefined}
        aria-describedby={warning ? `${props.name}-warning` : undefined}
      />
      {warning && (
        <p id={`${props.name}-warning`} className={styles.warning} role="alert">
          {warning}
        </p>
      )}
    </div>
  )
}
