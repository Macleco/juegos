import { describe, expect, it } from 'vitest'
import { createGameState, matchWord, selectRound } from './game-state'

describe('palabras navideñas', () => {
  it('selecciona cinco palabras únicas y cambia el conjunto anterior incluso con azar repetido', () => {
    const ids = ['a', 'b', 'c', 'd', 'e', 'f']
    const first = selectRound(ids, [], () => 0)
    const next = selectRound(ids, first, () => 0)
    expect(new Set(first).size).toBe(5)
    expect(new Set(next)).not.toEqual(new Set(first))
    expect(ids).toEqual(['a', 'b', 'c', 'd', 'e', 'f'])
  })

  it('mantiene la palabra pendiente tras un error y completa la partida al acertar', () => {
    const initial = createGameState(['belen', 'galleta'])
    expect(matchWord(initial, 'galleta')).toEqual({ accepted: false, state: initial })
    const first = matchWord(initial, 'belen')
    expect(first.accepted).toBe(true)
    expect(first.state.pending).toEqual(['galleta'])
    expect(matchWord(first.state, 'galleta').state.completed).toBe(true)
    expect(initial.pending).toEqual(['belen', 'galleta'])
  })
})
