import { describe, expect, it } from 'vitest'

import { answerTotal, createGameState, createRoundForValues, loadGift } from './game-state'

describe('sleigh sums game state', () => {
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
