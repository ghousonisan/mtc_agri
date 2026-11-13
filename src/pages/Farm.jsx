import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import FeatureList from '../components/FeatureList'
import p from './styles/page.module.css'
import styles from './styles/department.module.css'

const img = (slug) => `/images/farm/${slug}.webp`

const UNITS = [
  {
    title: 'Crop Cafeteria',
    image: img('crop-cafeteria'),
    text: ['The Department of Genetics and Plant Breeding maintains a 7-acre instructional farm used for crop cafeteria, experiential learning, student projects, and seed multiplication. The Crop Cafeteria showcases a wide range of crop species and varieties, providing students with hands-on experience in crop identification, morphology, growth stages, and management practices. It serves as a living classroom supporting practical learning, research, varietal evaluation, and seed production. The facility is actively utilized by the Departments of Genetics & Plant Breeding, Agronomy, Seed Science & Technology, Plant Pathology, Entomology, and Horticulture for teaching, research, and field demonstrations.'],
  },
  {
    title: 'Seed Production Unit',
    image: img('seed-production'),
    text: ['The Seed Production Unit of the Department of Seed Science and Technology provides practical training in scientific seed production, processing, testing, storage, and quality assurance. Equipped with modern seed processing and testing facilities, the unit enables students to gain hands-on experience in maintaining genetic purity, seed certification, and quality standards. It also supports research, farmer training, and seed multiplication programmes while promoting entrepreneurship, innovation, and sustainable agricultural development.'],
  },
  {
    title: 'Mini Orchard',
    image: img('mini-orchard'),
    text: ['In the mini orchard, two major fruit crops were cultivated with different varieties. Four varieties of mango were grown, namely Himampasand, Sendhura, Bangapalli, and Bangalora. In sapota, two varieties were cultivated, namely Cricket Ball and PKM-1.'],
  },
  {
    title: 'Vermi Composting Unit',
    image: img('vermicompost'),
    text: ['The Vermicomposting Unit converts agricultural and animal wastes into nutrient-rich organic manure, promoting sustainable farming and improving soil health. Students gain practical experience in compost preparation, earthworm-based decomposition, and organic waste management using scientifically managed vermicomposting techniques. The finished compost is rich in essential nutrients and beneficial plant growth substances, supporting organic crop production, environmental sustainability, and rural entrepreneurship.'],
  },
  {
    title: 'Azolla Production Unit',
    image: img('azolla'),
    text: ['The Department of Agricultural Microbiology has established an Azolla cultivation unit to promote sustainable farming and biofertilizer production. As a natural nitrogen-fixing fern, Azolla improves soil fertility and supports organic agriculture while reducing dependence on chemical fertilizers. The unit provides hands-on training for students and demonstrates the use of Azolla as a biofertilizer, livestock feed supplement, and eco-friendly agricultural input, encouraging sustainable and climate-resilient farming practices.'],
  },
  {
    title: 'Food Processing Unit',
    image: img('food-processing'),
    text: ['The Food Processing Unit serves as a state-of-the-art facility dedicated to training, research and product development in the field of food technology. The unit equipped with modern machinery for processing cereals, fruits and vegetables, dairy, bakery and value-added products, the unit provides students with hands-on exposure to industrial scale operations. It functions as a bridge between classroom learning and real world food manufacturing practices, enabling students to understand processing techniques, quality control measures, hygiene standards and packaging requirements. It encourages innovation and entrepreneurship by allowing students to develop and test new food products, conduct shelf life studies and explore market-ready formulations. The unit also supports academic activities by facilitating practical sessions, demonstrations and pilot scale production trials of processing fruit jam, jelly, squash, RTS (Ready-to-serve), candied fruits, pickles, fruit bar, sauce, ketchup etc.'],
  },
  {
    title: 'Integrated Farming System (IFS)',
    image: img('ifs'),
    text: ['The college farm hosts a Wetland-Based Integrated Farming System (IFS) model unit on 0.5 acres, showcasing sustainable and resource-efficient farming practices. A unique feature of this model is a 4 ft x 4 ft poultry shed built directly above a fish pond, allowing for seamless integration of poultry and fish farming. The shed accommodates 20poultry birds, and their droppings are used as a natural supplement to feed the fish fingerlings. This efficient system not only reduces input costs but also enhances nutrient cycling, offering students valuable insight into sustainable farming models suitable for small and marginal farmers.'],
  },
  {
    title: 'Dairy and Poultry Unit',
    image: img('dairy-poultry'),
    text: ['The Dairy and Poultry Unit of Mother Teresa College of Agriculture serves as an essential practical learning and training facility that supports education, research, and extension activities related to livestock rearing and management. The unit is dedicated to the scientific and sustainable rearing of livestock such as cattle, goats, sheep, and poultry, with emphasis on improving productivity, health, and welfare of animals.'],
  },
  {
    title: 'Nursery Unit',
    image: img('nursery'),
    text: [
      <><strong>Polyhouse: </strong>A polyhouse is a protected cultivation structure in which plants are grown under a transparent or semi-transparent plastic (polythene) cover to regulate temperature, humidity, light, and moisture. It helps in producing high-quality crops throughout the year. In the MTCA polyhouse, crops such as tomato, cucumber, cabbage, and cauliflower were cultivated.</>,
      <><strong>Shade Net: </strong>A shade net nursery is a type of plant nursery where crops are grown under a shade net (mesh fabric) that controls sunlight, temperature, and humidity. It is commonly used for raising healthy seedlings, ornamental plants, vegetables, fruits, and forest plants.</>,
    ],
  },
  {
    title: 'Mushroom Unit',
    image: img('mushroom'),
    text: ['The Department of Plant Pathology promotes mushroom cultivation as a sustainable agricultural practice and an effective method of recycling agro-waste. Rich in proteins, vitamins, minerals, and essential nutrients, mushrooms contribute to healthy nutrition and offer promising entrepreneurial opportunities. Through the Commercial Mushroom Cultivation course, students gain hands-on experience in oyster mushroom production, while regular training programmes help farmers and local communities adopt scientific mushroom cultivation techniques for sustainable income generation.'],
  },
  {
    title: 'Apiary Unit',
    image: img('apiary'),
    text: ['The Apiculture Unit provides hands-on training in scientific beekeeping for students and farmers while supporting teaching, research, and extension activities. Equipped with bee colonies, standard hives, and honey extraction facilities, the unit promotes pollination, sustainable farming, and entrepreneurship. Through practical demonstrations and training programmes, students gain essential beekeeping skills while contributing to improved crop productivity and eco-friendly agricultural practices.'],
  },
]

export default function Farm() {
  return (
    <div className={p.page}>
      <PageHero mobileImage="/images/mobile/farm-hero.webp" textWidth={790}
        image="/images/farm/hero.webp"
        title="College"
        highlight="Farm"
        subtitle="Our instructional farm serves as a living laboratory where students gain hands-on experience in crop cultivation, sustainable farming practices, field research, and modern agricultural technologies through experiential learning."
      />

      <div className={`container ${styles.content}`}>
        <FeatureList items={UNITS} alternate={false} />
      </div>

      <CtaBanner />
    </div>
  )
}
