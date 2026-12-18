import { useState } from 'react'
import SectionHead from '../ui/SectionHead'
import LazyPdfModal from '../pdf/LazyPdfModal'
import { RESEARCH_PAPERS } from '../../data/research'

function PaperCard({ paper, delay, onOpen }) {
  const { index, title, authors, venue, year, abstract, tags, pdf, thumbnail } = paper
  const hasPdf = Boolean(pdf)

  return (
    <article className="paper-card reveal" style={{ animationDelay: `${delay}s` }}>
      <div className="paper-thumb">
        {thumbnail ? (
          <img src={thumbnail} alt={title} />
        ) : (
          <div className="paper-thumb-empty">Thumbnail coming soon</div>
        )}
        <span className="paper-num">{index}</span>
      </div>

      <div className="paper-body">
        <div className="paper-meta">
          {[venue, year].filter(Boolean).join(' · ')}
        </div>
        <h3 className="paper-title">{title}</h3>
        {authors && <div className="paper-authors">{authors}</div>}
        {abstract && <p className="paper-abstract">{abstract}</p>}

        {tags?.length > 0 && (
          <div className="work-tags">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}

        <button
          className="work-link paper-link"
          onClick={() => onOpen(paper)}
          disabled={!hasPdf}
        >
          {hasPdf ? 'Read paper ↗' : 'Coming soon'}
        </button>
      </div>
    </article>
  )
}

export default function Research() {
  const [activePaper, setActivePaper] = useState(null)

  return (
    <section className="section" id="research">
      <div className="wrap">
        <SectionHead title="Research" />
        <div className="paper-grid">
          {RESEARCH_PAPERS.map((paper, i) => (
            <PaperCard
              key={paper.id}
              paper={paper}
              delay={i * 0.12}
              onOpen={setActivePaper}
            />
          ))}
        </div>
      </div>

      <LazyPdfModal item={activePaper} onClose={() => setActivePaper(null)} />
    </section>
  )
}
