import CtaBanner from '../components/CtaBanner'
import DownloadCard from '../components/DownloadCard'
import p from './styles/page.module.css'
import styles from './styles/simplePage.module.css'

// Drop the matching PDFs into public/documents/academic-calendar/ to enable the downloads.
const CALENDARS = [
  ['College Academic Calendar', 'college'],
  ['I Semester 2025 Academic Calendar', 'semester-1-2025'],
  ['II Semester 2024 Academic Calendar', 'semester-2-2024'],
  ['III Semester 2024 Academic Calendar', 'semester-3-2024'],
  ['IV Semester 2023 Academic Calendar', 'semester-4-2023'],
  ['V Semester 2023 Academic Calendar', 'semester-5-2023'],
  ['VI Semester 2022 Academic Calendar', 'semester-6-2022'],
  ['VII Semester 2022 Academic Calendar', 'semester-7-2022'],
  ['Rules and Regulations', 'rules-and-regulations'],
  ['2026 Batch - I Year - I Semester - Agriculture', 'batch-2026-agriculture'],
  ['2026 Batch - I Year - I Semester - Horticulture', 'batch-2026-horticulture'],
  ['2025 Batch - II Year - III Semester - Agriculture', 'batch-2025-agriculture'],
  ['2024 Batch - III Year - V Semester - Agriculture', 'batch-2024-agriculture'],
  ['2023 Batch - IV Year - VII Semester - Agriculture', 'batch-2023-agriculture'],
]

export default function AcademicCalendar() {
  return (
    <div className={p.page}>
      <section className={`${p.section} ${styles.slate}`}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.head}>
            <h1 className={styles.title}>Academic <span className={p.yellow}>Calendar</span></h1>
            <p className={styles.lead}>
              Stay informed with the official academic schedule, including semester timelines, important academic events,
              examinations, holidays, and key dates that guide your learning journey throughout the academic year.
            </p>
          </div>
          <div className={p.grid3}>
            {CALENDARS.map(([title, slug]) => (
              <DownloadCard key={slug} title={title} href={`/documents/academic-calendar/${slug}.pdf`} />
            ))}
          </div>
        </div>
      </section>

      <div className={styles.ctaGap} />
      <CtaBanner />
    </div>
  )
}
