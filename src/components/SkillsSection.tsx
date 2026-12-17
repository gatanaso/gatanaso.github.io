import { profile } from '../data/profile'
import Reveal from './Reveal'

export default function SkillsSection() {
  return (
    <section className="section-wrap skills-section section-block" id="skills">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow mono"><span>03</span> / TOOLKIT</p>
          <h2>Core stack</h2>
        </div>
      </Reveal>
      <div className="skills-layout">
        <div className="skills-panel">
          {Object.entries(profile.skills).map(([category, skills]) => (
            <div className="skill-row" key={category}>
              <h3 className="skill-category">{category}</h3>
              <div className="skill-chip-grid">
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
