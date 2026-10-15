import styles from './styles/facultyCard.module.css'

export default function FacultyCard({ name, role, image }) {
  return (
    <figure className={styles.card}>
      <div className={styles.photo}>
        <img src={image} alt={name} loading="lazy" />
      </div>
      <figcaption className={styles.caption}>
        <strong>{name}</strong>
        <span>{role}</span>
      </figcaption>
    </figure>
  )
}

export function FacultyGrid({ children }) {
  return <div className={styles.grid}>{children}</div>
}
