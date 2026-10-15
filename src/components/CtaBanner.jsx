import Button from './Button'
import ApplyButton from './ApplyButton'
import styles from './styles/ctaBanner.module.css'

export default function CtaBanner() {
  return (
    <section className="container">
      <div className={styles.cta} data-reveal="zoom">
        <img src="/images/home/cta-bg.webp" alt="" className={styles.bg} loading="lazy" />
        <div className={styles.shade} />
        <div className={styles.content}>
          <div className={styles.text}>
            <h2 className={styles.title}>
              Ready To <span className={styles.highlight}>Grow Your Future?</span>
            </h2>
            <p className={styles.lead}>
              Join MTCA and become part of a vibrant learning community shaping the future of agriculture.
            </p>
          </div>
          <div className={styles.actions}>
            <ApplyButton />
            <Button to="/contact" variant="glass" iconLeft="/icons/phone.svg">Contact for Admissions</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
