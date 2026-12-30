import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import { ALBUMS, GALLERY_YEARS, LIFE_HERO, albumPath } from '../data/gallery'
import p from './styles/page.module.css'
import styles from './styles/gallery.module.css'

const ALL = 'All'

export default function Gallery() {
  const [year, setYear] = useState(ALL)
  const albums = year === ALL ? ALBUMS : ALBUMS.filter((a) => a.years.includes(year))

  return (
    <div className={p.page}>
      <PageHero {...LIFE_HERO} mobileImage="/images/mobile/gallery-hero.webp" />

      <section className={`container ${p.section}`}>
        <div className={styles.filters} role="group" aria-label="Filter albums by year">
          {[ALL, ...GALLERY_YEARS].map((y) => (
            <button
              key={y}
              type="button"
              className={`${styles.filter} ${y === year ? styles.filterActive : ''}`}
              aria-pressed={y === year}
              onClick={() => setYear(y)}
            >
              {y}
            </button>
          ))}
        </div>

        {albums.length === 0 && <p className={styles.empty}>No albums for {year} yet.</p>}

        <div className={styles.albums}>
          {albums.map((a) => (
            <Link key={a.slug} to={albumPath(a.slug)} className={styles.album} data-reveal="up">
              <span className={styles.cover}>
                <img src={a.cover} alt={`${a.label} photo album`} loading="lazy" />
              </span>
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
