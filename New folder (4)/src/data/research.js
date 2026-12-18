import joiremThumb from '../assets/thumbnails/joirem-paper.jpg'

/**
 * Research papers shown in the "Research" section.
 *
 * To add / replace a paper:
 *   1. Drop its cover image in src/assets/thumbnails/ and import it above.
 *   2. Paste the Dropbox (or any direct) PDF link into `pdf`.
 *   3. Fill in the text fields. Empty `year` / `abstract` are simply hidden.
 *
 * While `pdf` is empty the card shows "Coming soon"; while `thumbnail` is null
 * it shows a placeholder tile.
 */
export const RESEARCH_PAPERS = [
  {
    id: 'joirem-community-support',
    index: '01',
    title:
      'Designing a Trustworthy, Low-Friction Platform for On-Demand Community Support Services',
    authors: 'Harsh Yadav',
    venue: 'Journal Publication of International Research for Engineering and Management (JOIREM)',
    year: '', // add the publication year when ready
    abstract: '', // add a short abstract when ready
    tags: ['Published paper', 'ISSN (O) 3107-6696'],
    pdf: 'https://dl.dropboxusercontent.com/scl/fi/fy11xploqzy392r1n120q/J_FaXeROat.pdf?rlkey=4demhyen713patgqxdkyl108d&st=muyfw0vx&dl=0',
    thumbnail: joiremThumb,
  },
]
