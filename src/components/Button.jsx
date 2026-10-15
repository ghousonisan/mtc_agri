import { Link } from 'react-router-dom'
import styles from './styles/button.module.css'

// variant: 'primary' (solid green) | 'glass' (translucent, for dark backgrounds) | 'text' (green link)
export default function Button({ to, href, variant = 'primary', iconLeft, iconRight, children, className = '', ...rest }) {
  const cls = `${styles.btn} ${styles[variant]} ${className}`
  const content = (
    <>
      {iconLeft && <img src={iconLeft} alt="" width="24" height="24" className={styles.icon} />}
      <span>{children}</span>
      {iconRight && <img src={iconRight} alt="" width="24" height="24" className={styles.icon} />}
    </>
  )

  if (to) {
    return <Link to={to} className={cls} {...rest}>{content}</Link>
  }
  if (href) {
    return <a href={href} className={cls} {...rest}>{content}</a>
  }
  return <button type="button" className={cls} {...rest}>{content}</button>
}
