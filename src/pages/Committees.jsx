import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import { COMMITTEES } from '../data/committees'
import p from './styles/page.module.css'
import s from './styles/simplePage.module.css'
import styles from './styles/committees.module.css'

export default function Committees() {
  return (
    <div className={p.page}>
      <PageHero mobileImage="/images/mobile/committees-hero.webp" textWidth={802}
        image="/images/committees/hero.webp"
        title="Institutional"
        highlight="Committees"
        subtitle="Our institutional committees ensure effective governance, academic excellence, student welfare, and ethical practices by fostering a safe, inclusive, and well-organized learning environment for the entire college community."
      />

      <div className={`container ${p.section} ${styles.committees}`}>
        {COMMITTEES.map((c) => (
          <section key={c.title} className={styles.committee}>
            <h2 className={s.title}>{c.title} <span className={p.yellow}>Committee</span></h2>
            <div className={styles.members}>
              {c.members.map((mem) => (
                <article key={mem.name + mem.role} className={styles.member}>
                  <img src={mem.image} alt={mem.name} width="120" height="120" loading="lazy" />
                  <div className={styles.info}>
                    <h3>{mem.name}</h3>
                    <p>{mem.role}</p>
                    {mem.detail && (
                      mem.detail.startsWith('+')
                        ? <a href={`tel:${mem.detail.replace(/\s/g, '')}`}>{mem.detail}</a>
                        : <p>{mem.detail}</p>
                    )}
                  </div>
                  <span className={styles.badge}>{mem.badge}</span>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <CtaBanner />
    </div>
  )
}
