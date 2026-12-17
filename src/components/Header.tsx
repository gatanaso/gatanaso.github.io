import { Moon, Search, Sun } from 'lucide-react'

type HeaderProps = {
  theme: 'dark' | 'light'
  onOpenPalette: () => void
  onToggleTheme: () => void
}

export default function Header({ theme, onOpenPalette, onToggleTheme }: HeaderProps) {
  const isAppleDevice =
    typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)

  return (
    <header className="topbar">
      <a className="wordmark" href="#home" aria-label="Goran Atanasovski home">
        <span className="wordmark-mark">GA</span>
        <span>Goran Atanasovski</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#focus">Focus</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="nav-actions">
        <button className="palette-trigger" onClick={onOpenPalette} aria-label="Open command palette">
          <Search size={15} />
          <span>Quick find</span>
          <kbd>{isAppleDevice ? '⌘K' : 'Ctrl K'}</kbd>
        </button>
        <button
          className="theme-toggle icon-button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </header>
  )
}
