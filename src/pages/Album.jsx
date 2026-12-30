import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Lightbox from '../components/Lightbox'
import { ALBUMS, LIFE_HERO } from '../data/gallery'
import p from './styles/page.module.css'
import s from './styles/simplePage.module.css'
import styles from './styles/gallery.module.css'

export default function Album() {
  const { slug } = useParams()
  const album = ALBUMS.find((a) => a.slug === slug)
  const [open, setOpen] = useState(null) // { photos, index }

  if (!album) {
    return (
      <section className={`container ${p.section}`} style={{ minHeight: '50vh', justifyContent: 'center' }}>
        <h1 className={s.title}>Album not found</h1>
        <Link to="/life/gallery" className={p.green}>Back to gallery</Link>
      </section>
    )
  }

  return (
    <div className={`${p.page} ${styles.albumPage}`}>
      <PageHero {...LIFE_HERO} image={`/images/gallery/heroes/${album.slug}.webp`} imagePosition={album.heroPosition} />

      <div className={`container ${p.section} ${styles.sections}`}>
        {album.sections.map((sec) => (
          <section key={sec.title + sec.highlight} className={styles.albumSection}>
            <h2 className={`${s.title} ${s.trim}`}>
              {sec.title} {sec.highlight && <span className={p.yellow}>{sec.highlight}</span>}
            </h2>
            <div className={styles.photos}>
              {sec.photos.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={styles.photo}
                  data-reveal="zoom"
                  onClick={() => setOpen({ photos: sec.photos, index: i })}
                  aria-label={`Open photo ${i + 1}`}
                >
                  <img src={src} alt={`${album.label} photo ${i + 1}`} loading="lazy" style={album.photoPosition ? { objectPosition: album.photoPosition } : undefined} />
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      {open &&<Lightbox photos={open.photos} index={open.index} onClose={() => setOpen(null)} />}
    </div>
  )
}
