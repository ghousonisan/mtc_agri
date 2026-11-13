import { Link } from 'react-router-dom'
import styles from './styles/newsTicker.module.css'

// Green "Latest News" bar with headlines scrolling right-to-left; hovering pauses it.
// The headline group is rendered twice so the loop is seamless.
export default function NewsTicker({ items, label = 'Latest News' }) {
  if (!items?.length) return null

  const group = (hidden) => (
    <ul className={styles.group} aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.label}>
          <Link to={item.to} className={styles.item} tabIndex={hidden ? -1 : undefined}>{item.label}</Link>
        </li>
      ))}
    </ul>
  )

  return (
    <div className={styles.bar}>
      <span className={styles.label}>{label}</span>
      <div className={styles.viewport}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}
