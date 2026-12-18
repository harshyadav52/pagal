import { useState } from 'react'
import SectionHead from '../ui/SectionHead'
import LazyPdfModal from '../pdf/LazyPdfModal'
import { PROJECTS } from '../../data/projects'

function ProjectCard({ project, delay, onOpen }) {
  const { index, title, description, tags, thumbnail } = project

  return (
    <article className="work-card reveal" style={{ animationDelay: `${delay}s` }}>
      {/* Hover (or focus) the thumbnail to reveal the description; click opens the case study */}
      <button
        className="work-thumb"
        onClick={() => onOpen(project)}
        aria-label={`Open case study: ${title}`}
      >
        <img className="work-thumb-img" src={thumbnail} alt="" />
        <span className="work-thumb-num">{index}</span>
      </button>

      {/* Expands below the thumbnail while it is hovered / focused */}
      <div className="work-reveal">
        <div className="work-reveal-inner">
          <span className="work-reveal-line" />
          <p className="work-desc">{description}</p>
        </div>
      </div>

      <div className="work-body">
        <h3 className="work-title">{title}</h3>
        <div className="work-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button className="work-link" onClick={() => onOpen(project)}>
          View case study ↗
        </button>
      </div>
    </article>
  )
}

export default function Work() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section className="section" id="work">
      <div className="wrap">
        <SectionHead title="Selected work" />
        <div className="work-grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={i * 0.12}
              onOpen={setActiveProject}
            />
          ))}
        </div>
      </div>

      <LazyPdfModal item={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
