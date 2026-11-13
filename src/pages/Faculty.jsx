import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import FacultyCard, { FacultyGrid } from '../components/FacultyCard'
import { FACULTY } from '../data/faculty'
import p from './styles/page.module.css'

export default function Faculty() {
  return (
    <div className={p.page}>
      <PageHero mobileImage="/images/mobile/faculty-hero.webp" textWidth={740}
        image="/images/faculty/hero.webp"
        title="Meet Our"
        highlight="Expert Faculty"
        subtitle="Our experienced faculty members are dedicated to nurturing future agricultural professionals through quality education, innovation research, practical training and unwavering academic mentorship."
      />

      <div className={`container ${p.section} ${p.groups}`}>
        {FACULTY.map((dept) => (
          <section key={dept.key} className={p.group}>
            <h2 className={`${p.h2} ${p.yellow}`}>{dept.department}</h2>
            <FacultyGrid>
              {dept.members.map((m) => <FacultyCard key={m.name} {...m} />)}
            </FacultyGrid>
          </section>
        ))}
      </div>

      <CtaBanner />
    </div>
  )
}
