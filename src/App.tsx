import { useEffect, useRef, useState } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import FocusGrid from './components/FocusGrid'
import ExperienceTimeline from './components/ExperienceTimeline'
import SkillsSection from './components/SkillsSection'
import CommandPalette from './components/CommandPalette'
import Footer from './components/Footer'
import TicTacToeModal from './components/TicTacToeModal'
import Reveal from './components/Reveal'
import { profile } from './data/profile'

type Theme = 'dark' | 'light'
type ShareStatus = 'copied' | 'error' | null

function getInitialTheme(): Theme {
  try {
    return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [gameOpen, setGameOpen] = useState(false)
  const [shareStatus, setShareStatus] = useState<ShareStatus>(null)
  const shareStatusTimer = useRef<number | null>(null)
  const isMounted = useRef(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Theme still works for this session when storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      } else if (event.key === 'Escape') {
        setPaletteOpen(false)
        setGameOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
      if (shareStatusTimer.current !== null) {
        window.clearTimeout(shareStatusTimer.current)
      }
    }
  }, [])

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')
  }

  function showShareStatus(status: Exclude<ShareStatus, null>) {
    if (!isMounted.current) return
    if (shareStatusTimer.current !== null) {
      window.clearTimeout(shareStatusTimer.current)
    }
    setShareStatus(status)
    shareStatusTimer.current = window.setTimeout(() => {
      setShareStatus(null)
      shareStatusTimer.current = null
    }, 1800)
  }

  async function copyProfileLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      showShareStatus('copied')
    } catch {
      showShareStatus('error')
    }
  }

  return (
    <div className="site-shell">
      <Header
        theme={theme}
        onOpenPalette={() => {
          setGameOpen(false)
          setPaletteOpen(true)
        }}
        onToggleTheme={toggleTheme}
      />
      <main>
        <Hero />
        <FocusGrid />
        <ExperienceTimeline />
        <SkillsSection />
        <section className="section-wrap contact-section section-block" id="contact">
          <Reveal className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow mono"><span>04</span> / GET IN TOUCH</p>
              <h2>Get in touch.</h2>
              <p>
                Always happy to talk software architecture, agentic workflows, or interesting technical problems.
              </p>
              <div className="contact-actions">
                <a className="button button-primary" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  Connect on LinkedIn <ExternalLink size={15} />
                </a>
                <a className="button button-outline" href={profile.links.github} target="_blank" rel="noreferrer">
                  <Github size={16} /> View GitHub
                </a>
              </div>
            </div>
            <div className="contact-aside">
              <span className="contact-aside-top mono">LET&apos;S TALK ABOUT</span>
              <span>Software architecture &amp; technical leadership</span>
              <span>AI-native &amp; agentic engineering</span>
              <span>Web platforms, cloud &amp; mobile systems</span>
              <span className="contact-aside-bottom mono"><span className="availability-dot" /> HELSINKI, FINLAND</span>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer
        shareStatus={shareStatus}
        onCopyProfileLink={copyProfileLink}
        onPlayTicTacToe={() => {
          setPaletteOpen(false)
          setGameOpen(true)
        }}
      />
      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onPlayTicTacToe={() => {
          setPaletteOpen(false)
          setGameOpen(true)
        }}
      />
      <TicTacToeModal open={gameOpen} onClose={() => setGameOpen(false)} />
    </div>
  )
}
