import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw, X as CloseIcon } from 'lucide-react'
import { evaluateBoard, getBestMove } from '../game/ticTacToe'
import type { Board, Difficulty, Player } from '../game/ticTacToe'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'

type TicTacToeModalProps = {
  open: boolean
  onClose: () => void
}

type Scores = {
  you: number
  draws: number
  ai: number
}

const SCORE_STORAGE_KEY = 'portfolio-tic-tac-toe-scores'
const EMPTY_BOARD = (): Board => Array(9).fill(null)
const DEFAULT_SCORES: Scores = { you: 0, draws: 0, ai: 0 }

function getInitialScores(): Scores {
  try {
    const saved = localStorage.getItem(SCORE_STORAGE_KEY)
    if (!saved) return DEFAULT_SCORES
    const parsed: unknown = JSON.parse(saved)
    if (
      typeof parsed === 'object'
      && parsed !== null
      && 'you' in parsed
      && 'draws' in parsed
      && 'ai' in parsed
      && typeof parsed.you === 'number'
      && typeof parsed.draws === 'number'
      && typeof parsed.ai === 'number'
    ) {
      return { you: parsed.you, draws: parsed.draws, ai: parsed.ai }
    }
  } catch {
    return DEFAULT_SCORES
  }
  return DEFAULT_SCORES
}

export default function TicTacToeModal({ open, onClose }: TicTacToeModalProps) {
  useBodyScrollLock(open)

  const [board, setBoard] = useState<Board>(EMPTY_BOARD)
  const [humanPlayer, setHumanPlayer] = useState<Player>('X')
  const [difficulty, setDifficulty] = useState<Difficulty>('unbeatable')
  const [scores, setScores] = useState<Scores>(getInitialScores)
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const recordedResultRef = useRef<string | null>(null)
  const aiPlayer: Player = humanPlayer === 'X' ? 'O' : 'X'
  const gameResult = evaluateBoard(board)
  const currentPlayer: Player = board.filter((cell) => cell !== null).length % 2 === 0 ? 'X' : 'O'

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
      dialogRef.current?.focus({ preventScroll: true })
    } else {
      previousFocusRef.current?.focus({ preventScroll: true })
      previousFocusRef.current = null
    }
  }, [open])

  useEffect(() => {
    if (!open || gameResult.winner !== null || currentPlayer === humanPlayer) return

    const timeout = window.setTimeout(() => {
      const move = getBestMove(board, aiPlayer, difficulty)
      if (move === null) return
      setBoard((currentBoard) => {
        if (currentBoard[move] !== null || evaluateBoard(currentBoard).winner !== null) {
          return currentBoard
        }
        const nextBoard = [...currentBoard]
        nextBoard[move] = aiPlayer
        return nextBoard
      })
    }, 220)

    return () => window.clearTimeout(timeout)
  }, [aiPlayer, board, currentPlayer, difficulty, gameResult.winner, humanPlayer, open])

  useEffect(() => {
    if (gameResult.winner === null) {
      recordedResultRef.current = null
      return
    }
    const resultKey = `${board.join('')}:${gameResult.winner}`
    if (recordedResultRef.current === resultKey) return
    recordedResultRef.current = resultKey
    setScores((currentScores) => {
      const nextScores = { ...currentScores }
      if (gameResult.winner === 'draw') nextScores.draws += 1
      else if (gameResult.winner === humanPlayer) nextScores.you += 1
      else nextScores.ai += 1
      try {
        localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(nextScores))
      } catch {
        // The current session score remains available when storage is disabled.
      }
      return nextScores
    })
  }, [board, gameResult.winner, humanPlayer])

  function startNewRound() {
    setBoard(EMPTY_BOARD())
  }

  function changeDifficulty(nextDifficulty: Difficulty) {
    if (nextDifficulty === difficulty) return
    setDifficulty(nextDifficulty)
    setBoard(EMPTY_BOARD())
  }

  function changePlayer(nextPlayer: Player) {
    if (nextPlayer === humanPlayer) return
    setHumanPlayer(nextPlayer)
    setBoard(EMPTY_BOARD())
  }

  function playAt(index: number) {
    if (
      board[index] !== null
      || gameResult.winner !== null
      || currentPlayer !== humanPlayer
    ) return
    const nextBoard = [...board]
    nextBoard[index] = humanPlayer
    setBoard(nextBoard)
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
    } else if (event.key === 'Tab') {
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not(:disabled)',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && (
        document.activeElement === first || document.activeElement === dialogRef.current
      )) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (
        document.activeElement === last || document.activeElement === dialogRef.current
      )) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  const status = gameResult.winner === 'draw'
    ? 'Round drawn'
    : gameResult.winner === humanPlayer
      ? 'You win'
      : gameResult.winner === aiPlayer
        ? 'Computer wins'
        : currentPlayer === humanPlayer
          ? 'Your turn'
          : 'Computer is thinking'

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="game-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            className="tic-tac-toe-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tic-tac-toe-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ duration: 0.18 }}
            onKeyDown={handleKeyDown}
          >
            <header className="game-header">
              <div>
                <p className="game-eyebrow mono">A QUICK MATCH</p>
                <h2 id="tic-tac-toe-title">Tic-Tac-Toe</h2>
              </div>
              <button className="game-close" onClick={onClose} aria-label="Close Tic-Tac-Toe">
                <CloseIcon size={17} />
              </button>
            </header>

            <div className="game-options">
              <div className="game-option-group" role="group" aria-label="Difficulty">
                <span className="game-option-label mono">DIFFICULTY</span>
                <div className="game-option-buttons">
                  <button
                    className={difficulty === 'unbeatable' ? 'is-selected' : ''}
                    aria-pressed={difficulty === 'unbeatable'}
                    onClick={() => changeDifficulty('unbeatable')}
                  >
                    Unbeatable
                  </button>
                  <button
                    className={difficulty === 'casual' ? 'is-selected' : ''}
                    aria-pressed={difficulty === 'casual'}
                    onClick={() => changeDifficulty('casual')}
                  >
                    Casual
                  </button>
                </div>
              </div>
              <div className="game-option-group" role="group" aria-label="Your mark">
                <span className="game-option-label mono">PLAY AS</span>
                <div className="game-option-buttons">
                  <button
                    className={humanPlayer === 'X' ? 'is-selected' : ''}
                    aria-pressed={humanPlayer === 'X'}
                    aria-label="Play as X"
                    onClick={() => changePlayer('X')}
                  >
                    X
                  </button>
                  <button
                    className={humanPlayer === 'O' ? 'is-selected' : ''}
                    aria-pressed={humanPlayer === 'O'}
                    aria-label="Play as O"
                    onClick={() => changePlayer('O')}
                  >
                    O
                  </button>
                </div>
              </div>
            </div>

            <div className="game-status" aria-live="polite">
              <span className="game-status-dot" />
              <span>{status}</span>
            </div>

            <div className="game-grid" role="group" aria-label="Tic-Tac-Toe board">
              {board.map((cell, index) => {
                const row = Math.floor(index / 3) + 1
                const column = (index % 3) + 1
                const winningCell = gameResult.line?.includes(index) ?? false
                return (
                  <button
                    className={`game-cell ${cell ? `cell-${cell.toLowerCase()}` : ''} ${winningCell ? 'is-winning' : ''}`}
                    key={index}
                    onClick={() => playAt(index)}
                    disabled={cell !== null || gameResult.winner !== null || currentPlayer !== humanPlayer}
                    aria-label={`Row ${row}, Column ${column}, ${cell ?? 'empty'}`}
                  >
                    <span>{cell}</span>
                    {!cell && gameResult.winner === null && currentPlayer === humanPlayer && (
                      <span className="game-cell-preview" aria-hidden="true">{humanPlayer}</span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="game-scoreboard mono" aria-label="Scoreboard">
              <span><strong>{scores.you}</strong> YOU</span>
              <span><strong>{scores.draws}</strong> DRAWS</span>
              <span><strong>{scores.ai}</strong> COMPUTER</span>
            </div>

            <footer className="game-footer">
              <span className="game-difficulty-note">
                {difficulty === 'unbeatable' ? 'The computer never misses.' : 'A more forgiving match.'}
              </span>
              <button className="game-new-round" onClick={startNewRound}>
                <RotateCcw size={13} />
                New round
              </button>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
