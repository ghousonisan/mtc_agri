import CtaBanner from '../components/CtaBanner'
import DownloadCard from '../components/DownloadCard'
import p from './styles/page.module.css'
import styles from './styles/simplePage.module.css'

// Academic Calendars mapped to their respective PDF documents in public/
const CALENDARS = [
  {
    title: 'College Academic Calendar',
    href: encodeURI('/I semester 2026 Batch Academic Calendar.pdf'),
  },
  {
    title: 'I Semester 2026 Batch Academic Calendar',
    href: encodeURI('/I semester 2026 Batch Academic Calendar.pdf'),
  },
  {
    title: 'II Semester Academic Calendar',
    href: '#',
  },
  {
    title: 'III Semester 2025 Batch Revised Academic Calendar',
    href: encodeURI('/III sem(2025 batch) Revised Academic calendar.pdf'),
  },
  {
    title: 'IV Semester Academic Calendar',
    href: '#',
  },
  {
    title: 'V Semester 2024 Batch Revised Academic Calendar',
    href: encodeURI('/V sem(2024 batch) Revised Academic calendar.pdf'),
  },
  {
    title: 'VI Semester Academic Calendar',
    href: '#',
  },
  {
    title: 'VII Semester 2023 Batch Revised Academic Calendar',
    href: encodeURI('/VII Sem(2023 Batch ) Revised Academic calendar.pdf'),
  },
  {
    title: 'Rules and Regulations',
    href: encodeURI('/documents/academic-calendar/rules-and-regulations.pdf'),
  },
  {
    title: '2026 Batch - I Year - I Semester - Agriculture',
    href: encodeURI('/I semester 2026 Batch Academic Calendar.pdf'),
  },
  {
    title: '2026 Batch - I Year - I Semester - Horticulture',
    href: encodeURI('/I semester 2026 Batch Academic Calendar.pdf'),
  },
  {
    title: '2025 Batch - II Year - III Semester - Agriculture',
    href: encodeURI('/III sem(2025 batch) Revised Academic calendar.pdf'),
  },
  {
    title: '2024 Batch - III Year - V Semester - Agriculture',
    href: encodeURI('/V sem(2024 batch) Revised Academic calendar.pdf'),
  },
  {
    title: '2023 Batch - IV Year - VII Semester - Agriculture',
    href: encodeURI('/VII Sem(2023 Batch ) Revised Academic calendar.pdf'),
  },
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
            {CALENDARS.map(({ title, href }) => (
              <DownloadCard key={title} title={title} href={href} />
            ))}
          </div>
        </div>
      </section>

      <div className={styles.ctaGap} />
      <CtaBanner />
    </div>
  )
}
