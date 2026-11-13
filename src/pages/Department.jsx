import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import FeatureList from '../components/FeatureList'
import { DEPARTMENTS } from '../data/departments'
import p from './styles/page.module.css'
import styles from './styles/department.module.css'

export default function Department({ department }) {
  const d = DEPARTMENTS[department]

  return (
    <div className={p.page}>
      <PageHero mobileImage={d.heroMobile} textWidth={620} image={d.hero} title={d.title} highlight={d.highlight} subtitle={d.subtitle} />

      <div className={`container ${styles.content}`}>
        <section className={styles.head} data-reveal="up">
          <p className={styles.eyebrow}>Department Overview</p>
          <h2 className={p.h2Green}>{d.overviewTitle}</h2>
          <p className={styles.lead}>{d.overview}</p>
        </section>

        <section className={styles.areas}>
          <div className={styles.head}>
            <h2 className={p.h2Green}>Areas of Specialization</h2>
            <p className={styles.lead}>
              Discover our comprehensive range of specialized programs designed to equip you with deep knowledge and
              practical skills.
            </p>
          </div>
          <FeatureList items={d.areas} />
        </section>
      </div>

      <CtaBanner />
    </div>
  )
}
