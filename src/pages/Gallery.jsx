import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import { ALBUMS, LIFE_HERO, albumPath } from '../data/gallery'
import p from './styles/page.module.css'
import styles from './styles/gallery.module.css'

export default function Gallery() {
  return (
    <div className={p.page}>
      <PageHero {...LIFE_HERO} />

      <section className={`container ${p.section}`}>
        <div className={styles.albums}>
          {ALBUMS.map((a) => (
            <Link key={a.slug} to={albumPath(a.slug)} className={styles.album} data-reveal="up">
              <img src={a.cover} alt="" loading="lazy" />
              <div className={styles.albumMeta}>
                <span>{a.label}</span>
                <span className={styles.count}>
                  <img src="/icons/photos.svg" alt="" width="24" height="24" />
                  {String(a.count).padStart(2, '0')}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
