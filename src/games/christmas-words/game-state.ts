export function selectRound(ids: readonly string[], previous: readonly string[] = [], random: () => number = Math.random): string[] {
  const shuffled = [...new Set(ids)]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  const round = shuffled.slice(0, 5)
  if (shuffled.length > round.length && round.length === previous.length && round.every(id => previous.includes(id))) {
    round[round.length - 1] = shuffled[round.length]
  }
  return round
}

export interface GameState { pending: readonly string[]; resolved: readonly string[]; completed: boolean }
export function createGameState(ids: readonly string[]): GameState {
  return { pending: [...ids], resolved: [], completed: ids.length === 0 }
}
export function matchWord(state: GameState, id: string): { accepted: boolean; state: GameState } {
  if (state.pending[0] !== id) return { accepted: false, state }
  const pending = state.pending.slice(1)
  return { accepted: true, state: { pending, resolved: [...state.resolved, id], completed: pending.length === 0 } }
}
