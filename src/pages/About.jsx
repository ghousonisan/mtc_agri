import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CtaBanner from '../components/CtaBanner'
import p from './styles/page.module.css'
import styles from './styles/about.module.css'

const VALUES = ['Excellence', 'Innovation', 'Sustainability', 'Leadership', 'Integrity', 'Service']

const MISSION = [
  'Deliver quality agricultural education.',
  'Promote research and innovation.',
  'Foster sustainable farming.',
  'Encourage entrepreneurship.',
  'Support rural development.',
]

const LEADERS = [
  {
    heading: 'Founder’s Message',
    name: 'Shri. R. Chinnathambi',
    role: 'Founder',
    org: 'Mother Teresa Educational & Charitable Trust',
    image: '/images/about/founder.webp',
    paragraphs: [
      'Our Founder, is widely respected for his contributions to the field of education. With a strong vision to uplift society through knowledge, he has played a key role in establishing and developing institutions that serve students across diverse disciplines.',
      'Driven by a commitment to promote quality education in rural areas, he continues to inspire the institution’s mission of providing accessible, meaningful, and value-based education.',
    ],
  },
  {
    heading: 'Chairman’s Message',
    name: 'Shri. R. C. Uthayakumar, B.A.',
    role: 'Chairman',
    org: 'Mother Teresa Educational & Charitable Trust',
    image: '/images/about/chairman.webp',
    paragraphs: [
      'Our Chairman is a visionary leader, philanthropist, and entrepreneur dedicated to providing value-based education, particularly for students from rural and underserved communities. Through his leadership, the institution has grown into a multi-disciplinary educational group focused on academic excellence and holistic development.',
      'He emphasises bridging theory and practice to equip students with practical skills and real-world knowledge. With a strong commitment to growth, innovation, and social responsibility, he continues to inspire and guide the institution towards a brighter future.',
    ],
  },
  {
    heading: 'Principal’s Message',
    name: 'Prof. Dr. P. P. Mahendran',
    role: 'Principal',
    org: 'Mother Terasa College of Agriculture',
    image: '/images/about/principal.webp',
    imagePosition: 'top',
    paragraphs: [
      'Welcome to Mother Terasa College of Agriculture, where academic excellence, innovation, and practical learning shape future agricultural professionals. We are committed to equipping students with the knowledge, skills, and values needed for modern agriculture and sustainable development.',
      'Through research, field-based education, and industry exposure, we provide a dynamic learning environment that fosters innovation, leadership, and professional growth. We warmly invite aspiring students to join our institution and contribute to the future of agriculture.',
    ],
  },
]

export default function About() {
  return (
    <div className={p.page}>
      <PageHero mobileImage="/images/mobile/about-hero.webp" textWidth={867}
        image="/images/about/hero.webp"
        title="About Mother Terasa"
        highlight="College of Education"
        subtitle="Nurturing competent, compassionate, and innovative educators since 2005."
      />

      <section className={`container ${p.section} ${styles.compact}`}>
        <div className={`${p.split} ${styles.tight} ${styles.overview}`}>
          <div className={`${p.stack} ${styles.overviewStack}`}>
            <p className={p.eyebrow}>About MTCA</p>
            <h2 className={p.h2}>Institution Overview</h2>
            <div className={p.body}>
              <p>
                Mother Teresa College of Agriculture provides B.Sc.(Hons.) Agriculture and B.Sc.(Hons.) Horticulture
                programmes quality education, practical exposure, and research opportunities to develop future
                agricultural professionals. Established with a vision to transform agricultural education, we blend
                traditional farming wisdom with modern scientific advancements.
              </p>
              <p>
                Our sprawling 157-acre campus serves as a living laboratory where students engage directly with crop
                production, horticulture, and allied agricultural activities.
              </p>
            </div>
          </div>
          <img src="/images/about/overview.webp" alt="College campus" className={`${p.splitImg} ${styles.overviewImg}`} data-reveal="right" />
        </div>
      </section>

      <section className={`container ${p.section} ${styles.compact}`}>
        <div className={`${p.split} ${styles.tight}`}>
          <img src="/images/about/vision.webp" alt="Students in a classroom under the trees" className={`${p.splitImg} ${styles.visionImg}`} loading="lazy" data-reveal="left" />
          <div className={styles.visionText} data-reveal="right">
            <div className={p.stack}>
              <h2 className={p.h2Green}>Our Vision</h2>
              <p className={p.body}>
                To become a centre of excellence in agricultural education, research, and innovation, producing globally
                competent professionals who contribute to sustainable agriculture and rural development.
              </p>
            </div>
            <div className={p.stack}>
              <h2 className={p.h2Green}>Our Mission</h2>
              <ul className={`${p.body} ${p.bullets} ${styles.mission}`}>
                {MISSION.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={`${p.section} ${p.tinted} ${styles.compact}`}>
        <div className={`container ${styles.values}`}>
          <SectionHeading title="Core Values" />
          <p className={styles.valuesLead}>The principles that guide our institution's culture and decision-making.</p>
          <ul className={styles.valueList}>
            {VALUES.map((v) => <li key={v} className={styles.value} data-reveal="zoom">{v}</li>)}
          </ul>
        </div>
      </section>

      <section className={`container ${p.section} ${styles.leaders} ${styles.compact}`}>
        <div className={styles.leadersHead}>
          <h2 className={styles.leadersTitle}>Leadership Messages</h2>
          <p className={styles.leadersLead}>
            Meet the visionary leaders whose guidance, experience, and commitment continue to shape the growth and
            excellence of Mother Terasa College of Agriculture.
          </p>
        </div>
        {LEADERS.map((l) => (
          <article key={l.heading} className={`${p.split} ${styles.leader} ${styles.tight}`}>
            <div className={styles.leaderText} data-reveal="left">
              <h3 className={styles.leaderHeading}>{l.heading}</h3>
              <p>
                <strong className={p.yellow}>{l.name}</strong>
                <br />
                <strong className={p.yellow}>{l.role}</strong>
                <span className={p.yellow}>, </span>
                {l.org}
              </p>
              {l.paragraphs.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
            </div>
            <img
              src={l.image}
              alt={l.name}
              className={`${p.splitImg} ${styles.leaderImg}`}
              data-reveal="zoom"
              style={l.imagePosition ? { objectPosition: l.imagePosition } : undefined}
              loading="lazy"
            />
          </article>
        ))}
      </section>

      <CtaBanner />
    </div>
  )
}
