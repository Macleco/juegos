export interface Round { image: string; intruder: number; variant: number }

export const images = ['arbol', 'baston', 'belen', 'bola', 'calcetin', 'camello', 'campana', 'carta', 'corona', 'elfo', 'estrella', 'galleta', 'gorro', 'guirnalda', 'luces', 'muneco', 'papa-noel', 'regalo', 'reno', 'reyes-magos', 'saco', 'trineo', 'turron', 'vela'] as const

export function createRound(ids: readonly string[], random: () => number = Math.random): Round {
  if (!ids.length) throw new Error('Se necesita al menos una imagen')
  return { image: ids[Math.floor(random() * ids.length)], intruder: Math.floor(random() * 5), variant: Math.floor(random() * 5) }
}

export function answer(round: Round, index: number): boolean {
  return round.intruder === index
}
