// Faculty grouped by department, in the order shown on the Figma "Our Team" page.
const f = (slug, name, role) => ({ name, role, image: `/images/faculty/${slug}.webp` })

export const FACULTY = [
  {
    department: 'Department of Crop Management',
    key: 'crop-management',
    members: [
      f('udhaya-nandhini', 'Dr. Udhaya Nandhini D, Ph.D.', 'Associate Professor (AGR) & HOD'),
      f('selvam', 'Dr. Selvam R, Ph.D.', 'Assistant Professor (SS&AC)'),
      f('sankar', 'Dr. Sankar T, Ph.D.', 'Assistant Professor (AGR)'),
      f('suganyaa', 'Dr. Suganyaa B', 'Assistant Professor (CRP)'),
      f('kathirvel', 'Er. Kathirvel S J, B.E.,', 'Assistant Professor (AGR)'),
      f('raguramakrishnan', 'Dr. M. Raguramakrishnan, Ph.D', 'Asst. Prof (Agronomy)'),
      f('madhupriyaa', 'Dr. D. Madhupriyaa, Ph.D', 'Asst. Prof (SS&AC)'),
    ],
  },
  {
    department: 'Department of Crop Improvement',
    key: 'crop-improvement',
    members: [
      f('ramya', 'Dr. Ramya B, Ph.D.', 'Associate Professor (PBG) & HOD'),
      f('kalaiyarasi', 'Dr. Kalaiyarasi G, Ph.D.', 'Assistant Professor (Seed Sci.Tech.)'),
      f('johnny-subakar', 'Dr. Johnny Subakar Ivin J, Ph.D.', 'Assistant Professor (Biotech)'),
      f('karthikeyan', 'Dr. Karthikeyan M, Ph.D.', 'Assistant Professor (PBG)'),
    ],
  },
  {
    department: 'Department of Crop Protection',
    key: 'crop-protection',
    members: [
      f('dhanapal', 'Dr. Dhanapal R, Ph.D.', 'Associate Professor (Ento)'),
      f('kanagaraj', 'Mr. Kanagaraj L, M.Sc.', 'Assistant Professor (Ento)'),
      f('sariga', 'Dr. Sariga R, Ph.D.', 'Assistant Professor (Pathology)'),
    ],
  },
  {
    department: 'Department of Horticulture',
    key: 'horticulture',
    members: [
      f('sivasakthi', 'Dr. Sivasakthi T, Ph.D.', 'Associate Professor (FSN) & HOD'),
      f('keerthana', 'Ms. Keerthana J, M.Sc.', 'Assistant Professor (Horti)'),
      f('kalaiselvan', 'Dr. Kalaiselvan S, Ph.D.', 'Assistant Professor (Horti)'),
      f('sharvesh', 'Dr. Sharvesh S, Ph.D.', 'Assistant Professor (Horti)'),
    ],
  },
  {
    department: 'Department of Social Science',
    key: 'social-sciences',
    members: [
      f('buvaneshwari', 'Dr. Buvaneshwari K, Ph.D.', 'Asst. Professor (Economics) & HOD'),
      f('kavitha', 'Ms. Kavitha R, M.Sc.', 'Assistant Professor (Agrl. Extension)'),
      f('sathiyaraja', 'Mr. Sathiyaraja B, MCA., M.Phil., M.Ed.', 'Assistant Professor (Comp. Sci.)'),
      f('jayapriya', 'Ms. Jayapriya S', 'Physical Education'),
      f('manobharathi', 'Dr. Manobharathi K, Ph.D.', 'Assistant Professor (Agrl. Extension)'),
      f('nirmal-kumar', 'Dr. Nirmal Kumar P, Ph.D.', 'Assistant Professor (Agrl. Eco)'),
    ],
  },
]
