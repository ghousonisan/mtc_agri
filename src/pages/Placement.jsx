import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import { ALUMNI, GOVERNMENT_JOBS, ICAR_PG, ICAR_UG, TNAU_PG } from '../data/placement'
import p from './styles/page.module.css'
import s from './styles/simplePage.module.css'
import styles from './styles/placement.module.css'

// A line is plain text, or [label, boldValue] (e.g. ['Overall Rank - ', '375']).
function Line({ line }) {
  return Array.isArray(line) ? <p>{line[0]}<strong>{line[1]}</strong></p> : <p>{line}</p>
}

function RankCard({ name, image, photo, lines }) {
  return (
    <article className={styles.card} data-reveal="up">
      <div className={styles.panel}>
        <div className={styles.text}>
          <h3 className={styles.name}>{name}</h3>
          {lines.map((l, i) => <Line key={i} line={l} />)}
        </div>
      </div>
      <img
        src={image}
        alt={name}
        className={styles.photo}
        style={photo ? { '--w': `${photo[0]}px`, '--h': `${photo[1]}px`, '--r': `${photo[2]}px` } : undefined}
        loading="lazy"
      />
    </article>
  )
}

function RankSection({ title, highlight, people }) {
  return (
    <section className={styles.section}>
      <h2 className={`${s.title} ${s.trim}`}>{title} <span className={p.yellow}>{highlight}</span></h2>
      <div className={styles.grid}>
        {people.map((r) => <RankCard key={r.name + r.image} {...r} />)}
      </div>
    </section>
  )
}

export default function Placement() {
  return (
    <div className={p.page}>
      <PageHero mobileImage="/images/mobile/placement-hero.webp" textWidth={791}
        image="/images/placement/hero.webp"
        title="Placement & Career"
        highlight="Development Cell"
        subtitle="Our Placement & Career Development Cell prepares students for successful careers through industry-oriented training, internships, career guidance, skill development programs, and campus recruitment opportunities, empowering graduates to excel in the agricultural sector."
      />

      <div className={`container ${p.section} ${styles.sections}`}>
        <RankSection title="ICAR Rank" highlight="Holders" people={ICAR_UG} />
        <RankSection title="TNAU PG Rank" highlight="Holders - 2025" people={TNAU_PG} />
        <RankSection title="ICAR PG Rank" highlight="Holders - 2025" people={ICAR_PG} />
        <RankSection title="Government" highlight="Jobs" people={GOVERNMENT_JOBS} />
        <RankSection title="Batch-wise Alumni" highlight="Achievements" people={ALUMNI} />
      </div>

      <CtaBanner />
    </div>
  )
}
