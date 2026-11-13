import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import DownloadCard from '../components/DownloadCard'
import p from './styles/page.module.css'
import s from './styles/simplePage.module.css'

export default function Iqac() {
  return (
    <div className={p.page}>
      <PageHero textWidth={802}
        image="/images/iqac/hero.webp"
        title="Internal Quality Assurance Cell"
        highlight="(IQAC)"
        subtitle="Dedicated to advancing a culture of continuous growth, academic excellence, and quality assurance in agriculture through strategic planning, innovation, and best practices."
      />

      <section className={`container ${p.section}`} style={{ paddingBottom: 60 }}>
        <h2 className={s.title}>Internal Quality Assurance Cell <span className={p.yellow}>(IQAC)</span></h2>
        <div className={`${p.grid4} ${s.iqacGrid}`}>
          <DownloadCard compact title="IQAC" href="/IQAC.pdf" />
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
