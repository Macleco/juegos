export type SleighLevel = 'easy' | 'medium' | 'hard'
export interface SleighRound { initialGifts: number; giftsToRemove: number; remaining: number; options: readonly number[] }
export interface SleighState { round: SleighRound; removedGifts: number; completed: boolean }
const MAXIMUM: Record<SleighLevel, number> = { easy: 3, medium: 6, hard: 10 }

export function createRoundForValues(initialGifts: number, giftsToRemove: number, maximum = 6): SleighRound {
  if (!Number.isInteger(initialGifts) || !Number.isInteger(giftsToRemove) || !Number.isInteger(maximum) || maximum < 2 || initialGifts < 1 || initialGifts > maximum || giftsToRemove < 1 || giftsToRemove > initialGifts) throw new Error('Invalid subtraction')
  const remaining = initialGifts - giftsToRemove
  const options = [remaining]
  for (let distance = 1; options.length < 3; distance++) {
    if (remaining - distance >= 0) options.push(remaining - distance)
    if (options.length < 3 && remaining + distance <= maximum) options.push(remaining + distance)
  }
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[options[i], options[j]] = [options[j], options[i]]
  }
  return { initialGifts, giftsToRemove, remaining, options }
}
export function createRound(level: SleighLevel): SleighRound {
  const maximum = MAXIMUM[level]
  const initial = Math.floor(Math.random() * maximum) + 1
  return createRoundForValues(initial, Math.floor(Math.random() * initial) + 1, maximum)
}
export function createGameState(round: SleighRound): SleighState { return { round, removedGifts: 0, completed: false } }
export function removeGift(state: SleighState): SleighState {
  if (state.completed || state.removedGifts >= state.round.giftsToRemove) return state
  return { ...state, removedGifts: state.removedGifts + 1 }
}
export function answerRemaining(state: SleighState, value: number): { accepted: boolean; state: SleighState } {
  if (state.completed || state.removedGifts !== state.round.giftsToRemove || value !== state.round.remaining) return { accepted: false, state }
  return { accepted: true, state: { ...state, completed: true } }
}
