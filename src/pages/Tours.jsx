import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import TourSlider from '../components/TourSlider'
import { albumPath } from '../data/gallery'
import p from './styles/page.module.css'
import s from './styles/simplePage.module.css'
import styles from './styles/tours.module.css'

const slides = (dir) => Array.from({ length: 9 }, (_, i) => `/images/tours/${dir}/0${i + 1}.webp`)

const TOURS = [
  {
    title: 'All India',
    highlight: 'Tour',
    photos: slides('all-india'),
    album: 'all-india-tour',
    text: 'The final-year students undertook an extensive and enriching All India Study Tour as part of their academic curriculum. A total number of students participated in this 20-day academic expedition, during which they visited 17 renowned institutes and organizations across various states of India. The tour provided valuable exposure to diverse agricultural practices, cutting-edge technologies, and institutional operations. The itinerary covered several key regions, including Karnataka (Bengaluru), Telangana, New Delhi, Uttarakhand, and Chandigarh, among others. Overall, the study tour proved to be a pivotal experience in the students’ academic journey, fostering practical learning, professional growth, and the creation of lasting memories.',
  },
  {
    title: 'Short',
    highlight: 'Tour',
    photos: slides('short'),
    album: 'short-tour',
    text: 'The second-year students undertook a study tour designed to enrich their learning experience through exposure to a diverse range of educational and research institutions. During this comprehensive tour, they visited a total of 20 renowned state and central research institutes, each contributing uniquely to their academic growth and professional development.',
  },
  {
    title: 'Exposure',
    highlight: 'Visit',
    photos: slides('exposure'),
    album: 'exposure-visit',
    text: 'The students visited a variety of locations and organizations as part of the course, gaining useful knowledge and hands-on experience. Every visit made a distinct contribution to improving their academic comprehension and fostering their general professional growth.',
  },
]

export default function Tours() {
  return (
    <div className={p.page}>
      <PageHero
        image="/images/tours/hero.webp"
        title="Educational Tours & Field Visits at Mother Terasa College of"
        highlight="Agriculture"
        subtitle="Experience agriculture beyond the classroom through educational tours and field visits that provide practical exposure to modern farming, agricultural research, agribusiness, and sustainable agricultural practices."
      />

      <div className={`container ${p.section} ${styles.tours}`}>
        {TOURS.map((t) => (
          <section key={t.album} className={styles.tour}>
            <h2 className={s.title}>{t.title} <span className={p.yellow}>{t.highlight}</span></h2>
            <TourSlider photos={t.photos} />
            <p className={styles.text} data-reveal="up">{t.text}</p>
            <Link to={albumPath(t.album)} className={styles.more}>
              View full gallery
              <img src="/icons/arrow-right-green.svg" alt="" width="24" height="24" />
            </Link>
          </section>
        ))}
      </div>

      <CtaBanner />
    </div>
  )
}
