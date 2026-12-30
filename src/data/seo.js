// Per-page <title> and meta description, applied by useSeo() in App.jsx. Add a route here when you add a page.
const SUFFIX = 'Mother Terasa College of Agriculture'

export const SEO = {
  '/': {
    title: 'Mother Terasa College of Agriculture, Tamil Nadu | Agriculture Courses',
    description:
      'Mother Terasa College of Agriculture, Pudukkottai — B.Sc. (Hons.) Agriculture and Horticulture programmes with practical field training and research excellence.',
  },
  '/about': { title: `About Us | ${SUFFIX}, Pudukkottai`, description: 'Learn about the vision, mission, management and campus of Mother Terasa College of Agriculture, affiliated to Tamil Nadu Agricultural University.' },
  '/our-team': { title: `Our Team – Faculty | ${SUFFIX}`, description: 'Meet the experienced faculty of Mother Terasa College of Agriculture across Crop Management, Crop Improvement, Crop Protection, Horticulture and Social Sciences.' },
  '/academics/bsc-agriculture': { title: `B.Sc. (Hons.) Agriculture Course | ${SUFFIX}`, description: 'Four-year B.Sc. (Hons.) Agriculture degree with extensive field training, laboratories and RAWE at Mother Terasa College of Agriculture, Tamil Nadu.' },
  '/academics/bsc-horticulture': { title: `B.Sc. (Hons.) Horticulture Course | ${SUFFIX}`, description: 'Four-year B.Sc. (Hons.) Horticulture degree covering fruits, vegetables, floriculture and nursery management at Mother Terasa College of Agriculture.' },
  '/academics/admission-procedure': { title: `Admission Procedure & Eligibility | ${SUFFIX}`, description: 'Admission procedure, eligibility and seat details for B.Sc. (Hons.) Agriculture and Horticulture at Mother Terasa College of Agriculture, Pudukkottai.' },
  '/academics/academic-calendar': { title: `Academic Calendar | ${SUFFIX}`, description: 'Download the semester-wise academic calendars for all batches at Mother Terasa College of Agriculture.' },
  '/academics/examination-cell': { title: `Examination Cell | ${SUFFIX}`, description: 'Examination notices, timetables and results for students of Mother Terasa College of Agriculture.' },
  '/academics/scholarships': { title: `Scholarships | ${SUFFIX}`, description: 'Scholarships and financial assistance available to students of Mother Terasa College of Agriculture.' },
  '/academics/placement': { title: `Placement & Career Support | ${SUFFIX}`, description: 'Placement support, career guidance and industry exposure for agriculture graduates of Mother Terasa College of Agriculture.' },
  '/academics/e-learning': { title: `E-Learning | ${SUFFIX}`, description: 'E-learning resources for B.Sc. (Hons.) Agriculture and Horticulture students at Mother Terasa College of Agriculture.' },
  '/departments/crop-management': { title: `Department of Crop Management | ${SUFFIX}`, description: 'Agronomy, soil science, environmental science, microbiology and agricultural engineering at the Department of Crop Management.' },
  '/departments/crop-improvement': { title: `Department of Crop Improvement | ${SUFFIX}`, description: 'Plant breeding, genetics, seed technology and biotechnology at the Department of Crop Improvement.' },
  '/departments/horticulture': { title: `Department of Horticulture | ${SUFFIX}`, description: 'Fruit science, vegetable science, floriculture and nursery management at the Department of Horticulture.' },
  '/departments/crop-protection': { title: `Department of Crop Protection | ${SUFFIX}`, description: 'Entomology and plant pathology teaching and research at the Department of Crop Protection.' },
  '/departments/social-sciences': { title: `Department of Social Sciences | ${SUFFIX}`, description: 'Agricultural economics, extension, computer science and physical education at the Department of Social Sciences.' },
  '/life/facilities': { title: `Campus Facilities | ${SUFFIX}`, description: 'Modern laboratories, library, hostel, sports, auditorium and cafeteria at Mother Terasa College of Agriculture, Illuppur.' },
  '/life/farm': { title: `College Farm & Practical Training | ${SUFFIX}`, description: 'Hands-on learning at the college farm: seed production, orchard, vermicompost, azolla, mushroom, apiary, dairy and more.' },
  '/life/news-events': { title: `News & Events | ${SUFFIX}`, description: 'Latest news, events, achievements and awareness programmes at Mother Terasa College of Agriculture.' },
  '/life/gallery': { title: `Photo Gallery | ${SUFFIX}`, description: 'Photo albums of celebrations, sports, tours, NSS camps and events at Mother Terasa College of Agriculture.' },
  '/life/tours': { title: `Educational Tours | ${SUFFIX}`, description: 'Educational tours and exposure visits for agriculture students of Mother Terasa College of Agriculture.' },
  '/accreditations/committees': { title: `Committees | ${SUFFIX}`, description: 'Statutory and academic committees of Mother Terasa College of Agriculture.' },
  '/accreditations/iqac': { title: `IQAC | ${SUFFIX}`, description: 'Internal Quality Assurance Cell (IQAC) of Mother Terasa College of Agriculture.' },
  '/contact': { title: `Contact Us | ${SUFFIX}, Pudukkottai`, description: 'Address, phone numbers and email of Mother Terasa College of Agriculture, Mettusalai, Illuppur, Pudukkottai, Tamil Nadu – 622102.' },
  '/terms': { title: `Terms & Conditions | ${SUFFIX}`, description: 'Terms and conditions of use for the Mother Terasa College of Agriculture website.' },
  '/privacy': { title: `Privacy Policy | ${SUFFIX}`, description: 'Privacy policy of Mother Terasa College of Agriculture.' },
  '/refund-policy': { title: `Return & Refund Policy | ${SUFFIX}`, description: 'Return and refund policy of Mother Terasa College of Agriculture.' },
  '/cancellation-policy': { title: `Cancellation Policy | ${SUFFIX}`, description: 'Cancellation policy of Mother Terasa College of Agriculture.' },
}

export const albumSeo = (label) => ({
  title: `${label} – Photo Gallery | ${SUFFIX}`,
  description: `Photos of ${label} at Mother Terasa College of Agriculture, Pudukkottai.`,
})
