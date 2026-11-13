import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import p from './styles/page.module.css'
import s from './styles/simplePage.module.css'
import styles from './styles/scholarships.module.css'

// Each scheme has its own tint (background / border / title colour) in the design.
const SCHEMES = [
  {
    tone: 'green',
    title: 'Post Matric Scholarship (PMS)',
    text: 'For SC, ST, BC, BCM, MBC & DNC students with annual family income below ₹2.5 lakhs.',
    benefits: ['Tuition Fees Reimbursement', 'Examination Fee Reimbursement', 'Maintenance Allowance', 'Hostel Charges (if applicable)'],
  },
  {
    tone: 'pink',
    title: 'Pudhumai Penn Scheme (for Girls)',
    text: 'Monthly financial incentive of ₹1,000 for girls who studied from 6th to 12th standard in Government or Government aided schools (Tamil / English medium).',
    benefits: ['₹1,000 / month'],
  },
  {
    tone: 'blue',
    title: 'Tamizh Pudhalvan Scheme (for Boys)',
    text: 'Monthly financial incentive of ₹1,000 for boys who studied from 6th to 12th standard in Government or Government aided schools (Tamil / English medium).',
    benefits: ['₹1,000 / month'],
  },
  {
    tone: 'gold',
    title: 'First Graduate / First Generation Scholarship',
    text: 'For students whose parents or siblings have not completed a college degree and admitted through state counselling / single window system with valid First Graduate Certificate.',
    benefits: ['Up to ₹20,000 / year'],
  },
]

const COLUMNS = ['Name & Year of the Scholarship', 'Post Martic Scholarship', 'Pudumai Penn & Tamizh Pudhalvan Scheme', 'First Graduation']
const TONES = ['green', 'pink', 'blue', 'gold']
const ROWS = [
  ['2021 - 2022', 242, 11, 142],
  ['2022 - 2023', 175, 21, 118],
  ['2023 - 2024', 198, 76, 121],
  ['2024 - 2025', 239, 103, 80],
  ['2025 - 2026', 225, 116, 74],
]

export default function Scholarships() {
  return (
    <div className={`${p.page} ${styles.page}`}>
      <PageHero mobileImage="/images/mobile/scholarships-hero.webp" textWidth={802}
        image="/images/scholarships/hero.webp"
        title="Scholarships & Financial"
        highlight="Assistance"
        subtitle="We are committed to making quality agricultural education accessible by facilitating various government of tamilnadu scholarship schemes and financial assistance programs for eligible and deserving students."
      />

      <section className={`container ${p.section} ${styles.programs}`}>
        <h2 className={s.title}>Our Scholarship <span className={p.yellow}>Programs</span></h2>
        <div className={styles.schemes}>
          {SCHEMES.map((sc) => (
            <article key={sc.title} className={`${styles.scheme} ${styles[sc.tone]}`}>
              <h3 className={styles.schemeTitle}>{sc.title}</h3>
              <p>{sc.text}</p>
              <div>
                <p className={styles.benefitsLabel}>Benefits Include:</p>
                <ul className={styles.benefits}>
                  {sc.benefits.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`container ${p.section} ${styles.benefited}`}>
        <h2 className={s.title}>Students Benefited Under <span className={p.yellow}>Various Scholarships</span></h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                {COLUMNS.map((c, i) => <th key={c} className={styles[TONES[i]]}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r[0]}>
                  {r.map((cell, i) => <td key={i} className={styles[TONES[i]]}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
