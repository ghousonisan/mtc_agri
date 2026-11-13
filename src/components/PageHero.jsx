import { Fragment } from 'react'
import styles from './styles/pageHero.module.css'

// Full-bleed photo banner used at the top of every inner page.
// `mobileImage` is the separate photo the phone frames use. `textWidth` is the width of the title/subtitle block in the frame; `highlight` is rendered in yellow after `title`; `children` render below (e.g. buttons).
// `actionsClassName` lets a page restyle the button row (e.g. full-width stacked buttons on phones).
export default function PageHero({ image, imagePosition, title, highlight, subtitle, textWidth, mobileImage, actionsClassName = '', children }) {
  return (
    <section className={styles.hero}>
      <picture>
        {mobileImage && <source media="(max-width: 768px)" srcSet={mobileImage} />}
        <img src={image} alt="" className={styles.bg} style={imagePosition ? { objectPosition: imagePosition } : undefined} fetchPriority="high" />
      </picture>
      <div className={styles.shade} />
      <div className={styles.content} style={textWidth ? { '--text-w': `${textWidth}px` } : undefined}>
        <h1 className={styles.title}>
          {title.split('\n').map((line, i) => (i ? <Fragment key={line}><br />{line}</Fragment> : line))}
          {highlight && <> <span className={styles.highlight}>{highlight}</span></>}
        </h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && <div className={`${styles.actions} ${actionsClassName}`}>{children}</div>}
      </div>
    </section>
  )
}
