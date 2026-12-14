import { describe, expect, it, vi } from 'vitest'

import { answerTotal, createGameState, createRound, createRoundForValues, loadGift } from './game-state'

describe('sleigh sums game state', () => {
  it('reaches the maximum total for each level', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.999999)
    try {
      expect(createRound('easy').total).toBe(5)
      expect(createRound('medium').total).toBe(15)
      expect(createRound('hard').total).toBe(25)
    } finally {
      random.mockRestore()
    }
  })

  it('creates a valid addition with three answer choices', () => {
    const round = createRoundForValues(3, 2, 5)
    expect(round.total).toBe(5)
    expect(round.options).toHaveLength(3)
    expect(round.options).toContain(5)
  })

  it('requires loading every requested gift before accepting the total', () => {
    const initial = createGameState(createRoundForValues(3, 2, 5))
    expect(answerTotal(initial, 5).accepted).toBe(false)
    const loaded = loadGift(loadGift(initial))
    expect(answerTotal(loaded, 4).accepted).toBe(false)
    expect(answerTotal(loaded, 5).state.completed).toBe(true)
  })
})
