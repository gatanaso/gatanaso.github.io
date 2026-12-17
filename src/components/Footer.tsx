import { Check, ExternalLink, Grid3X3 } from 'lucide-react'

type FooterProps = {
  shareStatus: 'copied' | 'error' | null
  onCopyProfileLink: () => void
  onPlayTicTacToe: () => void
}

export default function Footer({ shareStatus, onCopyProfileLink, onPlayTicTacToe }: FooterProps) {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark footer-wordmark" href="#home">
        <span className="wordmark-mark">GA</span>
        <span>Goran Atanasovski</span>
      </a>
      <span className="footer-note">Engineered in Helsinki.</span>
      <div className="footer-actions">
        <button className="footer-copy footer-game-trigger" onClick={onPlayTicTacToe}>
          <Grid3X3 size={14} />
          Play Tic-Tac-Toe
        </button>
        <button className="footer-copy" onClick={onCopyProfileLink} aria-live="polite">
          {shareStatus === 'copied' ? <Check size={14} /> : <ExternalLink size={14} />}
          {shareStatus === 'copied'
            ? 'Link copied'
            : shareStatus === 'error'
              ? 'Unable to copy link'
              : 'Share profile'}
        </button>
        <span className="footer-year mono">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
