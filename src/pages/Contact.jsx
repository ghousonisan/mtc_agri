import { useCallback, useRef, useState } from 'react'
import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import Button from '../components/Button'
import StatusCard from '../components/StatusCard'
import PhoneInput from '../components/PhoneInput'
import EmailInput from '../components/EmailInput'
import useFormValid from '../hooks/useFormValid'
import { CONTACT, submitForm } from '../data/contact'
import p from './styles/page.module.css'
import styles from './styles/contact.module.css'

export default function Contact() {
  const [status, setStatus] = useState(null) // null, then 'success' | 'failed' after submitting
  const [sending, setSending] = useState(false)
  const formRef = useRef(null)
  const formValid = useFormValid(formRef) // Name, Email and Phone; the message is optional
  const closeStatus = useCallback(() => setStatus(null), [])

  // A sent enquiry clears the form; a failed one keeps what was typed for Try Again.
  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setSending(true)
    try {
      await submitForm(`Enquiry from ${data.Name}`, data)
      formRef.current?.reset()
      setStatus('success')
    } catch (err) {
      console.error('Enquiry form failed to send:', err)
      setStatus('failed')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className={p.page}>
      <PageHero mobileImage="/images/mobile/contact-hero.webp" textWidth={740}
        image="/images/contact/hero.webp"
        title="Let's Connect with"
        highlight="Mother Terasa College of Agriculture"
        subtitle="Connect with our admissions team for course information, campus visits, scholarships, and application guidance. We're here to help you take the next step towards a successful career in agriculture."
      >
        {/* <Button href={`tel:${CONTACT.phones[0].replace(/\s/g, '')}`} variant="glass" iconLeft="/icons/phone.svg">Contact for Admissions</Button>
        <Button href="#enquiry" iconRight="/icons/arrow-right-white.svg">Enquire Now</Button> */}
      </PageHero>

      <section className={`container ${p.section}`}>
        <div className={styles.layout}>
          <div className={styles.details}>
            <address className={styles.address} data-reveal="left">
              <strong>{CONTACT.name}</strong>
              <span>{CONTACT.affiliation}</span>
              <span>{CONTACT.address}</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <span className={styles.phones}>
                {CONTACT.phones.map((ph, i) => (
                  <span key={ph}>
                    {i > 0 && ' | '}
                    <a href={`tel:${ph.replace(/\s/g, '')}`}>{ph}</a>
                  </span>
                ))}
              </span>
            </address>

            <div className={styles.mapCard} data-reveal="up">
              <h2>Our Location</h2>
              <iframe
                title="Map showing Mother Terasa College of Agriculture"
                src={`https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s${encodeURIComponent(CONTACT.mapQuery)}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <form id="enquiry" ref={formRef} className={styles.form} onSubmit={handleSubmit} data-reveal="right">
            <label>
              Enter your Name*
              <input name="Name" required placeholder="Your Name" autoComplete="name" />
            </label>
            <label>
              Enter your Email*
              <EmailInput name="Email" required placeholder="Your Email" />
            </label>
            <label>
              Enter your Phone Number*
              <PhoneInput name="Phone" required placeholder="Phone Number" />
            </label>
            <label>
              Enter your Message
              <textarea name="Message" rows="4" placeholder="Your Message" />
            </label>
            <Button
              type="submit"
              iconLeft="/icons/send.svg"
              className={styles.submit}
              disabled={!formValid || sending}
              title={formValid ? undefined : 'Fill in your name, email and phone number to send'}
            >
              {sending ? 'Sending…' : 'Send Message'}
            </Button>
          </form>
        </div>
      </section>

      <CtaBanner />

      {status && <StatusCard status={status} onAction={closeStatus} onClose={closeStatus} />}
    </div>
  )
}
