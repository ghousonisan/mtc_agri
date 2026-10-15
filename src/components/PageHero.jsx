import styles from './styles/pageHero.module.css'

// Full-bleed photo banner used at the top of every inner page.
// `highlight` is rendered in yellow after `title`; `children` render below (e.g. buttons).
export default function PageHero({ image, imagePosition, title, highlight, subtitle, children }) {
  return (
    <section className={styles.hero}>
      <img src={image} alt="" className={styles.bg} style={imagePosition ? { objectPosition: imagePosition } : undefined} fetchPriority="high" />
      <div className={styles.shade} />
      <div className={styles.content}>
        <h1 className={styles.title}>
          {title}
          {highlight && <> <span className={styles.highlight}>{highlight}</span></>}
        </h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && <div className={styles.actions}>{children}</div>}
      </div>
    </section>
  )
}
