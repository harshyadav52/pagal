import { useCallback, useRef, useState } from 'react'
import profile from '../../assets/profile.jpg'
import useModalDismiss from '../../hooks/useModalDismiss'
import BehanceBadge from './BehanceBadge'
import { SITE } from '../../data/site'
import { ABOUT_FACTS } from '../../data/about'

const MAX_TILT = 9 // degrees

/**
 * Hero portrait with a 3D tilt + light-glare hover effect.
 * Click / tap / Enter opens a profile card popup with quick facts and contact links.
 */
export default function ProfilePhoto() {
  const frameRef = useRef(null)
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  useModalDismiss(open, close)

  const onMove = (e) => {
    const el = frameRef.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - py) * MAX_TILT * 2}deg`)
    el.style.setProperty('--ry', `${(px - 0.5) * MAX_TILT * 2}deg`)
    el.style.setProperty('--gx', `${px * 100}%`)
    el.style.setProperty('--gy', `${py * 100}%`)
  }

  const onLeave = () => {
    const el = frameRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  const quickFacts = ABOUT_FACTS.filter((f) =>
    ['Studying', 'Based in', 'Tools'].includes(f.label),
  )

  return (
    <>
      <button
        type="button"
        className="hero-photo hero-photo-btn"
        ref={frameRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={() => setOpen(true)}
        aria-label={`About ${SITE.name} — open profile card`}
        aria-haspopup="dialog"
      >
        <img src={profile} alt={SITE.name} draggable="false" />
        <span className="photo-glare" aria-hidden="true" />
        <span className="photo-hint" aria-hidden="true">Tap to say hi 👋</span>
      </button>

      {open && (
        <div className="profile-backdrop" onClick={close}>
          <div
            className="profile-card"
            role="dialog"
            aria-modal="true"
            aria-label={`${SITE.name} profile`}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="profile-close" onClick={close} aria-label="Close">✕</button>

            <div className="profile-card-photo">
              <img src={profile} alt={SITE.name} />
            </div>

            <div className="profile-card-body">
              <p className="profile-eyebrow">Hi, I'm</p>
              <h3>{SITE.name}</h3>
              <p className="profile-sub">UI/UX Designer · Figma · Research-led</p>

              <dl className="profile-facts">
                {quickFacts.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="profile-actions">
                <a className="btn btn-solid" href={SITE.mailto}>Email me</a>
                <a className="btn btn-line" href={`tel:${SITE.phone.replace(/\s/g, '')}`}>Call</a>
                <BehanceBadge variant="icon" className="btn btn-line" />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
