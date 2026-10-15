import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import { albumPath } from '../data/gallery'
import p from './styles/page.module.css'
import styles from './styles/news.module.css'

const img = (slug) => `/images/news/${slug}.webp`

// `album` links an event to its photo album; `href` points at a downloadable notice
// (drop the PDFs into public/documents/news/).
const POSTS = [
  {
    type: 'Events', date: '27.02.2026', title: '2nd Graduation Invitation 2026', image: img('graduation-2026'),
    text: 'Mother Teresa College of Agriculture will host its 2nd Graduation Day on 27 February 2026 at 11:00 AM at the MTCA Auditorium. The ceremony will celebrate the academic achievements of graduating students as they receive their degrees. Distinguished guests and dignitaries will grace the occasion, adding significance to the event.',
    href: '/documents/news/graduation-invitation-2026.pdf',
  },
  {
    type: 'News', date: '14.02.2026', title: 'Notification for Recruitment of Teaching Staff', image: img('recruitment-notification'),
    text: 'Mother Terasa College of Agriculture, Pudukkottai: Assistant Professor Recruitment 2026 - Notification',
    href: '/documents/news/recruitment-notification-2026.pdf',
  },
  {
    type: 'News', date: '14.02.2026', title: 'Recruitment of Teaching Staff', image: img('recruitment-application'),
    text: 'Recruitment of teaching staff application download here',
    href: '/documents/news/recruitment-application-2026.pdf',
  },
  {
    type: 'Events', date: '10.01.2026', title: 'Pongal Celebration at Our Campus', image: img('pongal'),
    text: 'The Pongal celebration was joyfully organized on our campus in the esteemed presence of our Founder, Chairman, Former Health Minister Dr. Vijayabaskar, and Management Members. The event beautifully showcased our rich traditions through various competitions such as Village Traditional Hut decoration, Kolam, Pongal Taste, and Cultural Dance. Students and staff enthusiastically participated, reflecting the spirit of Tamil culture and heritage. The celebration fostered unity, cultural pride, and festive joy, making the event a memorable and meaningful occasion for all.',
    album: 'pongal',
  },
  { type: 'Events', date: '24.12.2025', title: 'Christmas Celebration', image: img('christmas'), album: 'christmas' },
  { type: 'Events', date: '23.12.2025', title: 'Kisan Diwas – National Farmers Day & Awareness', image: img('kisan-diwas'), album: 'kisan-diwas' },
  { type: 'Events', date: '05.12.2025', title: 'Career Guidance Workshop on Landscape Designing and MOU Signing Ceremony with BSDT', image: img('career-guidance'), album: 'career-guidance' },
  { type: 'Events', date: '05.12.2025', title: 'World Soil Day 2025 Celebration: Healthy Soils for Healthy Cities', image: img('world-soil-day'), album: 'world-soil-day' },
  { type: 'Events', date: '26.11.2025', title: 'Constitution Day Celebration', image: img('constitution-day'), album: 'constitution-day' },
]

export default function News() {
  return (
    <div className={p.page}>
      <PageHero
        image="/images/news/hero.webp"
        title="Events & News"
        highlight="Articles"
        subtitle="Stay updated with the latest campus news, academic achievements, seminars, workshops, conferences, agricultural outreach programmes, and student activities at Mother Terasa College of Agriculture."
      />

      <section className={`container ${styles.list}`}>
        {POSTS.map((post) => (
          <article key={post.title} className={styles.post}>
            <img src={post.image} alt="" className={styles.image} loading="lazy" />
            <div className={styles.body}>
              <div className={styles.text}>
                <p className={styles.meta}>{post.type} | {post.date}</p>
                <h2 className={styles.title}>{post.title}</h2>
                {post.text && <p className={styles.summary}>{post.text}</p>}
              </div>
              {post.album ? (
                <Link to={albumPath(post.album)} className={styles.action} aria-label={`View photos: ${post.title}`}>
                  <img src="/icons/download-white.svg" alt="" width="24" height="24" />
                </Link>
              ) : (
                <a href={post.href} className={styles.action} download aria-label={`Download: ${post.title}`}>
                  <img src="/icons/download-white.svg" alt="" width="24" height="24" />
                </a>
              )}
            </div>
          </article>
        ))}
      </section>

      <CtaBanner />
    </div>
  )
}
