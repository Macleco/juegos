import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { createRound, answer, images } from './game-state'

describe('El intruso navideño', () => {
  it('creates a round with one intruder and one of five variants', () => {
    const round = createRound(['arbol'], 5, () => 0.6)
    expect(round.image).toBe('arbol')
    expect(round.intruder).toBe(3)
    expect(round.variant).toBe(3)
  })
  it.each([3, 4, 5] as const)('places the intruder within %i images', (count) => {
    const round = createRound(['arbol'], count, () => 0.999)
    expect(round.intruder).toBe(count - 1)
    expect(round.variant).toBe(4)
  })
  it('provides five image variants for every playable image', () => {
    expect(images).toHaveLength(24)
    for (const id of images) for (let i = 0; i < 5; i++) {
      expect(existsSync(`public/christmas-intruder/${id}/${i}.${id === "arbol" ? "png" : "webp"}`), `${id} ${i}`).toBe(true)
    }
  })
  it('only accepts the intruder', () => {
    const round = { image: 'arbol', intruder: 2, variant: 0 }
    expect(answer(round, 1)).toBe(false)
    expect(answer(round, 2)).toBe(true)
  })
})
