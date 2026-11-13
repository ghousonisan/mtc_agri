// Content for the five department pages (Figma "Desktop - 265" … "Desktop - 271").
// Text is reproduced as written in the design.
const img = (dept, slug) => `/images/departments/${dept}/${slug}.webp`

export const DEPARTMENTS = {
  'crop-management': {
    title: 'Crop',
    highlight: 'Management',
    subtitle: 'Advancing agricultural productivity through sustainable crop production and soil management techniques.',
    hero: img('crop-management', 'hero'),
    heroMobile: '/images/mobile/crop-management-hero.webp',
    overviewTitle: 'Pioneering Excellence in Crop Management',
    overview:
      'The Department of Crop Management focuses on optimizing crop yields while preserving environmental integrity. We train students in modern agronomic practices, soil science, and sustainable farming systems.',
    areas: [
      {
        title: 'Agronomy',
        image: img('crop-management', 'agronomy'),
        text: ['The laboratory is equipped with modern instruments and equipment to support practical training and research in crop production and soil management. The Agronomy Field Classroom at MTCA provides a unique outdoor learning environment where students gain hands-on experience in crop cultivation, soil preparation, irrigation, and sustainable farming practices. As a living laboratory, it enables students to observe crop growth, conduct field experiments, and develop essential practical skills required for successful careers in agriculture.'],
      },
      {
        title: 'Soil Science',
        image: img('crop-management', 'soil-science'),
        text: ['The Department of Soil Science and Agricultural Chemistry offers well-equipped laboratories with advanced analytical instruments for soil, plant, water, and manure analysis. Through practical training, modern facilities, and hands-on laboratory sessions, students develop a strong understanding of soil fertility, nutrient management, and analytical techniques. The spacious and well-maintained laboratories provide an ideal environment for experiential learning, research, and technical skill development in agricultural sciences.'],
      },
      {
        title: 'Environmental Science',
        image: img('crop-management', 'environmental-science'),
        text: ['The Environmental Science Laboratory is equipped with modern instruments for analyzing soil, compost, water, and wastewater quality. Facilities include pH and EC meters, spectrophotometer, flame photometer, autoclave, hot air oven, laminar airflow chamber, microscope, and BOD incubator, enabling students to study physicochemical and biological parameters accurately. Through practical sessions, hands-on training, and environmental analysis, students gain valuable skills in pollution management, resource conservation, and sustainable agricultural practices while strengthening their research and entrepreneurial capabilities.'],
      },
      {
        title: 'Microbiology',
        image: img('crop-management', 'microbiology'),
        text: [
          'The Department of Microbiology is mandated to undertake teaching and extension activities related to soil, plant, and environmental microbiology with emphasis on beneficial microorganisms for sustainable agricultural production.',
          'The department aims to generate skilled human resources and scientific knowledge to support Eco-friendly and climate-resilient agriculture. The department is actively engaged in teaching, research, and extension activities and the laboratory facilities are regularly utilized for academic and research purposes.',
        ],
      },
      {
        title: 'Crop Physiology',
        image: img('crop-management', 'crop-physiology'),
        imagePosition: '30% 40%',
        text: [
          'The Department of Crop Physiology is mandated to undertake teaching and extension activities related to physiological processes governing plant growth, development, and productivity.',
          'The department aims to generate scientific knowledge and skilled human resources for enhancing crop performance and sustainability under diverse agro-climatic and stress conditions.',
        ],
      },
      {
        title: 'Agriculture Engineering',
        image: img('crop-management', 'agri-engineering'),
        text: [
          'The Department of AgricultureEngineering plays a vital role in integrating engineering principles with agricultural sciences to achieve sustainable, climate-resilient, and technology-driven farming systems. The department focuses on developing skilled graduates capable of addressing modern agricultural challenges through innovation, mechanization, resource conservation, and eco-friendly technologies.',
          'The curriculum is designed to blend theoretical knowledge, practical exposure, and field-based learning, enabling students to meet the demands of precision agriculture, smart farming, and sustainable rural development.',
        ],
      },
      {
        title: 'Animal Husbandry',
        image: img('crop-management', 'animal-husbandry'),
        text: ['The Animal Husbandry Unit at Mother Teresa College of Agriculture provides practical training, research, and extension activities in scientific livestock management. Students gain hands-on experience in animal breeding, feeding, housing, healthcare, and farm management while learning sustainable practices for cattle, goats, sheep, and poultry. The unit also promotes integrated farming systems by combining livestock rearing with crop production, nutrient recycling, and rural income generation. Through practical demonstrations and field-based learning, it equips students with the skills and knowledge required for sustainable livestock farming and improved rural livelihoods.'],
      },
    ],
  },
  'crop-improvement': {
    title: 'Crop',
    highlight: 'Improvement',
    subtitle: 'Developing superior crop varieties through classical breeding and modern biotechnology.',
    hero: img('crop-improvement', 'hero'),
    heroMobile: '/images/mobile/crop-improvement-hero.webp',
    overviewTitle: 'Pioneering Excellence in Crop Improvement',
    overview:
      'The Department of Crop Improvement integrates genetics, plant breeding, and biotechnology to develop high-yielding, disease-resistant, and climate-resilient crop varieties.',
    areas: [
      {
        title: 'Plant Breeding and Genetics',
        image: img('crop-improvement', 'plant-breeding'),
        text: ['The Genetics and Plant Breeding Practical Lab bridges the gap between theoretical knowledge and practical application, helping undergraduate students understand the basic principles of heredity, variation, and crop improvement through hands-on learning. Students learn how traits are inherited from one generation to another, how to make controlled crosses between plants, and how to select superior genotypes for future breeding. Through various experiments, they study Mendelian ratios, chromosome behavior, germplasm evaluation, and hybridization techniques. They also gain valuable experience in experimental design, data collection, and statistical analysis to interpret genetic variability, heritability, and genetic advance. The lab encourages scientific thinking, keen observation, and analytical skills, preparing students to work effectively in areas such as crop improvement, seed production, and genetic research.'],
      },
      {
        title: 'Seed Technology',
        image: img('crop-improvement', 'seed-technology'),
        text: ['The Department of Seed Science and Technology is one of the key departments in the college, dedicated to imparting scientific knowledge and practical training in seed production, processing, and quality assurance. The department plays a vital role in supporting the seed sector by developing skilled graduates capable of ensuring the supply of high-quality seeds to the farming community. With well-established laboratory facilities and experienced faculty, the department provides comprehensive instruction on the principles of seed biology, seed health, seed certification, and modern seed enhancement techniques. The academic and practical components are designed to meet the standards prescribed by the Indian Minimum Seed Certification Standards (IMSCS) and International Seed Testing Association (ISTA) guidelines.'],
      },
      {
        title: 'Bio Technology',
        image: img('crop-improvement', 'biotechnology'),
        text: ["The Agricultural Biotechnology course at Mother Terasa College of Agriculture focuses on applying biotechnological techniques to improve crop productivity, enhance plant resistance to diseases and pests, and develop sustainable agricultural practices. This exciting and rapidly developing subject has diverse applications in agriculture, conservation, and environmental biology. You'll explore plants from molecular, cellular, and physiological perspectives, gaining insights into molecular characterization of plant development and reproduction, genetic and genomic studies on plant-environment interactions, and the abundance and diversity of plant species and their evolution using molecular and genetic tools."],
      },
    ],
  },
  horticulture: {
    title: 'Department of',
    highlight: 'Horticulture',
    subtitle: 'Cultivating excellence in fruit, vegetable, flower, and landscape gardening.',
    hero: img('horticulture', 'hero'),
    overviewTitle: 'Pioneering Excellence in Department of Horticulture',
    overview:
      'The Department of Horticulture focuses on the science and art of growing fruits, vegetables, flowers, and ornamental plants. We emphasize protected cultivation and post-harvest technology.',
    areas: [
      {
        title: 'Horticulture',
        image: img('horticulture', 'horticulture'),
        text: ['The department offers regular and optional courses, as well as project work to students. Our campus has its own protective structures, such as glass houses, shade nets, poly houses, and mist chambers. Vegetable crops such as cauliflower, tomatoes, cucumbers, and cabbage were grown in poly houses. Ornamental plants are raised and maintained in shade net. Various kinds of medicinal plants have been maintained in the medical yard for study purposes. There are several varieties of mango, sapota, acid lime, guava, coconut, aonla, ber, cashew nut, jamun, custard apple, and water apple grown in the orchard. Additionally, we maintain a small orchard with mango and sapota trees in front of our campus.'],
      },
      {
        title: 'Food Science',
        image: img('horticulture', 'food-science'),
        text: ['The Department of Food Science and Technology is dedicated to providing quality education and practical training in food processing, food safety, nutrition and product development supported by modern laboratories. The department conducts workshops and guest lectures to enhance competencies in emerging areas of food science, food safety and processing technologies. Students engage in research projects, innovation activities and technical events that enhance their skills and industry readiness. Through outreach programs, awareness campaigns, the department promotes food safety, entrepreneurship, and community development.'],
      },
    ],
  },
  'crop-protection': {
    title: 'Crop',
    highlight: 'Protection',
    subtitle: 'Safeguarding agricultural yields through integrated pest and disease management.',
    hero: img('crop-protection', 'hero'),
    overviewTitle: 'Pioneering Excellence in Crop Protection',
    overview:
      'The Department of Crop Protection deals with the management of insect pests, plant diseases, and nematodes. We emphasize eco-friendly and sustainable protection strategies.',
    areas: [
      {
        title: 'Entomology',
        image: img('crop-protection', 'entomology'),
        // NOTE: the design reuses the Horticulture paragraph here; replace with the Entomology description.
        text: ['The department offers regular and optional courses, as well as project work to students. Our campus has its own protective structures, such as glass houses, shade nets, poly houses, and mist chambers. Vegetable crops such as cauliflower, tomatoes, cucumbers, and cabbage were grown in poly houses. Ornamental plants are raised and maintained in shade net. Various kinds of medicinal plants have been maintained in the medical yard for study purposes. There are several varieties of mango, sapota, acid lime, guava, coconut, aonla, ber, cashew nut, jamun, custard apple, and water apple grown in the orchard. Additionally, we maintain a small orchard with mango and sapota trees in front of our campus.'],
      },
      {
        title: 'Pathology',
        image: img('crop-protection', 'pathology'),
        text: ['The Department of Crop Protection, with a focus on Plant Pathology, is an important part of agricultural research and instruction. Plant pathology is the study of the causes of plant illness, the mechanisms by which diseases spread in individual plants and populations, and the strategies and means for managing or treating plant diseases. Through research, education, and outreach programs, the department aims to develop and disseminate innovative and environmentally friendly plant disease management practices. Plant pathology provides concise overview of basic concepts and principles in the biology of plant pathogens including morphology, detection, reproduction, spread and their management.'],
      },
      {
        title: 'Nematology',
        image: img('crop-protection', 'nematology'),
        text: ['The Department of Nematology focuses on the study of nematode morphology, taxonomy, biology and life cycles, with special emphasis on plant-parasitic nematodes. The Department of Nematology focuses on the study of nematode morphology, taxonomy, biology and life cycles, with special emphasis on plant-parasitic nematodes.'],
      },
    ],
  },
  'social-sciences': {
    title: 'Social',
    highlight: 'Sciences',
    subtitle: 'Bridging the gap between agricultural technology and farming communities.',
    hero: img('social-sciences', 'hero'),
    heroMobile: '/images/mobile/social-sciences-hero.webp',
    overviewTitle: 'Pioneering Excellence in Social Sciences',
    overview:
      'The Department of Social Sciences encompasses Agricultural Economics and Agricultural Extension. We focus on technology transfer, rural development, and farm business management.',
    areas: [
      {
        title: 'Agricultural Extension',
        image: img('social-sciences', 'extension'),
        text: ['The Department of Agricultural Extension at Mother Teresa College of Agriculture serves as a dynamic platform for strengthening the linkage between agricultural education, research, and farming communities. The department is committed to developing competent agricultural professionals who can effectively address the challenges of rural development, technology dissemination, and sustainable agriculture. To nurture socially responsible agricultural graduates equipped with communication skills, leadership qualities, and extension competencies for empowering farming communities and promoting inclusive rural development.'],
      },
      {
        title: 'Agricultural Economics',
        image: img('social-sciences', 'economics'),
        text: ['The Department of Agricultural Economics focuses on training students in the economic analysis of farming, agribusiness, and rural development. The department blends theory with practical learning through field surveys, data analysis, economic modeling, and industry exposure. To be a centre of excellence in teaching, research, and extension, supporting data-driven and sustainable agricultural development. Develop skilled graduates with strong analytical and managerial abilities Conduct research on real-world issues in agriculture and rural development Support policy development through collaboration with government and industry Improve farmer livelihoods through training and outreach.'],
      },
      {
        title: 'Computer Science',
        image: img('social-sciences', 'computer-science'),
        text: ['The Computer Science Department aims to develop future-ready professionals by combining technical expertise with value-based education and character development. Students gain knowledge in hardware, software, operating systems, networking, programming, HTML, MS Office, cloud computing, IoT, e-Agriculture, ICT, decision support systems, and expert systems. Through the Agriculture Informatics course, they also learn modern digital tools such as Infocrop, Mobile App Inventor, computer-controlled devices, and crop calendar applications, preparing them to address emerging challenges in agriculture and technology.'],
      },
      {
        title: 'Physical Education',
        image: img('social-sciences', 'physical-education'),
        text: ['This course is designed to promote overall health, fitness, and well-being through physical education, basic first aid training, and yoga practices. It equips students with the knowledge, skills, and attitudes needed for maintaining a healthy lifestyle and assisting others in emergency situations.'],
      },
    ],
  },
}
