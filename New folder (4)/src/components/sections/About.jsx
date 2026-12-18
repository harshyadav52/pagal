import SectionHead from '../ui/SectionHead'
import ProfilePhoto from '../ui/ProfilePhoto'
import { ABOUT_PARAGRAPHS, ABOUT_FACTS } from '../../data/about.jsx'

export default function About() {
  const [statement, ...rest] = ABOUT_PARAGRAPHS
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHead title="About" />

        <div className="about-layout">
          <div className="about-text">
            {/* big statement first, like a manifesto */}
            <p className="about-statement">{statement}</p>

            <div className="about-more">
              {rest.map((paragraph, i) => (
                <p className="lede" key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="about-photo">
            <ProfilePhoto />
          </div>
        </div>

        <div className="about-facts">
          {ABOUT_FACTS.map(({ label, value }) => (
            <div className="about-fact" key={label}>
              <span>{label}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
