import styles from './styles/sectionHeading.module.css'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', tone = 'dark' }) {
  return (
    <div className={`${styles.heading} ${styles[align]} ${styles[tone]}`} data-reveal="up">
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  )
}
