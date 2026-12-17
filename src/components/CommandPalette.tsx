import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Github,
  Grid3X3,
  Layers3,
  Linkedin,
  Moon,
  MousePointer2,
  Search,
  Sun,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { profile } from '../data/profile'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'

type Command = {
  label: string
  detail: string
  action: () => void
  icon: LucideIcon
}

type CommandPaletteProps = {
  open: boolean
  theme: 'dark' | 'light'
  onClose: () => void
  onToggleTheme: () => void
  onPlayTicTacToe: () => void
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function CommandPalette({
  open,
  theme,
  onClose,
  onToggleTheme,
  onPlayTicTacToe,
}: CommandPaletteProps) {
  useBodyScrollLock(open)

  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const searchRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const commands = useMemo<Command[]>(() => [
    {
      label: 'Go to experience',
      detail: 'Jump to career timeline',
      action: () => scrollToSection('experience'),
      icon: ArrowDownRight,
    },
    {
      label: 'Go to focus areas',
      detail: 'Explore how I work',
      action: () => scrollToSection('focus'),
      icon: Layers3,
    },
    {
      label: 'Go to skills',
      detail: 'Browse core stack',
      action: () => scrollToSection('skills'),
      icon: MousePointer2,
    },
    {
      label: 'Go to contact',
      detail: 'Start a conversation',
      action: () => scrollToSection('contact'),
      icon: ArrowRight,
    },
    {
      label: 'Play Tic-Tac-Toe',
      detail: 'A quick match against the computer',
      action: onPlayTicTacToe,
      icon: Grid3X3,
    },
    {
      label: 'Open LinkedIn',
      detail: 'linkedin.com/in/gatanaso',
      action: () => window.open(profile.links.linkedin, '_blank', 'noopener,noreferrer'),
      icon: Linkedin,
    },
    {
      label: 'Open GitHub',
      detail: 'GitHub profile',
      action: () => window.open(profile.links.github, '_blank', 'noopener,noreferrer'),
      icon: Github,
    },
    {
      label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
      detail: 'Change the appearance',
      action: onToggleTheme,
      icon: theme === 'dark' ? Sun : Moon,
    },
  ], [onPlayTicTacToe, onToggleTheme, theme])

  const filteredCommands = commands.filter((command) =>
    `${command.label} ${command.detail}`.toLowerCase().includes(query.trim().toLowerCase()),
  )

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => searchRef.current?.focus({ preventScroll: true }))
    } else {
      previousFocusRef.current?.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    if (!open || filteredCommands.length === 0) return
    document.getElementById(`command-option-${activeIndex}`)?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, filteredCommands.length, open])

  function runCommand(command: Command) {
    command.action()
    onClose()
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowDown' && filteredCommands.length > 0) {
      event.preventDefault()
      setActiveIndex((index) => (index + 1) % filteredCommands.length)
    } else if (event.key === 'ArrowUp' && filteredCommands.length > 0) {
      event.preventDefault()
      setActiveIndex((index) =>
        (index - 1 + filteredCommands.length) % filteredCommands.length,
      )
    } else if (event.key === 'Enter' && event.target === searchRef.current) {
      if (filteredCommands[activeIndex]) {
        event.preventDefault()
        runCommand(filteredCommands[activeIndex])
      }
    } else if (event.key === 'Tab') {
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'input:not(:disabled), button:not(:disabled)',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            className="command-palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onKeyDown={handleKeyDown}
          >
            <div className="palette-search">
              <Search size={18} />
              <input
                ref={searchRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActiveIndex(0)
                }}
                placeholder="Where would you like to go?"
                aria-label="Search commands"
                aria-controls="command-list"
                aria-activedescendant={
                  filteredCommands[activeIndex] ? `command-option-${activeIndex}` : undefined
                }
              />
              <button onClick={onClose} aria-label="Close command palette"><X size={17} /></button>
            </div>
            <div className="palette-list">
              <span className="palette-label mono">NAVIGATION &amp; ACTIONS</span>
              <div id="command-list" role="listbox" aria-label="Commands">
                {filteredCommands.map((command, index) => {
                  const Icon = command.icon
                  return (
                    <button
                      className={`palette-item ${index === activeIndex ? 'is-active' : ''}`}
                      id={`command-option-${index}`}
                      key={command.label}
                      role="option"
                      aria-selected={index === activeIndex}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => runCommand(command)}
                    >
                      <span className="palette-item-icon"><Icon size={16} /></span>
                      <span className="palette-item-copy">
                        <span>{command.label}</span>
                        <small>{command.detail}</small>
                      </span>
                      <ArrowUpRight size={14} />
                    </button>
                  )
                })}
              </div>
              {!filteredCommands.length && (
                <p className="palette-empty">No matching actions. Try another search.</p>
              )}
            </div>
            <div className="palette-footer mono">
              <span><kbd>↑↓</kbd> NAVIGATE</span>
              <span><kbd>↵</kbd> SELECT</span>
              <span><kbd>ESC</kbd> CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
