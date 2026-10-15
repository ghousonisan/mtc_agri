// Institutional committees (Figma "Desktop - 267"). Photos are numbered in card order per committee.
const m = (committee, n, name, role, detail, badge) => ({
  name,
  role,
  detail,
  badge,
  image: `/images/committees/${committee}/${String(n).padStart(2, '0')}.webp`,
})

export const COMMITTEES = [
  {
    title: 'Anti Drug',
    members: [
      m('anti-drug', 1, 'Dr. P. P. Mahendran, Ph.D., FISSS', 'Principal', '+91 94423 62856', 'Chairperson'),
      m('anti-drug', 2, 'Dr. T. Sivasakthi, Ph.D.', 'Vice-Principal', '+91 97889 90008', 'Co-Coordinators'),
      m('anti-drug', 3, 'Mr. Kanagaraj L, M.Sc. (Agri)', 'NSS Coordinator', '+91 91598 25208', 'Member'),
      m('anti-drug', 4, 'Ms. R. Kavitha, M.Sc. (Agri)', 'NSS Coordinator', '+91 63817 42399', 'Member'),
      m('anti-drug', 5, 'Dr. Buvaneshwari K, Ph.D.', 'Deputy Warden, Girls Hostel', '+91 78455 26051', 'Member'),
      m('anti-drug', 3, 'Mr. Kanagaraj L, M.Sc. (Agri)', 'Deputy Warden, Boys Hostel', '+91 91598 25208', 'Member'),
      m('anti-drug', 6, 'Mr. Sattanathan', 'Inspector of Police, Illuppur', '+91 80722 44203', 'Member'),
      m('anti-drug', 7, 'Ms. Jayapriya, B.P.Ed.', 'Physical Education', '+91 93441 37728', 'Member'),
      m('anti-drug', 6, 'Sriram S', 'ID: 2025048063', '2025 batch', 'Student Representative'),
      m('anti-drug', 6, 'Dharani C', 'ID: 2024048016', '2024 batch', 'Student Representative'),
    ],
  },
  {
    title: 'Anti Ragging',
    members: [
      m('anti-ragging', 1, 'Dr. P. P. Mahendran, Ph.D., FISSS', 'Principal', '+91 94423 62856', 'Chairman'),
      m('anti-ragging', 2, 'Dr. T. Sivasakthi, Ph.D.', 'Vice-Principal', '+91 97889 90008', 'Co-Chairman'),
      m('anti-ragging', 3, 'Dr. D. Udhaya Nandhini, Ph.D., PDF', 'Academic Coordinator', '+91 94861 55964', 'Convenor'),
      m('anti-ragging', 4, 'Dr. Buvaneshwari K, Asst. Prof. (AEC)', 'Deputy Warden, Girls Hostel', '+91 78455 26051', 'Co-Convenor'),
      m('anti-ragging', 5, 'Mr. Kanagaraj L, Asst. Prof. (AEN)', 'Deputy Warden, Boys Hostel', '+91 91598 25208', 'Co-Convenor'),
      m('anti-ragging', 6, 'Dr. Manobharathi K, Asst. Prof. (AEX)', 'IV Year Coordinator (2023 batch)', '+91 60054 53746', 'Member'),
      m('anti-ragging', 7, 'Dr. Nirmal Kumar P, Asst. Prof. (AEC)', 'III Year Coordinator (2024 batch)', '+91 94875 85596', 'Member'),
      m('anti-ragging', 8, 'Dr. Sankar T, Asst. Prof. (AGR)', 'II Year Coordinator (2025 batch)', '+91 94429 97958', 'Member'),
      m('anti-ragging', 9, 'Dr. Dhanapal R, Assoc. Prof. (AEN)', 'I Year Coordinator (Agri) (2026 batch)', '+91 94818 66240', 'Member'),
      m('anti-ragging', 10, 'Dr. Kalaiselvan S, Asst. Prof. (HOR)', 'I Year Coordinator (Horti) (2026 batch)', '+91 98438 63691', 'Member'),
      m('anti-ragging', 11, 'Mr. Sattanathan', 'Inspector of Police, Illuppur', '+91 80722 44203', 'Member'),
      m('anti-ragging', 12, 'Ms. Jayapriya, B.P.Ed.', 'Physical Education', '+91 93441 37728', 'Member'),
    ],
  },
  {
    title: 'ICC',
    members: [
      m('icc', 1, 'Dr. T. Sivasakthi, Ph.D.', 'Vice-Principal', '+91 97889 90008', 'Co-Chairman'),
      m('icc', 2, 'Dr. D. Udhaya Nandhini, Ph.D., PDF', 'Associate Professor (AGR)', '+91 94861 55964', 'Member'),
      m('icc', 3, 'Dr. Sariga R, Ph.D.', 'Assistant Professor (PAT)', '+91 93844 35350', 'Member'),
      m('icc', 4, 'Ms. R. Kavitha, M.Sc. (Agri)', 'Assistant Professor (AEX)', '+91 63817 42399', 'Member'),
      m('icc', 5, 'Mr. S. Nakeeran', 'Assistant Professor & Advocate', '+91 98435 77349', 'Member'),
    ],
  },
  {
    title: 'Grievance Redressal',
    members: [
      m('grievance', 1, 'Prof. Dr. P. P. Mahendran', 'Principal', null, 'Chairman'),
      m('grievance', 2, 'Dr. Johny Subakar Ivin', 'Asst. Prof. (ABT)', null, 'Member'),
      m('grievance', 3, 'Dr. T. Sankar', 'Asst. Prof. (Agrometeorology)', null, 'Member'),
      m('grievance', 4, 'Dr. K. Manobharathi, Ph.D.', 'Asst. Prof. (Agrl. Extension)', null, 'Co-Coordinators'),
    ],
  },
]
