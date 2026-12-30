// Life@MTCA photo albums (Figma "Desktop - 251" index and "Desktop - 252"…"274" album pages).
// Photos live in /images/gallery/<album>/<section?>/NN.webp, numbered from 01.
const photos = (dir, count) =>
  Array.from({ length: count }, (_, i) => `/images/gallery/${dir}/${String(i + 1).padStart(2, '0')}.webp`)

// `years` are the years an album's photos come from; they drive the year filter on the gallery index.
// `heroPosition` (CSS object-position) nudges which part of the banner photo shows, e.g. 'center 75%'.
// `photoPosition` does the same for the photo thumbnails inside the album page, e.g. 'center 40%'.
const album = (slug, label, sections, years = [], heroPosition, photoPosition) => ({
  slug,
  label,
  cover: `/images/gallery/covers/${slug}.webp`,
  sections,
  years,
  heroPosition,
  photoPosition,
  count: sections.reduce((n, s) => n + s.photos.length, 0),
})

// Year buttons shown above the albums, after "All". Add a year here to give it a button.
export const GALLERY_YEARS = ['2026', '2025', '2024']

const section = (title, highlight, dir, count) => ({ title, highlight, photos: photos(dir, count) })

export const ALBUMS = [
  album('stakeholders-meet', 'State Level Stakeholders Meeting', [section('State Level Stakeholders Meeting', 'on Natural Farming', 'stakeholders-meet', 10)], ['2026'], 'center 75%', 'center 40%'),
  album('freshers', 'Freshers', [section('Fresher’s Day', '2026', 'freshers', 15)], ['2026']),
  album('pongal', 'Pongal Celebration', [section('Pongal Celebration', '2026', 'pongal', 12)], ['2026']),
  album('christmas', 'Christmas Celebration', [section('Christmas Celebration', '2026', 'christmas', 9)], ['2026']),
  album('kisan-diwas', 'Kisan Diwas - National Farmers Day', [section('Kisan Diwas – National', 'Farmers Day', 'kisan-diwas', 9)]),
  album('career-guidance', 'Career Guidance Workshop', [section('Career Guidance', 'Workshop', 'career-guidance', 7)]),
  album('world-soil-day', 'World Soil Day - 2025', [section('World Soil Day', '2025 Celebration', 'world-soil-day', 9)], ['2025']),
  album('constitution-day', 'Constitution Day', [section('Constitution Day', 'Celebration', 'constitution-day', 10)]),
  album('nss', 'NSS', [
    section('NSS', '2024', 'nss/2024', 15),
    section('NSS', '2023', 'nss/2023', 14),
    section('NSS', '2022', 'nss/2022', 14),
  ], ['2024', '2023', '2022']),
  album('sports', 'Sports', [section('Sports', '', 'sports', 8)]),
  album('yoga', 'Yoga', [section('Yoga', '', 'yoga', 7)]),
  album('all-india-tour', 'All India Tour', [
    section('All India Tour 2025 -', 'batch 2021', 'all-india-tour/2025', 13),
    section('All India Tour 2024 -', 'batch 2020', 'all-india-tour/2024', 15),
    section('All India Tour 2023 -', 'batch 2019', 'all-india-tour/2023', 14),
  ], ['2025', '2024', '2023']),
  album('short-tour', 'Short Tour', [
    section('Short Tour', '2024', 'short-tour/2024', 13),
    section('Short Tour', '2023', 'short-tour/2023', 8),
    section('Short Tour', '2020, 21, 22', 'short-tour/2020-22', 8),
  ], ['2024', '2023', '2022', '2021', '2020']),
  album('exposure-visit', 'Exposure Visit', [
    section('EV - Agricultural Engineering College &', 'Research Institute, Kumulur', 'exposure-visit/kumulur', 6),
    section('KAU Exposure Visit -', 'Batch 2021', 'exposure-visit/kau', 6),
    section('visit at Seed testing Lab, Thirukokaranam & Microbiology-AC&RI, Kuumiyanmalai, Pudukkottai -', 'batch 2020', 'exposure-visit/seed-testing-lab', 10),
    section('Honey Bee Training -', 'Batch 2019', 'exposure-visit/honey-bee', 6),
    section('Seed Science Visit -', 'Kudumiyan Malai', 'exposure-visit/seed-science', 12),
    section('PGREC & ICAR -', 'Coimbatore', 'exposure-visit/pgrec-icar', 5),
  ]),
  album('rawe', 'RAWE', [
    section('RAWE -', 'Manikandam', 'rawe/manikandam', 3),
    section('RAWE -', 'Manaparai', 'rawe/manaparai', 12),
    section('RAWE -', 'Viralimalai', 'rawe/viralimalai', 5),
    section('RAWE -', 'Singam Punari', 'rawe/singam-punari', 4),
  ]),
]

export const albumPath = (slug) => `/life/gallery/${slug}`

export const LIFE_HERO = {
  textWidth: 730,
  image: '/images/gallery/hero.webp',
  title: 'Life at Mother Terasa\nCollege of',
  highlight: 'Agriculture',
  subtitle:
    'Explore memorable moments from academics, events, celebrations, sports, and student activities that shape our vibrant school community.',
}
