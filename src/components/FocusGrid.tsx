import { Blocks, Cloud, Layers3, Terminal } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from './Reveal'

const areaIcons = {
  layers: Layers3,
  blocks: Blocks,
  cloud: Cloud,
  terminal: Terminal,
} as const

export default function FocusGrid() {
  return (
    <section className="section-wrap focus-section section-block" id="focus">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow mono"><span>01</span> / WHAT I DO</p>
          <h2>Focus areas</h2>
        </div>
      </Reveal>
      <div className="focus-grid">
        {profile.focusAreas.map((area, index) => {
          const Icon = areaIcons[area.icon]
          return (
            <Reveal
              key={area.id}
              className={`focus-card focus-card-${area.size}`}
              delay={index * 0.07}
            >
              <div className="focus-card-top">
                <span className="card-number mono">{area.number}</span>
                <span className="focus-icon"><Icon size={20} strokeWidth={1.6} /></span>
              </div>
              <div className="focus-card-copy">
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
              <div className="tag-row">
                {area.technologies.map((technology) => (
                  <span key={technology} className="tag">{technology}</span>
                ))}
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
