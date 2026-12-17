import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from './Reveal'

export default function ExperienceTimeline() {
  const [expandedJob, setExpandedJob] = useState<string | null>('riimu-solutions')

  return (
    <section className="section-wrap experience-section section-block" id="experience">
      <Reveal className="section-heading experience-heading">
        <div>
          <p className="eyebrow mono"><span>02</span> / CAREER PATH</p>
          <h2>Experience</h2>
        </div>
      </Reveal>
      <div className="timeline">
        <AnimatePresence mode="popLayout">
          {profile.experience.map((job, index) => {
            const canExpand = job.highlights.length > 0
            const isExpanded = canExpand && expandedJob === job.id
            const tags = 'tags' in job ? job.tags : []
            return (
              <motion.article
                className={`timeline-item ${isExpanded ? 'is-expanded' : ''}`}
                key={job.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, delay: index * 0.035 }}
              >
                <span className="timeline-marker" />
                {canExpand ? (
                  <button
                    className="timeline-card"
                    onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                    aria-expanded={isExpanded}
                  >
                    <span className="timeline-main">
                      <span className="timeline-company">{job.company}</span>
                      <span className="timeline-role">{job.title}</span>
                    </span>
                    <span className="timeline-meta">
                      <span>{job.period}</span>
                    </span>
                    <ChevronDown className="timeline-chevron" size={17} />
                  </button>
                ) : (
                  <div className="timeline-card timeline-card-static">
                    <span className="timeline-main">
                      <span className="timeline-company">{job.company}</span>
                      <span className="timeline-role">{job.title}</span>
                    </span>
                    <span className="timeline-meta">
                      <span>{job.period}</span>
                    </span>
                  </div>
                )}
                {canExpand ? (
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        className="timeline-details"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div>
                          <p>{job.description}</p>
                          <ul>
                            {job.highlights.map((highlight) => (
                              <li key={highlight}>{highlight}</li>
                            ))}
                          </ul>
                          <div className="timeline-tags">
                            {tags.map((tag) => (
                              <span className="tag" key={tag}>{tag}</span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                ) : (
                  <div className="timeline-details timeline-details-static">
                    <div><p>{job.description}</p></div>
                  </div>
                )}
              </motion.article>
            )
          })}
        </AnimatePresence>
      </div>
    </section>
  )
}
