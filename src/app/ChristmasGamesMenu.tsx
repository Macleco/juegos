import { TreePine } from 'lucide-react'

interface ChristmasGamesMenuProps {
  onBack: () => void
  onStartSleighSums: () => void
}

export function ChristmasGamesMenu({ onBack, onStartSleighSums }: ChristmasGamesMenuProps) {
  return (
    <main className="game-menu christmas-games-menu">
      <header className="game-menu-header">
        <button className="menu-back-button" onClick={onBack}>← Temáticas</button>
        <TreePine aria-hidden="true" className="christmas-menu-icon" strokeWidth={2.5} />
        <h1>Navidad</h1>
        <h2>Juegos de Navidad</h2>
      </header>
      <section className="christmas-games-list" aria-label="Juegos de Navidad">
        <button className="game-menu-card sleigh-menu-card" onClick={onStartSleighSums}>
          <img src="christmas/santa-sleigh.png" alt="" />
          <span><strong>El trineo de las sumas</strong><small>Ayuda a Papá Noel a cargar regalos y practica las sumas.</small><em>Jugar ahora</em></span>
        </button>
      </section>
    </main>
  )
}
