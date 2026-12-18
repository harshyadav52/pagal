import BehanceBadge from '../ui/BehanceBadge'
import ResumeActions from '../ui/ResumeActions'
import { SITE } from '../../data/site'

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="wrap contact-block">
        <h2>Let's build something worth using.</h2>
        <a className="contact-cta" href={SITE.mailto}>{SITE.email} ↗</a>

        <div className="contact-resume">
          <ResumeActions />
        </div>

        <div className="foot-note">
          <span>{SITE.phone}</span>
          <BehanceBadge variant="icon" />
          <span>© 2026 {SITE.name}</span>
        </div>
      </div>
    </section>
  )
}
