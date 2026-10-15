import styles from './styles/downloadCard.module.css'

// Title card with a green download button (Figma "Component 11").
export default function DownloadCard({ title, href }) {
  return (
    <div className={styles.card} data-reveal="up">
      <h3 className={styles.title}>{title}</h3>
      <a href={href} className={styles.btn} download={href.endsWith('.pdf') || undefined} aria-label={`Download ${title}`}>
        <img src="/icons/download-white.svg" alt="" width="24" height="24" />
      </a>
    </div>
  )
}
