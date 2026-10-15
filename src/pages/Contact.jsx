import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import Button from '../components/Button'
import { CONTACT, mailtoHref } from '../data/contact'
import p from './styles/page.module.css'
import styles from './styles/contact.module.css'

function handleSubmit(e) {
  e.preventDefault()
  const data = Object.fromEntries(new FormData(e.currentTarget))
  window.location.href = mailtoHref(`Enquiry from ${data.Name}`, data)
}

export default function Contact() {
  return (
    <div className={p.page}>
      <PageHero
        image="/images/contact/hero.webp"
        title="Let's Connect with"
        highlight="Mother Terasa College of Agriculture"
        subtitle="Connect with our admissions team for course information, campus visits, scholarships, and application guidance. We're here to help you take the next step towards a successful career in agriculture."
      >
        <Button href={`tel:${CONTACT.phones[0].replace(/\s/g, '')}`} variant="glass" iconLeft="/icons/phone.svg">Contact for Admissions</Button>
        <Button href="#enquiry" iconRight="/icons/arrow-right-white.svg">Enquire Now</Button>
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

          <form id="enquiry" className={styles.form} onSubmit={handleSubmit} data-reveal="right">
            <label>
              Enter your Name*
              <input name="Name" required placeholder="Your Name" autoComplete="name" />
            </label>
            <label>
              Enter your Email*
              <input name="Email" type="email" required placeholder="Your Email" autoComplete="email" />
            </label>
            <label>
              Enter your Phone Number*
              <input name="Phone" type="tel" required placeholder="Phone Number" autoComplete="tel" pattern="[0-9+\s-]{10,15}" />
            </label>
            <label>
              Enter your Message
              <textarea name="Message" rows="4" placeholder="Your Message" />
            </label>
            <Button type="submit" iconLeft="/icons/send.svg" className={styles.submit}>Send Message</Button>
          </form>
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
