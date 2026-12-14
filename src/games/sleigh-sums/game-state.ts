export const SLEIGH_LEVELS = ['easy', 'medium', 'hard'] as const

export type SleighLevel = typeof SLEIGH_LEVELS[number]

export interface SleighRound {
  initialGifts: number
  giftsToAdd: number
  total: number
  options: readonly number[]
}

export interface SleighState {
  round: SleighRound
  loadedGifts: number
  completed: boolean
}

export interface SleighAnswerResult {
  accepted: boolean
  state: SleighState
}

const LEVEL_MAXIMUM: Record<SleighLevel, number> = { easy: 5, medium: 15, hard: 25 }

function shuffle<T>(values: readonly T[]): T[] {
  const result = [...values]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[other]] = [result[other], result[index]]
  }
  return result
}

function optionsFor(total: number, maximum: number): number[] {
  const values = [total]
  for (let distance = 1; values.length < 3; distance += 1) {
    if (total - distance >= 2) values.push(total - distance)
    if (values.length < 3 && total + distance <= maximum) values.push(total + distance)
  }
  return shuffle(values)
}

export function createRoundForValues(initialGifts: number, giftsToAdd: number, maximum = 15): SleighRound {
  const total = initialGifts + giftsToAdd
  if (!Number.isInteger(initialGifts) || !Number.isInteger(giftsToAdd) || initialGifts < 1 || giftsToAdd < 1 || total > maximum || maximum < 3) {
    throw new Error('The operation must use positive gifts and fit the selected level')
  }
  return { initialGifts, giftsToAdd, total, options: optionsFor(total, maximum) }
}

export function createRound(level: SleighLevel): SleighRound {
  const maximum = LEVEL_MAXIMUM[level]
  const total = Math.floor(Math.random() * (maximum - 1)) + 2
  const initialGifts = Math.floor(Math.random() * (total - 1)) + 1
  return createRoundForValues(initialGifts, total - initialGifts, maximum)
}

export function createGameState(round: SleighRound): SleighState {
  return { round, loadedGifts: 0, completed: false }
}

export function loadGift(state: SleighState): SleighState {
  if (state.completed || state.loadedGifts >= state.round.giftsToAdd) return state
  return { ...state, loadedGifts: state.loadedGifts + 1 }
}

export function answerTotal(state: SleighState, value: number): SleighAnswerResult {
  if (state.completed || state.loadedGifts !== state.round.giftsToAdd || value !== state.round.total) return { accepted: false, state }
  return { accepted: true, state: { ...state, completed: true } }
}
