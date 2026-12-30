import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { albumPath } from '../data/gallery'
import p from './styles/page.module.css'
import styles from './styles/news.module.css'

const img = (slug) => `/images/news/${slug}.webp`

// `album` links an event to its photo album; `href` points at a downloadable notice
// (drop the PDFs into public/documents/news/).
const POSTS = [
  {
    type: 'Events', date: '22.12.2026', title: 'State Level Stakeholders Meeting on Natural Farming', image: img('natural-farming'), alt: 'State Level Stakeholders Meeting on Natural Farming poster, 22.12.2026, MTCA Auditorium', fit: 'contain',
  },
  {
    type: 'Events', date: '24.11.2026', title: 'Fresher’s Day 2K26', image: img('freshers'), alt: 'Fresher’s Day 2K26 stage and audience',
    album: 'freshers',
  },
  {
    type: 'Events', date: '28.09.2026', title: 'Student Awareness Programme on Anti-Drug Abuse, Anti-Ragging and Road Safety', image: img('anti-ragging-awareness'), alt: 'Anti-Ragging Awareness Programme for first-year students with police officials',
    text: 'A student awareness programme on Anti-Drug Abuse, Anti-Ragging and Road Safety was conducted for I Year B.Sc. (Hons.) Agriculture and Horticulture students. Mr. Sattanathan, Inspector of Police, Illuppur, addressed the students on preventing drug abuse, keeping the campus ragging-free, and road safety practices such as wearing helmets, avoiding triple riding and refraining from footboard travel. Dr. Johnny Subakar Ivin welcomed the dignitaries and Mr. L. Kanagaraj, NSS Coordinator, proposed the vote of thanks.',
  },
  {
    type: 'Events', date: 'September 2026', title: 'Drug Abuse Prevention and Child Protection Awareness Programme', image: img('anti-drug-child-protection'), alt: 'Dignitaries releasing Nasha Mukt Bharat Abhiyaan awareness posters on drug abuse and child protection',
    text: 'Mother Terasa College of Agriculture & Horticulture and Mother Terasa College of Engineering and Technology jointly organised an awareness programme on Drug Abuse Prevention and Child Protection under the Nasha Mukt Bharat Abhiyaan. Officials from the Department of Child Welfare and Social Services, police personnel and faculty members released awareness posters on the dangers of tobacco use and ways to stay healthy, and shared the counselling helpline 14416 with students.',
  },
  {
    type: 'News', date: 'September 2026', title: 'CM Trophy Volleyball Tournament – First Place', image: '/images/news/cm-trophy.webp', alt: 'CM Trophy Volleyball Tournament winning team',
    text: 'Our students secured First Place in the Pudukkottai District-Level CM Trophy Volleyball Tournament. The team comprised A. Vinya, S. Brajitha, M. Deepika, U. Dharmitha, S. Yazhini, K. Jayalakshmi, N. Jamuna, G. Nivanjalin, S. Nandhini, M. Durga, A. Visvakeerthika, C. Jayasri and T. Sri Nikitha. M. Durga, A. Visvakeerthika, C. Jayasri and T. Sri Nikitha were selected to represent Pudukkottai District at the State-Level tournament. The college congratulates all participants and wishes the selected students great success.',
  },
  // No picture yet - uncomment and set `image` once available
  // {
  //   type: 'Events', date: '16.09.2026', title: '10th Orientation Programme for Freshers – 2026', image: img('orientation-2026'),
  //   text: 'The 10th Orientation Programme was organised at the MTCA Auditorium to welcome newly admitted B.Sc. (Hons.) Agriculture and Horticulture students. Dr. R. Chinnathambi, Founder, Dr. C. Vijayabaskar, Former Minister for Health and Family Welfare, and Thiru. R. C. Uthayakumar, Chairman, MTGI, graced the occasion, with felicitation by Dr. P. P. Mahendran, Principal, and Dr. T. Poongundran, Director, MTGI. Their addresses inspired the freshers to pursue academic excellence, develop professional skills and uphold institutional values.',
  // },
  {
    type: 'Events', date: '01.09.2026', title: 'NSS Special Camp at Meiyagoundanpatti', image: '/images/news/nss.webp', alt: 'NSS Special Camp volunteers at Meiyagoundanpatti',
    text: 'The NSS Special Camp was held at Meiyagoundanpatti from 1st to 7th September 2026. Awareness programmes, rallies, medical and veterinary camps, training sessions, competitions and village cleanliness drives covered road safety, drug and TB prevention, healthcare, agriculture, animal welfare and environmental protection. Students gained practical knowledge in mushroom cultivation, beekeeping, Parthenium weed management, and kitchen and terrace gardening, while strengthening the bond between the college and the rural community.',
  },
  {
    type: 'Events', date: 'August 2026', title: '80th Birthday Celebration of the Founder', image: '/images/news/birthday.webp', alt: 'Founder’s 80th birthday celebration',
    text: 'The 80th birthday of the Founder, Dr. R. Chinnathambi, was celebrated at the MTCA Auditorium with staff members from all 14 institutions of the Mother Terasa Group of Institutions. Dr. P. P. Mahendran, Principal, along with faculty and staff of MTCA, conveyed warm wishes and presented a special gift in appreciation of the Founder’s visionary leadership and contributions to education.',
  },
  {
    type: 'Events', date: '16.08.2026', title: '21st Parthenium Awareness Week', image: '/images/news/awareness.webp', alt: 'Parthenium Awareness Week participants',
    text: 'The 21st Parthenium Awareness Week was observed from 16 to 22 August 2026 to create awareness about the harmful effects of Parthenium hysterophorus and the importance of Integrated Weed Management. Dr. K. Pooja, Assistant Professor (Agronomy), demonstrated composting of collected Parthenium plants into organic manure. The programme concluded with the message, "Control Weeds, Protect Health and Preserve the Environment."',
  },
  {
    type: 'Events', date: '15.08.2026', title: '80th Independence Day Celebration', image: '/images/news/independance.webp', alt: 'Independence Day celebration group photo',
    text: 'The 80th Independence Day was celebrated at the Mother Terasa Group of Institutions with the participation of 14 constituent colleges, and Dr. C. Vijayabaskar, Former Minister, as Special Guest. Students of Mother Teresa College of Agriculture secured First Prize in the March Past and Third Prize in Cultural Competitions.',
  },
  {
    type: 'Events', date: '11.08.2026', title: 'Anti-Drug Pledge', image: '/images/news/pledge.webp', alt: 'Anti-Drug Pledge students in formation',
    text: 'Dr. P. P. Mahendran, Principal, administered an Anti-Drug Pledge to 164 students and faculty members to raise awareness about the harmful consequences of drug abuse and promote a healthy, drug-free lifestyle.',
  },
  {
    type: 'Events', date: '04.08.2026', title: 'Educational Visit to Seed Testing Laboratory and Seed Processing Unit', image: '/images/news/edu-visit-2.webp', alt: 'Students at the Seed Testing Laboratory',
    text: '55 students from the 2023 and 2025 batches visited the Seed Testing Laboratory, Thirukkokarnam, and the Seed Processing Unit and State Seed Farms, Annapannai. They learned about seed production, processing, quality testing, sampling, certification and storage from Mrs. Sumithra, Agricultural Officer-cum-Seed Analyst, and Mr. Karunamoorthy, Agricultural Officer.',
  },
  {
    type: 'Events', date: '29.07.2026', title: 'Farewell Day Celebration – 2022 Batch (GRIFFINDORZ)', image: '/images/news/farewell.webp', alt: 'Farewell celebration of the 2022 batch',
    text: 'A farewell programme was organised for the outgoing 2022 batch of 48 students, "GRIFFINDORZ", under the guidance of Thiru. R. C. Uthayakumar, Chairman, and Dr. P. P. Mahendran, Principal. Faculty and junior students extended their best wishes, graduating students shared their experiences and gratitude, and the celebration included cultural activities.',
  },
  {
    type: 'Events', date: '23.07.2026', title: 'Two-Day Educational Exposure Visit', image: '/images/news/edu-visit.webp', alt: 'Students at ICAR-CICR during the exposure visit',
    text: 'First-year B.Sc. (Hons.) Agriculture students visited the Veterinary College and Research Institute, Namakkal, on 23rd July, and ICAR-CICR, ICAR-CIRCOT and Tamil Nadu Agricultural University, Coimbatore, on 24th July. They gained exposure to livestock management, cotton production and fibre quality assessment, soil and water testing at the SOTAC Laboratory, the Insect Museum, Agri Incubation Centre and Mushroom Production Unit.',
  },
  {
    type: 'Events', date: '13.07.2026', title: 'Sports Day Celebration – IGNITES’2K26', image: '/images/news/sports.webp', alt: 'Sports Day IGNITES’2K26',
    text: 'The Sports Day celebration "IGNITES’2K26" was held from 13 to 17 July 2026 at the MTGI playground. The valedictory function on 17 July was presided over by Dr. C. Vijayabaskar, Former Minister for Health and Family Welfare, with Mrs. M. A. Divya, Deputy Superintendent of Police, Illuppur, and Mr. S. M. Sattanathan, Inspector of Police, Illuppur, as Chief Guests, who distributed prizes to the winners.',
  },
  {
    type: 'Events', date: '04.07.2026', title: 'My Bharat Portal Registration', image: '/images/news/bharat.webp', alt: 'My Bharat Portal registration in the computer laboratory',
    text: 'The NSS unit organised a My Bharat Portal registration drive for first- and second-year students at the college computer laboratory, encouraging participation in volunteering programmes, social initiatives and nation-building activities.',
  },
  {
    type: 'Events', date: '03.07.2026', title: 'Engulf Enriched English (EEE) Programme', image: '/images/news/eee.webp', alt: 'Engulf Enriched English programme session',
    text: 'The Engulf Enriched English (EEE) Programme was conducted at the AV Hall with Dr. M. Nallathambi, Professor of English, Mother Terasa College of Engineering and Technology, as resource person. The session focused on English communication skills, fluency and confidence for interviews, professional interactions and career advancement.',
  },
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
    <div className={`${p.page} ${styles.page}`}>
      <PageHero mobileImage="/images/mobile/news-hero.webp" textWidth={720}
        image="/images/news/hero.webp"
        title="Events & News"
        highlight="Articles"
        subtitle="Stay updated with the latest campus news, academic achievements, seminars, workshops, conferences, agricultural outreach programmes, and student activities at Mother Terasa College of Agriculture."
      />

      <section className={`container ${styles.list}`}>
        {POSTS.map((post) => (
          <article key={post.title} className={styles.post}>
            <img src={post.image} alt={post.alt || ''} className={`${styles.image} ${post.fit === 'contain' ? styles.imageContain : ''}`} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            <div className={styles.body}>
              <div className={styles.text}>
                <p className={styles.meta}>{post.type} | {post.date}</p>
                <h2 className={styles.title}>{post.title}</h2>
                {post.text && <p className={styles.summary}>{post.text}</p>}
              </div>
              {/*post.album ? (
                <Link to={albumPath(post.album)} className={styles.action} aria-label={`View photos: ${post.title}`}>
                  <img src="/icons/download-white.svg" alt="" width="24" height="24" />
                </Link>
              ) : (
                <a href={post.href} className={styles.action} download aria-label={`Download: ${post.title}`}>
                  <img src="/icons/download-white.svg" alt="" width="24" height="24" />
                </a>
              )*/}
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
