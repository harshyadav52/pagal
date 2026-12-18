import { useState } from 'react'
import SectionHead from '../ui/SectionHead'
import { EXPERIENCE, EDUCATION } from '../../data/experience'

const GROUPS = [
  { label: 'Experience', items: EXPERIENCE },
  { label: 'Education', items: EDUCATION },
]

function Row({ item, isOpen, onToggle, id }) {
  const { period, title, role, points } = item
  return (
    <div className={`acc-row${isOpen ? ' is-open' : ''}`}>
      <button
        type="button"
        className="acc-head"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-body`}
        id={`${id}-head`}
      >
        <span className="acc-period">{period}</span>
        <span className="acc-title">
          <strong>{title}</strong>
          <em>{role}</em>
        </span>
        <span className="acc-icon" aria-hidden="true"><i /><i /></span>
      </button>

      <div className="acc-body" id={`${id}-body`} role="region" aria-labelledby={`${id}-head`}>
        <div className="acc-body-inner">
          <ul>
            {points.map((p, i) => (
              <li key={p} style={{ transitionDelay: isOpen ? `${0.08 + i * 0.07}s` : '0s' }}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  // one row open at a time across both groups; the first experience starts open
  const [openId, setOpenId] = useState('experience-0')

  return (
    <section className="section" id="experience">
      <div className="wrap">
        <SectionHead title="Experience & education" />

        {GROUPS.map(({ label, items }) => (
          <div className="acc-group" key={label}>
            <p className="acc-label">{label}</p>
            <div className="acc-list">
              {items.map((item, i) => {
                const id = `${label.toLowerCase()}-${i}`
                return (
                  <Row
                    key={id}
                    id={id}
                    item={item}
                    isOpen={openId === id}
                    onToggle={() => setOpenId(openId === id ? null : id)}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
