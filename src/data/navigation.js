// Primary navigation, mirrored from the Figma header and its dropdown frames.
export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'About MTCA', to: '/about' },
      { label: 'Our Team', to: '/our-team' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics/bsc-agriculture',
    children: [
      { label: 'B.Sc. Agriculture', to: '/academics/bsc-agriculture' },
      { label: 'B.Sc. Horticulture', to: '/academics/bsc-horticulture' },
      { label: 'Admission Procedure', to: '/academics/admission-procedure' },
      { label: 'Academic Calendar', to: '/academics/academic-calendar' },
      { label: 'Examination Cell', to: '/academics/examination-cell' },
      { label: 'Scholarships', to: '/academics/scholarships' },
      { label: 'Placement', to: '/academics/placement' },
      { label: 'E-Learning', to: '/academics/e-learning' },
    ],
  },
  {
    label: 'Department',
    to: '/departments/crop-management',
    children: [
      { label: 'Crop Management', to: '/departments/crop-management' },
      { label: 'Crop Improvement', to: '/departments/crop-improvement' },
      { label: 'Department of Horticulture', to: '/departments/horticulture' },
      { label: 'Crop Protection', to: '/departments/crop-protection' },
      { label: 'Social Sciences', to: '/departments/social-sciences' },
    ],
  },
  {
    label: 'Life@MTCA',
    to: '/life/facilities',
    children: [
      { label: 'Facilities', to: '/life/facilities' },
      { label: 'Farm', to: '/life/farm' },
      { label: 'News & Events', to: '/life/news-events' },
      { label: 'Gallery', to: '/life/gallery' },
      { label: 'Tour', to: '/life/tours' },
    ],
  },
  {
    label: 'Accreditations',
    to: '/accreditations/committees',
    children: [
      { label: 'Committees', to: '/accreditations/committees' },
      { label: 'IQAC', to: '/accreditations/iqac' },
    ],
  },
  { label: 'Contact Us', to: '/contact' },
]

export const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Admissions', to: '/academics/admission-procedure' },
  { label: 'Academics', to: '/academics/bsc-agriculture' },
]

export const FOOTER_LINKS_SECONDARY = [
  { label: 'Facilities', to: '/life/facilities' },
  { label: 'Campus Life', to: '/life/news-events' },
  { label: 'Gallery', to: '/life/gallery' },
  { label: 'Contact Us', to: '/contact' },
]

export const LEGAL_LINKS = [
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Return & Refund Policy', to: '/refund-policy' },
  { label: 'Cancellation Policy', to: '/cancellation-policy' },
]

export const SOCIAL_LINKS = [
  { label: 'Instagram', icon: '/icons/instagram.svg', href: '#' },
  { label: 'Facebook', icon: '/icons/facebook.svg', href: '#' },
  { label: 'LinkedIn', icon: '/icons/linkedin.svg', href: '#' },
  { label: 'WhatsApp', icon: '/icons/whatsapp.svg', href: '#' },
  { label: 'YouTube', icon: '/icons/youtube.svg', href: '#' },
]
