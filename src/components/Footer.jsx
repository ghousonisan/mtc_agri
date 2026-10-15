import { Link } from 'react-router-dom'
import Logo from './Logo'
import { FOOTER_LINKS, FOOTER_LINKS_SECONDARY, LEGAL_LINKS, SOCIAL_LINKS } from '../data/navigation'
import styles from './styles/footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Logo variant="footer" />
          <p className={styles.blurb}>
            Empowering students through quality education, practical learning and innovation.
          </p>
        </div>

        <div className={styles.columns}>
          <div className={styles.quickLinks}>
            <ul className={styles.list}>
              <li className={styles.heading}>Quick Links</li>
              {FOOTER_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className={styles.link}>{l.label}</Link>
                </li>
              ))}
            </ul>
            <ul className={styles.list}>
              {FOOTER_LINKS_SECONDARY.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className={styles.link}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <ul className={styles.list}>
            <li className={styles.heading}>Legal</li>
            {LEGAL_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className={styles.link}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <img src="/icons/footer-line.svg" alt="" className={styles.divider} />

      <div className={styles.bottom}>
        <p className={styles.copyright}>
          © 2026 Mother Terasa College of Agriculture | All rights reserved.
          <br />
          Designed &amp; Developed by Ciphermutex Pvt. Ltd
        </p>
        <div className={styles.socials}>
          {SOCIAL_LINKS.map((s) => (
            <a key={s.label} href={s.href} className={styles.social} aria-label={s.label}>
              <img src={s.icon} alt="" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
