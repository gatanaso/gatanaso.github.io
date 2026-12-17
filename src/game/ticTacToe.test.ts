import { describe, expect, it } from 'vitest'
import { evaluateBoard, getBestMove } from './ticTacToe'
import type { Board, Player } from './ticTacToe'

describe('evaluateBoard', () => {
  it.each([
    [['X', 'X', 'X', null, 'O', null, 'O', null, null], [0, 1, 2]],
    [['O', 'X', null, 'O', 'X', null, 'O', null, 'X'], [0, 3, 6]],
    [['X', 'O', null, 'O', 'X', null, null, null, 'X'], [0, 4, 8]],
    [['O', null, 'X', null, 'X', 'O', 'X', 'O', 'X'], [2, 4, 6]],
  ] as const)('detects a win and returns its line', (board, line) => {
    expect(evaluateBoard([...board])).toEqual({ winner: board[line[0]], line })
  })

  it('detects a draw without a winning line', () => {
    const board: Board = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']
    expect(evaluateBoard(board)).toEqual({ winner: 'draw', line: null })
  })

  it('reports an unfinished board', () => {
    expect(evaluateBoard(Array(9).fill(null))).toEqual({ winner: null, line: null })
  })
})

describe('getBestMove', () => {
  it('takes an immediate win', () => {
    const board: Board = ['X', 'X', null, 'O', 'O', null, null, null, null]
    expect(getBestMove(board, 'X', 'unbeatable')).toBe(2)
  })

  it('blocks an immediate opponent win', () => {
    const board: Board = ['O', 'O', null, 'X', null, null, null, 'X', null]
    expect(getBestMove(board, 'X', 'unbeatable')).toBe(2)
  })

  it.each([
    ['O', 'X'],
    ['X', 'O'],
  ] as const)('never loses when AI is %s and the human is %s', (aiPlayer, humanPlayer) => {
    function explore(board: Board, currentPlayer: Player): boolean {
      const { winner } = evaluateBoard(board)
      if (winner !== null) return winner !== humanPlayer

      if (currentPlayer === aiPlayer) {
        const move = getBestMove(board, aiPlayer, 'unbeatable')
        if (move === null) return false
        const nextBoard = [...board]
        nextBoard[move] = aiPlayer
        return explore(nextBoard, humanPlayer)
      }

      return board.every((cell, index) => {
        if (cell !== null) return true
        const nextBoard = [...board]
        nextBoard[index] = humanPlayer
        return explore(nextBoard, aiPlayer)
      })
    }

    expect(explore(Array(9).fill(null), aiPlayer === 'X' ? aiPlayer : humanPlayer)).toBe(true)
  })
})
