import CtaBanner from '../components/CtaBanner'
import p from './styles/page.module.css'
import styles from './styles/simplePage.module.css'

const PHOTOS = ['/images/exam/hall-1.webp', '/images/exam/hall-2.webp', '/images/exam/hall-3.webp']

export default function ExamCell() {
  return (
    <div className={p.page}>
      <section className={`container ${p.section} ${styles.inner}`}>
        <h1 className={`${styles.title} ${styles.trim}`}>Examination <span className={p.yellow}>Cell</span></h1>
        <div className={styles.strip} data-reveal="zoom">
          {PHOTOS.map((src) => <img key={src} src={src} alt="Students writing examinations" />)}
        </div>
        <p className={styles.justified} data-reveal="up">
          The Examination Cell of Mother Teresa College of Agriculture, affiliated to Tamil Nadu Agricultural University
          (TNAU), Coimbatore, plays a pivotal role in the academic administration of the institution. It functions as a
          central coordinating body responsible for the smooth conduct of examinations in accordance with the rules,
          regulations, and academic calendar prescribed by TNAU. The Exam Cell ensures transparency, fairness, and
          efficiency in all examination-related activities, including student registration, timetable preparation, hall
          ticket issuance, conduct of theory and practical examinations, evaluation procedures, result processing, and
          dissemination. By strictly adhering to TNAU guidelines and maintaining high standards of confidentiality and
          integrity, the Examination Cell supports the academic mission of the college and upholds the credibility of the
          evaluation system. It also serves as a vital link between the university and students, facilitating effective
          communication and timely resolution of examination-related matters, thereby contributing to the overall academic
          excellence of Mother Teresa College of Agriculture.
        </p>
      </section>

      <CtaBanner />
    </div>
  )
}
