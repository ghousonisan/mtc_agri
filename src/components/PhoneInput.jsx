import { useEffect, useRef, useState } from 'react'
import styles from './styles/formField.module.css'

const DIGITS = 10

// Mobile number field shared by the Apply and Contact forms: accepts digits only, stops at 10,
// and shows a warning under the field until exactly 10 digits are entered.
export default function PhoneInput({ className, ...props }) {
  const inputRef = useRef(null)
  const [value, setValue] = useState('')
  const [warning, setWarning] = useState('')
  const [touched, setTouched] = useState(false)

  const shortWarning = (len) =>
    len === 0 ? 'Please enter your 10-digit mobile number.' : `Mobile number must be 10 digits — you have entered ${len}.`

  // Browsers block submission while the field is invalid, so a short number can't be sent.
  useEffect(() => {
    inputRef.current?.setCustomValidity(value.length === DIGITS ? '' : shortWarning(value.length))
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
    const digits = raw.replace(/\D/g, '')
    setValue(digits.slice(0, DIGITS))

    if (digits.length > DIGITS) setWarning('Mobile number cannot be more than 10 digits.')
    else if (digits !== raw) setWarning('Only numbers are allowed in the mobile number.')
    else if (touched && digits.length < DIGITS) setWarning(shortWarning(digits.length))
    else setWarning('')
  }

  const showShort = () => {
    setTouched(true)
    if (value.length < DIGITS) setWarning(shortWarning(value.length))
  }

  return (
    <div className={`${styles.field} ${className ?? ''}`}>
      <input
        {...props}
        ref={inputRef}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        value={value}
        onChange={handleChange}
        onBlur={() => value && showShort()}
        onInvalid={(e) => {
          e.preventDefault()
          showShort()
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
