import { Link } from 'react-router-dom'
import Logo from './Logo'
import { FOOTER_COLUMNS, LEGAL_LINKS, SOCIAL_LINKS } from '../data/navigation'
import styles from './styles/footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bar}>
        <Logo variant="footer" />
        <p className={styles.blurb}>Empowering students through quality education, practical learning and innovation.</p>
      </div>

      <div className={styles.body}>
        <nav className={styles.columns} aria-label="Footer">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className={styles.column}>
              <h2 className={styles.heading}>{col.title}</h2>
              <ul className={styles.list}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className={styles.link}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <img src="/icons/footer-line.svg" alt="" className={styles.divider} />

        <div className={styles.bottom}>
          <div className={styles.legalBlock}>
            <p className={styles.copyright}>
              © 2026 Mother Terasa College of Agriculture | All rights reserved.
              <br />
              Designed &amp; Developed by Ciphermutex Pvt. Ltd
            </p>
            {/* <ul className={styles.legal}>
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul> */}
          </div>
          <div className={styles.socials}>
            {SOCIAL_LINKS.map((s) => (
              <a key={s.label} href={s.href} className={styles.social} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                <img src={s.icon} alt="" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
