import CtaBanner from '../components/CtaBanner'
import DownloadCard from '../components/DownloadCard'
import p from './styles/page.module.css'
import styles from './styles/simplePage.module.css'

// Link targets aren't specified in the design; replace each `href` with the resource's URL or PDF.
const RESOURCES = [
  'B.Sc (Agriculture) Agriculture PDF Book ICAR eCourse',
  'Agriculture E - Courses',
  'National Centre for Organic and Natural Farming',
  'Agriculture Technology Information Centre (ATIC)',
  'Agriculture Skill Council of India (ASCI)',
  'ICAR – National Academy of Agricultural Research Management (NAARM)',
  'National Research Centres | ICAR',
  'Training Facilities at CFRD',
  'Department of Agricultural Marketing & Agri Business',
  'NIFTEM – Thanjavur',
  'National Academy of Agricultural Sciences (NAAS)',
  'eNAM – Training Calendar',
].map((title) => ({ title, href: '#' }))

const NALC_COURSES = [
  'Online Agriculture Courses – Courses and Certifications',
  'National Centre for Organic and Natural Farming (NCONF)',
  '21 Days Residential Certificate Course on Organic Farming',
  'Agriculture Skill Council of India – NSDC',
  'Certificate Course in Plant Breeding',
  'Free Agri eLearning Platform (CABI Academy)',
].map((title) => ({ title, href: '#' }))

export default function ELearning() {
  return (
    <div className={p.page}>
      <section className={`${p.section} ${styles.slate}`}>
        <div className={`container ${styles.inner}`}>
          <div className={`${styles.head} ${styles.headLoose}`}>
            <h1 className={styles.title}>E-Learning <span className={p.yellow}>Resources</span></h1>
            <p className={styles.lead}>
              Access a wide range of digital learning resources, online courses, e-books, agricultural learning platforms,
              and educational tools designed to support self-paced learning, academic excellence, and continuous skill
              development.
            </p>
          </div>
          <div className={p.grid3}>
            {RESOURCES.map((r) => <DownloadCard key={r.title} {...r} />)}
          </div>

          <h2 className={`${styles.title} ${styles.titleSplit}`}>National Agriculture Learning <span className={p.yellow}>Centre Courses</span></h2>
          <div className={`${p.grid3} ${styles.gridAfterTitle}`}>
            {NALC_COURSES.map((r) => <DownloadCard key={r.title} {...r} />)}
          </div>
        </div>
      </section>

      <div className={styles.ctaGap} />
      <CtaBanner />
    </div>
  )
}
