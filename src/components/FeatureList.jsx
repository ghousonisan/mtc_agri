import styles from './styles/featureList.module.css'

// Numbered image + text blocks ("01 ——— Title / copy"), used on department and farm pages.
// Each item: { title, image, imagePosition?, text: (string | ReactNode)[] }
export default function FeatureList({ items, alternate = true }) {
  return (
    <div className={styles.list}>
      {items.map((a, i) => (
        <article key={a.title} className={`${styles.item} ${alternate && i % 2 ? styles.reverse : ''}`}>
          <img
            src={a.image}
            alt={a.title}
            className={styles.img}
            data-reveal={alternate && i % 2 ? 'right' : 'left'}
            style={a.imagePosition ? { objectPosition: a.imagePosition } : undefined}
            loading="lazy"
          />
          <div className={styles.text} data-reveal={alternate && i % 2 ? 'left' : 'right'}>
            <div className={styles.number}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <img src="/icons/number-rule.svg" alt="" />
            </div>
            <h3 className={styles.title}>{a.title}</h3>
            <div className={styles.body}>
              {a.text.map((t, j) => <p key={j}>{t}</p>)}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
