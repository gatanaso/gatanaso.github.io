export type Player = 'X' | 'O'
export type Cell = Player | null
export type Board = Cell[]
export type Difficulty = 'unbeatable' | 'casual'
export type GameResult = {
  winner: Player | 'draw' | null
  line: number[] | null
}

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export function evaluateBoard(board: Board): GameResult {
  for (const line of WINNING_LINES) {
    const [first, second, third] = line
    if (board[first] && board[first] === board[second] && board[first] === board[third]) {
      return { winner: board[first], line }
    }
  }

  return {
    winner: board.every((cell) => cell !== null) ? 'draw' : null,
    line: null,
  }
}

function otherPlayer(player: Player): Player {
  return player === 'X' ? 'O' : 'X'
}

function availableMoves(board: Board): number[] {
  return board.flatMap((cell, index) => cell === null ? [index] : [])
}

function scoreBoard(board: Board, aiPlayer: Player, depth: number): number {
  const { winner } = evaluateBoard(board)
  if (winner === aiPlayer) return 10 - depth
  if (winner && winner !== 'draw') return depth - 10
  return 0
}

function minimax(
  board: Board,
  aiPlayer: Player,
  currentPlayer: Player,
  depth: number,
): number {
  const result = evaluateBoard(board)
  if (result.winner !== null) return scoreBoard(board, aiPlayer, depth)

  const moves = availableMoves(board)
  const maximizing = currentPlayer === aiPlayer
  let bestScore = maximizing ? -Infinity : Infinity

  for (const move of moves) {
    const nextBoard = [...board]
    nextBoard[move] = currentPlayer
    const score = minimax(nextBoard, aiPlayer, otherPlayer(currentPlayer), depth + 1)
    bestScore = maximizing ? Math.max(bestScore, score) : Math.min(bestScore, score)
  }

  return bestScore
}

function findImmediateMoves(board: Board, player: Player): number[] {
  return availableMoves(board).filter((move) => {
    const nextBoard = [...board]
    nextBoard[move] = player
    return evaluateBoard(nextBoard).winner === player
  })
}

function pickRandom(moves: number[]): number | null {
  return moves.length ? moves[Math.floor(Math.random() * moves.length)] : null
}

export function getBestMove(
  board: Board,
  aiPlayer: Player,
  difficulty: Difficulty,
): number | null {
  const moves = availableMoves(board)
  if (moves.length === 0 || evaluateBoard(board).winner !== null) return null
  if (moves.length === 9) return pickRandom([0, 2, 4, 6, 8])

  const opponent = otherPlayer(aiPlayer)
  const winningMoves = findImmediateMoves(board, aiPlayer)
  if (winningMoves.length) return pickRandom(winningMoves)

  if (difficulty === 'casual') {
    const opponentWinningMoves = findImmediateMoves(board, opponent)
    if (opponentWinningMoves.length === 1) return opponentWinningMoves[0]
  }

  const scoredMoves = moves.map((move) => {
    const nextBoard = [...board]
    nextBoard[move] = aiPlayer
    return {
      move,
      score: minimax(nextBoard, aiPlayer, opponent, 1),
    }
  })
  const bestScore = Math.max(...scoredMoves.map(({ score }) => score))
  const bestMoves = scoredMoves
    .filter(({ score }) => score === bestScore)
    .map(({ move }) => move)

  if (difficulty === 'casual' && bestMoves.length < moves.length && Math.random() < 0.3) {
    const suboptimalMoves = scoredMoves
      .filter(({ score }) => score < bestScore)
      .map(({ move }) => move)
    return pickRandom(suboptimalMoves)
  }

  return pickRandom(bestMoves)
}
