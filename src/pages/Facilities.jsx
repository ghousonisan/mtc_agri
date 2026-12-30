import CtaBanner from '../components/CtaBanner'
import p from './styles/page.module.css'
import s from './styles/simplePage.module.css'
import styles from './styles/facilities.module.css'

const img = (slug) => `/images/facilities/${slug}.webp`

const FACILITIES = [
  { title: 'Smart Classrooms', image: img('smart-classrooms'), text: 'Modern smart classrooms equipped with advanced teaching technology, comfortable seating, and interactive learning facilities for an enhanced academic experience.' },
  { title: 'Laboratories', image: img('laboratories'), text: 'MTCA features 17 advanced laboratories, including Plant Tissue Culture, Central Instrumentation, R&D, and Meteorological facilities, providing hands-on learning, research, and innovation opportunities.' },
  { title: 'Library', image: img('library'), text: 'The MTCA Library features an extensive collection of agricultural resources, digital learning facilities, and modern library services, supporting academic excellence, research, and lifelong learning.' },
  { title: 'Hostel', image: img('hostel'), text: 'MTCA provides safe, comfortable, and well-maintained hostel facilities with modern amenities, hygienic dining, 24/7 support, and a disciplined environment that promotes academic and personal growth.' },
  { title: 'National Service Scheme (NSS)', image: img('nss'), text: 'NSS promotes social responsibility by addressing community issues through village camps focused on cleanliness, hygiene, tree planting, soil sampling, and organic farming.' },
  { title: 'Sports', image: img('sports'), text: 'Modern sports facilities, yoga, and fitness programmes foster physical excellence, teamwork, discipline, and holistic student development.' },
  { title: 'Yoga', image: img('yoga'), text: 'Yoga is key to the wellness program, offering training in asanas, pranayama, and meditation to boost physical health, mental balance, and well-being among students.' },
  { title: 'Transportation', image: img('transportation'), text: 'MTCA provides well-managed transportation facilities for educational tours, industrial visits, field trips, and extension activities, ensuring safe, convenient, and enriching learning experiences beyond the classroom.' },
  { title: 'Auditorium', image: img('seminar-hall'), text: 'A spacious, acoustically treated auditorium for hosting guest lectures, workshops, cultural events, and national conferences.' },
  { title: 'Cafeteria', image: img('cafeteria'), text: 'Hygienic cafeteria serving nutritious and delicious meals and snacks.' },
]

export default function Facilities() {
  return (
    <div className={p.page}>
      <section className={`container ${p.section} ${s.inner}`}>
        <div className={`${s.head} ${s.headTight}`}>
          <h1 className={s.title}>Our Facilities</h1>
          <p className={`${s.lead} ${styles.lead}`}>
            A world-class learning environment equipped with modern infrastructure to support academic excellence and
            holistic development.
          </p>
        </div>
        <div className={p.grid2}>
          {FACILITIES.map((f) => (
            <article key={f.title} className={styles.card}>
              <img src={f.image} alt={f.title} loading="lazy" />
              <div className={styles.text}>
                <h2>{f.title}</h2>
                <p>{f.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
