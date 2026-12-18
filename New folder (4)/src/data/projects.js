import aerisThumb from '../assets/thumbnails/aeris-drive.jpg'
import khimsarThumb from '../assets/thumbnails/khimsar.jpg'
import yonoThumb from '../assets/thumbnails/yono-sbi.jpg'
import darziThumb from '../assets/thumbnails/darzi.jpg'

/**
 * Case studies shown in the "Selected work" section.
 *
 *  - `pdf`       Dropbox link to the case-study PDF (opened in the scrolling viewer modal).
 *  - `thumbnail` Cover image from src/assets/thumbnails/ (16:9 works best).
 */
export const PROJECTS = [
  {
    id: 'aeris-drive',
    index: '01',
    title: 'AERIS Drive — Making ADAS Easy to Understand',
    description:
      'A UX case study focused on redesigning an in-car ADAS interface to make driver-assistance warnings clearer, easier to understand, and less distracting. The project explores user research, competitor analysis, information architecture, user flows, visual design, prototyping, and usability testing to create a simpler and more confident driving experience.',
    tags: ['Research', 'Wireframes'],
    pdf: 'https://dl.dropboxusercontent.com/scl/fi/sowawoiupmij3zmd5szpe/adas.pdf?rlkey=wh92rc2aht4eu56295643m14p&st=afc1pew4&dl=0',
    thumbnail: aerisThumb,
  },
  {
    id: 'khimsar',
    index: '02',
    title: 'Khimsar — Designing a Royal Digital Experience',
    description:
      'A UI/UX redesign focused on creating a premium digital experience for Khimsar Group of Hotels. The website brings together the heritage of Khimsar Fort, luxury stay options, The Dune Darbar, activities, offers, and booking information into a more immersive and easy-to-navigate experience.',
    tags: ['Prototyping', 'Usability testing'],
    pdf: 'https://dl.dropboxusercontent.com/scl/fi/5mac093c9m3difdyhe73u/hotel.pdf?rlkey=755odc8ihycgpmxmefhaivjbe&st=yhqzae76&dl=0',
    thumbnail: khimsarThumb,
  },
  {
    id: 'yono-sbi',
    index: '03',
    title: 'YONO SBI — Reimagining Digital Banking',
    description:
      'A UI/UX redesign focused on creating a simpler, cleaner, and more user-friendly banking experience for YONO SBI. The project explores the existing app experience and rethinks the interface, navigation, and visual hierarchy to make everyday banking, payments, shopping, and financial services easier to access.',
    tags: ['Interaction design'],
    pdf: 'https://dl.dropboxusercontent.com/scl/fi/5kmxzt1k1qmgu27a6uwgw/yono.pdf?rlkey=sva97trnmkf5t5id8sghg5pjd&st=bz0ojf5z&dl=0',
    thumbnail: yonoThumb,
  },
  {
    id: 'darzi',
    index: '04',
    title: 'Darzi — Simplifying Local Tailoring Services',
    description:
      'A service design project exploring the challenges of a local tailor and designing simple, practical solutions to improve order management and customer experience.',
    tags: ['Interaction design'],
    pdf: 'https://dl.dropboxusercontent.com/scl/fi/puj4r2qrmoxl63wypryx7/darzi-1.pdf?rlkey=erfmye9kb0sa591w7exogxyas&st=h6ggl9bq&dl=0',
    thumbnail: darziThumb,
  },
]
