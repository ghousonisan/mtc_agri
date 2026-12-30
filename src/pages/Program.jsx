import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CtaBanner from '../components/CtaBanner'
import Button from '../components/Button'
import ApplyButton from '../components/ApplyButton'
import { PROGRAMS } from '../data/programs'
import p from './styles/page.module.css'
import styles from './styles/program.module.css'

export default function Program({ program }) {
  const d = PROGRAMS[program]
  const headingCls = d.accent === 'yellow' ? `${p.h2} ${p.yellow}` : p.h2Green

  return (
    <div className={p.page}>
      <PageHero mobileImage={d.heroMobile} textWidth={690} image={d.hero} imagePosition="center 96%" title={d.title} highlight={d.highlight} subtitle={d.subtitle} actionsClassName={styles.heroActions}>
        <Button href={d.syllabus} variant="glass" iconLeft="/icons/download.svg" className={`${styles.heroBtn} ${styles.syllabusBtn}`} download>Download Syllabus</Button>
        <ApplyButton className={styles.heroBtn} />
      </PageHero>

      <section className={`container ${p.section} ${styles.compact}`}>
        <div className={`${p.split} ${d.imageFirst ? p.splitReverse : ''} ${styles.overview}`}>
          <div className={styles.overviewText} data-reveal={d.imageFirst ? 'right' : 'left'}>
            <div className={p.stack}>
              <h2 className={headingCls}>Program Overview</h2>
              <p className={p.body}>{d.overview}</p>
            </div>
            <div className={p.stack}>
              <h2 className={headingCls}>Program Highlights</h2>
              <ul className={`${p.body} ${p.bullets} ${styles.list}`}>
                {d.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
            <div className={p.stack}>
              <h2 className={headingCls}>Educational Qualification</h2>
              <ul className={`${p.body} ${p.bullets}`}>
                <li>{d.qualification}</li>
              </ul>
            </div>
          </div>
          <img src={d.overviewImage} alt={`${d.title} ${d.highlight} students at Mother Terasa College of Agriculture`} className={`${p.splitImg} ${styles.overviewImg}`} data-reveal="zoom" />
        </div>
      </section>

      <section className={`${p.section} ${styles.methodSection} ${styles.compact}`}>
        <div className={`container ${styles.inner}`}>
          <SectionHeading
            title="Learning Methodology"
            subtitle="A balanced approach combining theoretical knowledge with practical application."
          />
          <div className={p.grid3}>
            {d.methodology.map((m) => (
              <div key={m.title} className={styles.method} data-reveal="up">
                <span className={styles.methodIcon}><img src={m.icon} alt="" width="28" height="28" /></span>
                <h3 className={styles.methodTitle}>{m.title}</h3>
                <p className={styles.methodText}>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`container ${p.section} ${styles.inner} ${styles.compact}`}>
        <SectionHeading title="Career Opportunities" />
        <div className={`${p.grid2} ${styles.careers}`}>
          {d.careers.map((c) => (
            <article key={c.title} className={styles.career}>
              <img src={c.image} alt={c.title} loading="lazy" />
              <h3 className={styles.methodTitle}>{c.title}</h3>
              <p className={styles.methodText}>{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${p.section} ${styles.domainSection} ${styles.compact}`}>
        <div className={`container ${styles.inner}`}>
          <SectionHeading
            tone="light"
            title="Academic Domains"
            subtitle="Our curriculum is structured across specialized departments."
          />
          <div className={styles.domains}>
            {d.domains.map((dom) => (
              <div key={dom.title} className={styles.domain} data-reveal="zoom" style={{ '--w': `${dom.width}px` }}>
                <h3>{dom.title}</h3>
                <ul>
                  {dom.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.ctaGap} />
      <CtaBanner />
    </div>
  )
}
