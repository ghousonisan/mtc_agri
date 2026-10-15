// Content for the two degree programme pages (Figma "Desktop - 246" and "Desktop - 247").
const METHODOLOGY = [
  { icon: '/icons/method-classroom.svg', title: 'Classroom Learning', text: 'Strong theoretical foundation through interactive learning.' },
  { icon: '/icons/method-lab.svg', title: 'Laboratory Training', text: 'Hands-on practical learning through modern laboratory facilities.' },
  { icon: '/icons/method-research.svg', title: 'Research Activities', text: 'Promoting innovation through scientific research and experimentation.' },
  { icon: '/icons/method-field.svg', title: 'Field Practicals', text: 'Real-world learning through hands-on field experience.' },
  { icon: '/icons/method-visits.svg', title: 'Industrial Visits', text: 'Industry exposure through educational and field visits.' },
  { icon: '/icons/method-internship.svg', title: 'Internships', text: 'Practical industry experience to enhance career readiness.' },
]

const HIGHLIGHTS = [
  '4 Years Duration',
  'Internship & Teaching Practice',
  'Industry-Relevant Curriculum',
  'Experienced Faculty Mentorship',
]

const OVERVIEW =
  'A comprehensive program covering crop production, soil science, plant protection, agricultural economics, and sustainable farming.'

const QUALIFICATION = '10+2 Science (Physics, Chemistry, Biology/Mathematics/Agriculture)'

const domains = (horticultureLast, extra = []) => [
  {
    title: 'Crop Management',
    items: ['Agronomy', 'Agro-meteorology', 'Agricultural Engineering', 'Soil science & agricultural chemistry', 'Environmental sciences', 'Animal husbandry & Poultry'],
  },
  { title: 'Crop Improvement', items: ['Plant breeding & Genetics', 'Seed science and technology', 'Plant Biotechnology'] },
  { title: 'Crop Protection', items: ['Agricultural microbiology', 'Plant Pathology', 'Agricultural Entomology', 'Agricultural nematology'] },
  {
    title: 'Horticulture',
    items: ['Fruit Science', 'Vegetable Science', 'Spices, Plantation, Medicinal and Aromatic crops', 'Floriculture and Landscaping', horticultureLast],
  },
  { title: 'Social Science', items: ['Agricultural Economics', 'Extension Education', 'Computer Science'] },
  ...extra,
]

export const PROGRAMS = {
  agriculture: {
    title: 'B.Sc. (Hons.)',
    highlight: 'Agriculture',
    subtitle: 'Comprehensive undergraduate programs designed to build strong foundations in agricultural sciences.',
    hero: '/images/programs/agri-hero.webp',
    overviewImage: '/images/programs/agri-overview.webp',
    imageFirst: false,
    accent: 'green',
    syllabus: '/syllabus/bsc-agriculture.pdf',
    overview: OVERVIEW,
    highlights: HIGHLIGHTS,
    qualification: QUALIFICATION,
    methodology: METHODOLOGY,
    careers: [
      { image: '/images/programs/career-agri-officer.webp', title: 'Agricultural Officer', text: 'Work with government and agricultural organizations to support farmers, implement agricultural policies, promote modern farming practices, and contribute to sustainable agricultural development.' },
      { image: '/images/programs/career-agronomist.webp', title: 'Agronomist', text: 'Specialize in crop production and soil management, helping improve agricultural productivity through scientific farming practices, sustainable resource utilization, and innovative cultivation techniques.' },
      { image: '/images/programs/career-farm-manager.webp', title: 'Farm Manager', text: 'Oversee agricultural operations, manage crops, resources, and farm personnel, ensuring efficient production, sustainable practices, and maximum farm productivity.' },
      { image: '/images/programs/career-agribusiness.webp', title: 'Agribusiness Executive', text: 'Manage business operations within the agricultural sector, including marketing, supply chain management, sales, and agribusiness development to connect farm production with market opportunities.' },
    ],
    domains: domains('Food Science and Technology'),
  },
  horticulture: {
    title: 'B.Sc. (Hons.)',
    highlight: 'Horticulture',
    subtitle: 'A specialised programme focusing on fruits, vegetables, floriculture, nursery management, and protected cultivation.',
    hero: '/images/programs/horti-hero.webp',
    overviewImage: '/images/programs/horti-overview.webp',
    imageFirst: true,
    accent: 'yellow',
    syllabus: '/syllabus/bsc-horticulture.pdf',
    overview: OVERVIEW,
    highlights: HIGHLIGHTS,
    qualification: QUALIFICATION,
    methodology: METHODOLOGY,
    careers: [
      { image: '/images/programs/career-horti-officer.webp', title: 'Horticulture Officer', text: 'Promote horticultural development through crop management, cultivation practices, and sustainable production techniques.' },
      { image: '/images/programs/career-landscape.webp', title: 'Landscape Designer', text: 'Design and develop attractive outdoor spaces using plants, gardens, and sustainable landscape solutions.' },
      { image: '/images/programs/career-nursery.webp', title: 'Nursery Manager', text: 'Oversee plant propagation, cultivation, and nursery operations to ensure healthy plant production and growth.' },
      { image: '/images/programs/career-floriculturist.webp', title: 'Floriculturist', text: 'Specialize in the cultivation, production, and management of flowering and ornamental plants for commercial and decorative purposes.' },
    ],
    domains: domains('Post-harvest lab', [
      { title: 'Other curriculum', items: ['Physical education', 'Yoga', 'NSS'] },
    ]),
  },
}
