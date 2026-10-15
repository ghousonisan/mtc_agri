import { useState } from 'react'
import Button from '../components/Button'
import CtaBanner from '../components/CtaBanner'
import SectionHeading from '../components/SectionHeading'
import ApplyButton from '../components/ApplyButton'
import styles from './styles/home.module.css'

const STATS = [
  { icon: '/icons/user-group.svg', value: '600+', label: 'Happy Students' },
  { icon: '/icons/graduation-cap.svg', value: '30+', label: 'Faculty Members' },
  { icon: '/icons/champion.svg', value: '98%', label: 'Academic Success' },
  { icon: '/icons/award-03.svg', value: '25+', label: 'Years of Excellence' },
]

const PROGRAMS = [
  {
    image: '/images/home/program-agriculture.webp',
    title: 'B.Sc. (Hons.) Agriculture',
    description:
      'A comprehensive programme covering crop production, soil science, plant protection, agricultural economics, and sustainable farming.',
    meta: '4 Years Duration | 10+2 Science Eligibility | Extensive Field Training',
    to: '/academics/bsc-agriculture',
  },
  {
    image: '/images/home/program-horticulture.webp',
    title: 'B.Sc. (Hons.) Horticulture',
    description:
      'A specialised programme focusing on fruits, vegetables, floriculture, nursery management, and protected cultivation.',
    meta: '4 Years Duration | 10+2 Science Eligibility | Modern Nursery Training',
    to: '/academics/bsc-horticulture',
  },
]

const REASONS = [
  { icon: '/icons/book-open-02.svg', label: 'Research-Based Learning' },
  { icon: '/icons/tractor.svg', label: 'Practical Farm Training' },
  { icon: '/icons/mentoring.svg', label: 'Experienced Faculty' },
  { icon: '/icons/test-tube-01.svg', label: 'Modern Laboratories' },
  { icon: '/icons/award-04.svg', label: 'Industry Exposure' },
  { icon: '/icons/medal-first-place.svg', label: 'Placement Support' },
]

const CAMPUS = [
  { image: '/images/home/campus-library.webp', label: 'Library' },
  { image: '/images/home/campus-labs.webp', label: 'Labs' },
  { image: '/images/home/campus-sports.webp', label: 'Sports' },
  { image: '/images/home/campus-hostel.webp', label: 'Hostel' },
  { image: '/images/home/campus-auditorium.webp', label: 'Auditorium' },
  { image: '/images/home/campus-cafeteria.webp', label: 'Cafeteria' },
]

// Desktop (w × h on a 1280 row) and mobile (mw × mh on a 343 row) sizes from the Figma frames;
// `mo` is the mobile order, which differs slightly from desktop.
const GALLERY = [
  { n: 1, w: 440, h: 260, mw: 180, mh: 140, mo: 1 },
  { n: 2, w: 300, h: 260, mw: 151, mh: 140, mo: 2 },
  { n: 3, w: 240, h: 260, mw: 151, mh: 140, mo: 3 },
  { n: 4, w: 240, h: 260, mw: 180, mh: 140, mo: 4 },
  { n: 5, w: 360, h: 280, mw: 343, mh: 120, mo: 5 },
  { n: 6, w: 520, h: 280, mw: 343, mh: 140, mo: 6 },
  { n: 7, w: 360, h: 280, mw: 140, mh: 160, mo: 7 },
  { n: 8, w: 240, h: 240, mw: 191, mh: 160, mo: 8 },
  { n: 9, w: 240, h: 240, mw: 190, mh: 160, mo: 9 },
  { n: 10, w: 500, h: 240, mw: 343, mh: 160, mo: 11 },
  { n: 11, w: 240, h: 240, mw: 141, mh: 160, mo: 10 },
]

const REVIEWS = [
  {
    quote:
      'MTCA provided me with the perfect balance of academic learning and practical exposure. The research farm, laboratory sessions, and supportive faculty helped me build a strong foundation for my career in agriculture.',
    name: 'M. Pradeep (2020-24)',
    program: 'B.Sc. (Hons.) Agriculture',
    avatar: '/images/home/avatar-1.webp',
  },
  {
    quote:
      'The hands-on training and field visits gave me valuable industry exposure. The faculty members were always approachable and encouraged us to participate in research and innovation activities.',
    name: 'M. Swasthika (2021-25)',
    program: 'B.Sc. (Hons.) Agriculture',
    avatar: '/images/home/avatar-2.webp',
  },
  {
    quote:
      'The practical learning environment at MTCA prepared me for real-world challenges. The placement guidance and career support played a major role in my professional growth.',
    name: 'P. Sivadharani (2020-24)',
    program: 'B.Sc. (Hons.) Agriculture',
    avatar: '/images/home/avatar-3.webp',
  },
  {
    quote:
      'From modern laboratories to educational tours, every experience at MTCA helped me gain confidence and develop both technical and professional skills.',
    name: 'PT. Monica (2017-21)',
    program: 'Alumni',
    avatar: '/images/home/avatar-4.webp',
  },
  {
    quote:
      'MTCA shaped my career through practical training, internships, and industry exposure. I am proud to be a part of this institution.',
    name: 'S. Vinothkumar (2017-21)',
    program: 'Alumni',
    avatar: '/images/home/avatar-5.webp',
  },
  {
    quote:
      'The college offers excellent facilities, experienced faculty, and a vibrant campus environment. The learning opportunities beyond the classroom truly make MTCA special.',
    name: 'Tony Sam Jose (2020-24)',
    program: 'B.Sc. (Hons.) Agriculture',
    avatar: '/images/home/avatar-6.webp',
  },
]

// Only the first answer is written in the design; the rest are drawn from the programme pages.
const FAQS = [
  {
    q: 'What programmes are offered at Mother Terasa College of Agriculture?',
    a: 'We offer B.Sc. (Hons.) Agriculture and B.Sc. (Hons.) Horticulture programmes designed to provide comprehensive knowledge and practical experience in agricultural sciences.',
  },
  {
    q: 'What is the duration of the programmes?',
    a: 'Both B.Sc. (Hons.) Agriculture and B.Sc. (Hons.) Horticulture are four-year undergraduate degree programmes, spread across eight semesters.',
  },
  {
    q: 'What are the eligibility requirements for admission?',
    a: 'Candidates should have passed 10+2 (Higher Secondary) with Science subjects. Please refer to the Admission Procedure page for detailed eligibility and eligible streams.',
  },
  {
    q: 'Does the college provide practical training?',
    a: 'Yes. Students receive extensive hands-on training through our college farm, modern laboratories, field visits, educational tours and the Rural Agricultural Work Experience (RAWE) programme.',
  },
  {
    q: 'Are hostel facilities available?',
    a: 'Yes, the college provides comfortable hostel accommodation with a cafeteria and a safe, supportive campus environment for students.',
  },
]

function FaqItem({ q, a, open, onToggle, id }) {
  return (
    <div className={`${styles.faqItem} ${open ? styles.faqOpen : ''}`} data-reveal="up">
      <h3 className={styles.faqHeading}>
        <button
          type="button"
          className={styles.faqQuestion}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-trigger`}
          onClick={onToggle}
        >
          <span>{q}</span>
          <span className={styles.faqIcon} aria-hidden="true">
            {open ? (
              <img src="/icons/faq-open.svg" alt="" className={styles.faqIconOpen} />
            ) : (
              <img src="/icons/faq-closed.svg" alt="" width="20" height="20" />
            )}
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-trigger`} className={styles.faqAnswer} hidden={!open}>
        <p>{a}</p>
      </div>
    </div>
  )
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className={styles.page}>
      {/* Hero + stats */}
      <section className={styles.heroWrap}>
        <div className={styles.hero}>
          <img src="/images/home/hero.webp" alt="" className={styles.heroBg} fetchPriority="high" />
          <div className={styles.heroShade} />
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>
                Cultivating Knowledge, <span className={styles.highlight}>Growing Future</span> Agricultural Leaders
              </h1>
              <p className={styles.heroLead}>
                Empowering students through scientific agriculture, practical field training, research excellence, and
                sustainable farming practices.
              </p>
            </div>
            <div className={styles.btnRow}>
              <Button to="/academics/bsc-agriculture" variant="glass">Explore Programs</Button>
              <ApplyButton />
            </div>
          </div>
        </div>

        <div className={styles.stats} data-reveal="zoom">
          {STATS.map((s, i) => (
            <div key={s.label} className={styles.statGroup}>
              {i > 0 && <img src="/icons/stat-divider.svg" alt="" className={styles.statDivider} />}
              <div className={styles.stat}>
                <img src={s.icon} alt="" width="60" height="60" />
                <div className={styles.statText}>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className={`${styles.container} ${styles.about}`}>
        <img src="/images/home/about.webp" alt="Students at Mother Terasa College of Agriculture" className={styles.aboutImg} loading="lazy" data-reveal="left" />
        <div className={styles.aboutBody} data-reveal="right">
          <SectionHeading
            align="left"
            eyebrow="About MTCA"
            title="A Legacy of Agricultural Excellence"
          />
          <div className={styles.aboutCopy}>
            <p>
              Mother Terasa College of Agriculture is committed to developing future agricultural professionals through
              academic excellence, practical learning, research innovation, and sustainable farming practices.
            </p>
            <p>
              Our institution provides a comprehensive learning ecosystem where students don't just study
              agriculture—they live it. With expansive research farms and modern laboratories, we bridge the gap between
              theoretical knowledge and practical application.
            </p>
          </div>
          <Button to="/about" variant="text" iconRight="/icons/arrow-right-green.svg">Learn More About Us</Button>
        </div>
      </section>

      {/* Programs */}
      <section className={`${styles.container} ${styles.section}`}>
        <SectionHeading
          eyebrow="Our Academic Offerings"
          title="Program Offered"
          subtitle="Comprehensive degree programs designed to create industry-ready agricultural professionals."
        />
        <div className={styles.programs}>
          {PROGRAMS.map((p) => (
            <article key={p.title} className={styles.programCard}>
              <img src={p.image} alt="" className={styles.programImg} loading="lazy" />
              <div className={styles.programBody}>
                <div className={styles.programText}>
                  <p className={styles.programEyebrow}>Undergraduate</p>
                  <h3 className={styles.programTitle}>{p.title}</h3>
                  <p>{p.description}</p>
                  <p>{p.meta}</p>
                </div>
                <Button to={p.to} iconRight="/icons/arrow-right-white.svg">Explore Program</Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why choose */}
      <section className={styles.why}>
        <img src="/images/home/why-bg.webp" alt="" className={styles.whyPattern} loading="lazy" />
        <div className={styles.whyInner}>
          <div className={styles.whyContent} data-reveal="left">
            <SectionHeading align="left" tone="light" eyebrow="Why Choose MTCA" title="Building the Future of Farming" />
            <ul className={styles.reasons}>
              {REASONS.map((r) => (
                <li key={r.label} className={styles.reason}>
                  <span className={styles.reasonIcon}>
                    <img src={r.icon} alt="" width="24" height="24" />
                  </span>
                  {r.label}
                </li>
              ))}
            </ul>
          </div>
          <img src="/images/home/why.webp" alt="Students in the field" className={styles.whyImg} loading="lazy" data-reveal="right" />
        </div>
      </section>

      {/* Campus life */}
      <section className={`${styles.container} ${styles.section}`}>
        <SectionHeading
          title="Campus Life"
          subtitle="Experience world-class facilities and a vibrant campus environment"
        />
        <div className={styles.campus}>
          {CAMPUS.map((c) => (
            <div key={c.label} className={styles.campusCard} data-reveal="zoom">
              <img src={c.image} alt="" loading="lazy" />
              <span>{c.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className={`${styles.container} ${styles.section}`}>
        <SectionHeading
          title="Gallery"
          subtitle="Explore moments that reflect our vibrant campus life, achievements and community spirit."
        />
        <div className={styles.gallery}>
          {GALLERY.map((g) => (
            <img
              key={g.n}
              src={`/images/home/gallery-${g.n}.webp`}
              alt=""
              loading="lazy"
              className={styles.galleryImg}
              data-reveal="zoom"
              style={{ '--w': g.w, '--h': `${g.h}px`, '--mw': g.mw, '--mh': `${g.mh}px`, '--mo': g.mo }}
            />
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className={`${styles.container} ${styles.section}`}>
        <SectionHeading
          eyebrow="Student Reviews"
          title="What Our Students Say"
          subtitle="Hear from our students and alumni about their journey at MTCA."
        />
        <div className={styles.reviews}>
          {REVIEWS.map((r) => (
            <figure key={r.name} className={styles.review}>
              <div className={styles.reviewTop}>
                <img src="/icons/quote.svg" alt="" className={styles.quoteMark} />
                <blockquote>{r.quote}</blockquote>
              </div>
              <figcaption className={styles.reviewFoot}>
                <img src="/icons/review-line.svg" alt="" className={styles.reviewLine} />
                <div className={styles.reviewer}>
                  <img src={r.avatar} alt="" width="48" height="48" />
                  <div>
                    <p className={styles.reviewerName}>{r.name}</p>
                    <p className={styles.reviewerProgram}>{r.program}</p>
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaBanner />

      {/* FAQ */}
      <section className={`${styles.container} ${styles.section}`}>
        <SectionHeading
          eyebrow="Got Questions?"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about studying at MTCA."
        />
        <div className={styles.faqs}>
          {FAQS.map((f, i) => (
            <FaqItem
              key={f.q}
              id={`faq-${i}`}
              q={f.q}
              a={f.a}
              open={openFaq === i}
              onToggle={() => setOpenFaq((cur) => (cur === i ? null : i))}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
