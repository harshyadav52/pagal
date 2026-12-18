import SectionHead from '../ui/SectionHead'
import { SKILL_GROUPS } from '../../data/skills'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <SectionHead title="Skills" />
        <div className="skill-groups">
          {SKILL_GROUPS.map(({ title, skills }) => (
            <div className="skill-group" key={title}>
              <h3>{title}</h3>
              <div className="skills-row">
                {skills.map((skill) => (
                  <span className="skill-chip" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
