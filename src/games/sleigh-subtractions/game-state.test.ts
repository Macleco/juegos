import { describe, expect, it } from 'vitest'
import { answerRemaining, createGameState, createRound, createRoundForValues, removeGift } from './game-state'

describe('restas del trineo', () => {
  it('genera operaciones y opciones no negativas dentro del nivel', () => {
    for (const [level, max] of [['easy', 3], ['medium', 6], ['hard', 10]] as const) {
      for (let i = 0; i < 200; i++) {
        const round = createRound(level)
        expect(round.initialGifts).toBeLessThanOrEqual(max)
        expect(round.giftsToRemove).toBeGreaterThan(0)
        expect(round.remaining).toBe(round.initialGifts - round.giftsToRemove)
        expect(round.remaining).toBeGreaterThanOrEqual(0)
        expect(new Set(round.options).size).toBe(3)
        expect(round.options).toContain(round.remaining)
        expect(round.options.every(value => value >= 0 && value <= max)).toBe(true)
      }
    }
  })
  it('exige quitar los regalos antes de responder y acepta cero', () => {
    const initial = createGameState(createRoundForValues(2, 2, 3))
    expect(answerRemaining(initial, 0).accepted).toBe(false)
    const once = removeGift(initial)
    expect(initial.removedGifts).toBe(0)
    const ready = removeGift(once)
    expect(removeGift(ready)).toBe(ready)
    expect(answerRemaining(ready, 1).accepted).toBe(false)
    expect(answerRemaining(ready, 0).accepted).toBe(true)
    expect(() => createRoundForValues(1, 2, 3)).toThrow()
  })
})
