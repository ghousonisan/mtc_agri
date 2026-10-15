import CtaBanner from '../components/CtaBanner'
import { LEGAL } from '../data/legal'
import p from './styles/page.module.css'
import styles from './styles/legal.module.css'

const Rich = ({ part }) => (Array.isArray(part) ? <><strong>{part[0]}</strong>{part[1]}</> : part)

export default function Legal({ page }) {
  const d = LEGAL[page]

  return (
    <div className={p.page}>
      <header className={styles.head}>
        <div className="container">
          <p className={styles.eyebrow}>{d.eyebrow}</p>
          <h1 className={styles.title}>{d.title}</h1>
          <p className={styles.intro}>{d.intro}</p>
        </div>
      </header>

      <div className={`container ${styles.sections}`}>
        {d.sections.map((sec, i) => (
          <section key={sec.title} className={styles.section} data-reveal="up">
            <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
            <div className={styles.body}>
              <h2>{sec.title}</h2>
              <div className={styles.text}>
                {sec.body.map((part, j) => (
                  <p key={j}>
                    <Rich part={part} />
                    {sec.email && j === sec.body.length - 1 && <> <a href={`mailto:${sec.email}`}>{sec.email}</a></>}
                  </p>
                ))}
                {sec.bullets && (
                  <ul>
                    {sec.bullets.map((b) => <li key={b[0]}><Rich part={b} /></li>)}
                  </ul>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaBanner />
    </div>
  )
}
