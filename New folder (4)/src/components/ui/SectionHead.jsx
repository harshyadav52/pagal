export default function SectionHead({ title, tag }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {tag && <span className="section-tag">{tag}</span>}
    </div>
  )
}
