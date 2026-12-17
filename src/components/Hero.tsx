import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  Github,
  Linkedin,
} from 'lucide-react'
import { profile } from '../data/profile'

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-grid">
        <div className="hero-content">
          <motion.p
            className="eyebrow hero-label"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
          >
            {profile.role} <span className="eyebrow-separator">·</span>{' '}
            {profile.location}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I'm {profile.firstName}.
          </motion.h1>
          <motion.p
            className="hero-headline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            {profile.headline}
          </motion.p>
          <motion.p
            className="hero-summary"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
          >
            {profile.summary}
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.33 }}
          >
            <button className="button button-primary" onClick={() => scrollToSection('experience')}>
              Explore experience <ArrowDown size={15} />
            </button>
            <button className="button button-quiet" onClick={() => scrollToSection('contact')}>
              Let&apos;s connect <ArrowDownRight size={16} />
            </button>
            <div className="social-links">
              <a
                className="icon-button"
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={17} />
              </a>
              <a
                className="icon-button"
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <Github size={18} />
              </a>
            </div>
          </motion.div>
        </div>
        <motion.aside
          className="glance-card"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="glance-heading mono">At a glance</h2>
          <dl className="glance-list">
            <div>
              <dt className="mono">Current</dt>
              <dd>Senior Software Engineer, Netflix (Next Games)</dd>
            </div>
            <div>
              <dt className="mono">Previously</dt>
              <dd>Co-Founder &amp; Tech Lead, Riimu Solutions (acquired 2025)</dd>
            </div>
            <div>
              <dt className="mono">Focus</dt>
              <dd>System Architecture, Web Platforms, AI-Native Workflows</dd>
            </div>
            <div>
              <dt className="mono">Core Stack</dt>
              <dd>TypeScript, React, AWS, PostgreSQL, DynamoDB, Flutter</dd>
            </div>
            <div>
              <dt className="mono">Location</dt>
              <dd>Helsinki, Finland</dd>
            </div>
          </dl>
        </motion.aside>
      </div>
      <a className="scroll-cue mono" href="#focus">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-cue-line" />
      </a>
    </section>
  )
}
