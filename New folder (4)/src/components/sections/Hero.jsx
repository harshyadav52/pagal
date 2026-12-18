import BehanceBadge from '../ui/BehanceBadge'
import ResumeActions from '../ui/ResumeActions'
import illustration from '../../assets/illustration.png'
import { SITE } from '../../data/site'
import { HERO_ROLE, HERO_STATS } from '../../data/hero'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-art">
            <img src={illustration} alt="Illustration of Harsh Yadav" width="817" height="1200" />
          </div>
          <div className="hero-copy">
            <h1>
              Harsh
              <br />
              Yadav
            </h1>
            <p className="hero-rotate">
              I'm a <span className="role-pill">UI/UX Designer</span>
            </p>
            <p className="hero-role">{HERO_ROLE}</p>
            <div className="hero-actions">
              <BehanceBadge variant="solid" className="btn" />
              <a className="btn btn-line" href={SITE.mailto}>{SITE.email}</a>
              <ResumeActions />
            </div>
          </div>
        </div>

        <div className="stat-row">
          {HERO_STATS.map(({ value, label }) => (
            <div className="stat" key={label}>
              <div className="n">{value}</div>
              <div className="l">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
