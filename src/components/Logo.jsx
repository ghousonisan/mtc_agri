import { Link } from 'react-router-dom'
import styles from './styles/logo.module.css'

export const AFFILIATION = 'Affiliated to the Tamil Nadu Agricultural University, Coimbatore (Go No.230/2017)'

export default function Logo({ variant = 'header' }) {
  return (
    <Link to="/" className={`${styles.logo} ${styles[variant]}`} aria-label="Mother Terasa College of Agriculture and Horticulture — home">
      <img src="/images/logo.webp" alt="" className={styles.mark} width="80" height="80" />
      <span className={styles.text}>
        <span className={styles.name}>MOTHER TERASA</span>
        <span className={styles.tagline}>
          College of Agriculture <span className={styles.amp}>&amp; Horticulture</span>
        </span>
        {variant === 'footer' && <span className={styles.affiliation}>{AFFILIATION}</span>}
      </span>
    </Link>
  )
}
