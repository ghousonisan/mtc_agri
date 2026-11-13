import { useEffect, useState } from 'react'

/**
 * True once every field in the form passes its validation (required, email, 10-digit phone, consent…).
 * Used to keep a submit button disabled until the form can actually be sent.
 * Reads `validity.valid` rather than calling checkValidity(), which would fire "invalid" events and
 * show every field's warning before the visitor has touched it.
 */
export default function useFormValid(formRef) {
  const [valid, setValid] = useState(false)

  useEffect(() => {
    const form = formRef.current
    if (!form) return

    // Deferred so it runs after React has re-rendered and the fields have updated their custom validity.
    let timer
    const check = () => {
      clearTimeout(timer)
      timer = setTimeout(() => setValid([...form.elements].every((el) => el.validity.valid)))
    }

    check()
    form.addEventListener('input', check)
    form.addEventListener('change', check)
    form.addEventListener('reset', check)
    return () => {
      clearTimeout(timer)
      form.removeEventListener('input', check)
      form.removeEventListener('change', check)
      form.removeEventListener('reset', check)
    }
  }, [formRef])

  return valid
}
