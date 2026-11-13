import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import p from './styles/page.module.css'
import styles from './styles/admission.module.css'

const STREAMS = [
  { title: 'Group I', items: ['Physics', 'Chemistry', 'Biology', 'Mathematics'] },
  {
    title: 'Group II',
    items: ['Physics', 'Chemistry', 'Biology', 'Biotechnology/​Biochemistry/​Home Science/​Microbiology/​Computer Science/​Agriculture/​Horticulture/​Environmental Science'],
  },
  { title: 'Group III', items: ['Physics', 'Chemistry', 'Botany', 'Zoology'] },
]

const CUTOFFS = [
  { group: 'OC', mark: '55%' },
  { group: 'BC & BCM', mark: '50%' },
  { group: 'MBC & DNC', mark: '45%' },
  { group: 'SC & ST', mark: 'A Pass' },
]

const SCHOLARSHIPS = [
  {
    title: 'Community Scholarship',
    body: <>SC / SCA / SSC / ST students by Govt &amp; Management Quota (approx. <strong>₹63,500</strong>)</>,
  },
  {
    title: 'Pudhumai Penn Scheme',
    body: <><strong>₹1,000</strong> / month* for female students (6-12th Govt Tamil / Eng / Govt Aided Tamil Medium)</>,
  },
  {
    title: 'Tamizh Pudhalvan Scheme',
    body: <><strong>₹1,000</strong> / month* for male students (6-12th Govt Tamil / Eng / Govt Aided Tamil Medium)</>,
  },
  {
    title: '7.5% Counselling Seat (Tamil Medium)',
    body: (
      <ul className={styles.list}>
        <li>Tuition + mess fees covered by Govt. (approx. <strong>₹95,000</strong>)</li>
        <li>Remaining charges (approx. <strong>₹60,000</strong> / year) to be paid by student.</li>
      </ul>
    ),
  },
  {
    title: 'First Graduate Scholarship',
    body: <><strong>₹20,000</strong> / year for eligible students.</>,
  },
]

function Intro({ eyebrow, title, text, large }) {
  return (
    <div className={`${styles.intro} ${large ? styles.introLarge : ''}`} data-reveal="left">
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={p.h2}>{title}</h2>
      <p>{text}</p>
    </div>
  )
}

export default function Admission() {
  return (
    <div className={p.page}>
      <PageHero mobileImage="/images/mobile/admission-hero.webp" textWidth={802}
        image="/images/admission/hero.webp"
        title="Admission"
        highlight="Procedure"
        subtitle="Start your journey towards a successful career in agriculture. Explore our admission process, eligibility, seat allocation & scholarship opportunities."
      />

      <div className={`container ${styles.sections}`}>
        <section className={styles.row}>
          <Intro
            large
            eyebrow="Eligibility"
            title="Eligible Streams"
            text="Candidates should have passed all subjects in the academic stream of the qualifying examination (10,+2) under a recognized board."
          />
          {STREAMS.map((s) => (
            <div key={s.title} className={`${styles.box} ${styles.tall}`} data-reveal="up">
              <h3 className={styles.boxTitle}>{s.title}</h3>
              <ul className={styles.list}>
                {s.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className={`${styles.row} ${styles.cutoffRow}`}>
          <Intro large eyebrow="Minimum Qualifying Marks" title="Cutoff Marks" text="Minimum qualifying marks in higher secondary examination" />
          {CUTOFFS.map((c) => (
            <div key={c.group} className={styles.box} data-reveal="zoom">
              <h3 className={styles.boxTitle}>{c.group}</h3>
              <p className={styles.mark}>{c.mark}</p>
            </div>
          ))}
        </section>

        <section className={styles.seats}>
          <div className={styles.seatsHead}>
            <p className={styles.eyebrow}>Seat Allocation</p>
            <h2 className={p.h2}>B.Sc. (Hons.) Agriculture &amp; Horticulture</h2>
            <p className={styles.seatsText}>
              Out of the total seats, 65% (108 seats)will be admitted through the TNAU single window System, and the
              remaining 35% (58 seats)will be filled by management as per the eligibility norms.
            </p>
          </div>
          <div className={styles.seatRow}>
            <div className={`${styles.box} ${styles.quota}`} data-reveal="left">
              <p className={`${styles.mark} ${p.green}`}>65%</p>
              <p>TNAU Single Window System</p>
              <span className={styles.pillGreen}>108 Seats</span>
            </div>
            <div className={styles.donutWrap} data-reveal="zoom">
              <div className={styles.donut}>
                <img src="/icons/seat-arrow-left.svg" alt="" className={styles.arrowLeft} />
                <img src="/icons/seat-arrow-right.svg" alt="" className={styles.arrowRight} />
                <img src="/icons/seat-arrow-mobile.svg" alt="" className={styles.arrowMobile} />
                <img src="/icons/seat-ring-green.svg" alt="" className={styles.ringGreen} />
                <img src="/icons/seat-ring-yellow.svg" alt="" className={styles.ringYellow} />
                <div className={styles.donutCenter}>
                  <strong>166</strong>
                  <span>Total Seats</span>
                </div>
              </div>
            </div>
            <div className={`${styles.box} ${styles.quota}`} data-reveal="right">
              <p className={`${styles.mark} ${p.yellow}`}>35%</p>
              <p>Management Quota</p>
              <span className={styles.pillYellow}>58 Seats</span>
            </div>
          </div>
        </section>

        <section className={styles.row}>
          <Intro
            eyebrow="Scholarship Details"
            title="Financial Support"
            text="Various scholarships & financial assistance schemes are available for eligible students."
          />
          {SCHOLARSHIPS.map((s, i) => (
            <div key={s.title} className={`${styles.box} ${styles.mid}`} data-reveal="up" style={i === 3 ? { gridColumnStart: 2 } : undefined}>
              <h3 className={styles.boxTitle}>{s.title}</h3>
              <div>{s.body}</div>
            </div>
          ))}
        </section>
      </div>

      <CtaBanner />
    </div>
  )
}
